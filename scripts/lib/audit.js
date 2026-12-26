'use strict';
/**
 * Tamper-evident signed human-agent-tool audit log.
 *
 * Appends hash-chained JSONL receipts signed with Ed25519 (default, local
 * keypair in $EAG_HOME/audit/signing.pem + signing.pub.pem) or HMAC-SHA256
 * (when EAG_AUDIT_KEY is set for CI/centralized runners).
 *
 * Each receipt binds:
 *   (human_user, agent_id, tool_name, target_resource, policy_verdict, timestamp)
 * into a SHA-256 chain (`prev_hash` -> `receipt_hash`) with a cryptographic signature.
 *
 * Zero dependencies; Node.js 18+.
 */
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { auditDir, auditLogFile, auditKeyFile, auditPubKeyFile, ensureDir } = require('./paths');
const { scanSecrets } = require('./shield');

const GENESIS_HASH = '0'.repeat(64);
const LOCK_STALE_MS = 2000;

/** Canonical JSON serialization with sorted keys for deterministic hashing. */
function canonicalJson(obj) {
  if (obj === null || typeof obj !== 'object') return JSON.stringify(obj);
  if (Array.isArray(obj)) return `[${obj.map(canonicalJson).join(',')}]`;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(',')}}`;
}

function sha256Hex(data) {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function keyIdFor(material) {
  return sha256Hex(material).slice(0, 12);
}

function ensureSigningKey(opts = {}) {
  const hmacSecret = opts.hmacKey !== undefined ? opts.hmacKey : process.env.EAG_AUDIT_KEY;
  if (hmacSecret) {
    return { alg: 'hmac-sha256', key: hmacSecret, keyId: keyIdFor(`hmac:${hmacSecret}`), pubPath: null };
  }
  const privPath = opts.keyFile || auditKeyFile();
  const pubPath = opts.pubKeyFile || auditPubKeyFile();
  if (fs.existsSync(privPath) && fs.existsSync(pubPath)) {
    const privateKey = fs.readFileSync(privPath, 'utf8');
    const publicKey = fs.readFileSync(pubPath, 'utf8');
    return { alg: 'ed25519', privateKey, publicKey, keyId: keyIdFor(publicKey), pubPath };
  }
  ensureDir(path.dirname(privPath));
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519', {
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });
  fs.writeFileSync(privPath, privateKey, { encoding: 'utf8', mode: 0o600 });
  fs.writeFileSync(pubPath, publicKey, { encoding: 'utf8', mode: 0o644 });
  return { alg: 'ed25519', privateKey, publicKey, keyId: keyIdFor(publicKey), pubPath };
}

function signHash(hashHex, signer) {
  const data = Buffer.from(hashHex, 'utf8');
  if (signer.alg === 'hmac-sha256') {
    return crypto.createHmac('sha256', signer.key).update(data).digest('base64');
  }
  return crypto.sign(null, data, signer.privateKey).toString('base64');
}

function verifyHashSig(hashHex, signatureB64, alg, verifier) {
  try {
    const data = Buffer.from(hashHex, 'utf8');
    const sig = Buffer.from(String(signatureB64 || ''), 'base64');
    if (alg === 'hmac-sha256') {
      if (!verifier.hmacKey) return false;
      const expected = crypto.createHmac('sha256', verifier.hmacKey).update(data).digest();
      return sig.length === expected.length && crypto.timingSafeEqual(sig, expected);
    }
    if (alg === 'ed25519') {
      if (!verifier.publicKey) return false;
      return crypto.verify(null, data, verifier.publicKey, sig);
    }
    return false;
  } catch {
    return false;
  }
}

/** Resolve the acting human identity from env, hook payload, or OS user. */
function resolveHumanUser(ev = {}) {
  if (process.env.EAG_HUMAN_USER) return String(process.env.EAG_HUMAN_USER).slice(0, 128);
  if (ev.humanUser) return String(ev.humanUser).slice(0, 128);
  if (process.env.GITHUB_ACTOR) return String(process.env.GITHUB_ACTOR).slice(0, 128);
  if (process.env.USER) return String(process.env.USER).slice(0, 128);
  if (process.env.USERNAME) return String(process.env.USERNAME).slice(0, 128);
  try {
    return os.userInfo().username || 'unknown';
  } catch {
    return 'unknown';
  }
}

/** Scrub any real-looking secrets from command strings before logging. */
function sanitizeTarget(raw) {
  const s = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 400);
  if (!s) return '';
  if (scanSecrets(s).length > 0) {
    return `[redacted:${sha256Hex(s).slice(0, 12)}]`;
  }
  return s;
}

function computeReceiptHash(receipt) {
  const body = { ...receipt };
  delete body.receipt_hash;
  delete body.signature;
  return sha256Hex(canonicalJson(body));
}

function readTailReceipt(file) {
  if (!fs.existsSync(file)) return null;
  const content = fs.readFileSync(file, 'utf8').trimEnd();
  if (!content) return null;
  const lastNl = content.lastIndexOf('\n');
  const lastLine = lastNl >= 0 ? content.slice(lastNl + 1) : content;
  try {
    return JSON.parse(lastLine);
  } catch {
    return null;
  }
}

function withLock(lockFile, fn) {
  ensureDir(path.dirname(lockFile));
  const start = Date.now();
  let fd = null;
  while (Date.now() - start < LOCK_STALE_MS) {
    try {
      fd = fs.openSync(lockFile, 'wx');
      break;
    } catch (err) {
      if (err && err.code === 'EEXIST') {
        try {
          const st = fs.statSync(lockFile);
          if (Date.now() - st.mtimeMs > LOCK_STALE_MS) fs.unlinkSync(lockFile);
        } catch { /* race with unlock */ }
        // Brief spin backoff (~5ms) without async overhead.
        const until = Date.now() + 5;
        while (Date.now() < until) { /* wait */ }
        continue;
      }
      throw err;
    }
  }
  try {
    return fn();
  } finally {
    if (fd !== null) {
      try { fs.closeSync(fd); } catch { /* ignore */ }
      try { fs.unlinkSync(lockFile); } catch { /* ignore */ }
    }
  }
}

/**
 * Append a signed, hash-chained receipt to the JSONL audit log.
 * @param {object} entry
 * @param {{file?: string, keyFile?: string, pubKeyFile?: string, hmacKey?: string}} [opts]
 */
function appendReceipt(entry, opts = {}) {
  const file = opts.file || auditLogFile();
  const lockFile = `${file}.lock`;
  const signer = ensureSigningKey(opts);

  return withLock(lockFile, () => {
    ensureDir(path.dirname(file));
    const tail = readTailReceipt(file);
    const seq = tail && Number.isInteger(tail.seq) ? tail.seq + 1 : 1;
    const prevHash = tail && typeof tail.receipt_hash === 'string' ? tail.receipt_hash : GENESIS_HASH;

    const receipt = {
      version: 1,
      seq,
      timestamp: entry.timestamp || new Date().toISOString(),
      human_user: entry.human_user || 'unknown',
      agent_id: entry.agent_id || 'unknown',
      harness: entry.harness || 'antigravity',
      event: entry.event || 'post-tool',
      tool_name: entry.tool_name || '',
      target_resource: sanitizeTarget(entry.target_resource),
      policy_verdict: entry.policy_verdict || 'allow',
      policy_mode: entry.policy_mode || 'advisory',
      policy_profile: entry.policy_profile || 'standard',
      rule_ids: Array.isArray(entry.rule_ids) ? entry.rule_ids : [],
      error: entry.error ? String(entry.error).slice(0, 200) : null,
      prev_hash: prevHash,
      sig_alg: signer.alg,
      key_id: signer.keyId,
    };
    receipt.receipt_hash = computeReceiptHash(receipt);
    receipt.signature = signHash(receipt.receipt_hash, signer);

    fs.appendFileSync(file, `${JSON.stringify(receipt)}\n`, { encoding: 'utf8', mode: 0o600 });
    return receipt;
  });
}

function readAuditLog(filePath, opts = {}) {
  const file = filePath || auditLogFile();
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, 'utf8').trim();
  if (!raw) return [];
  const lines = raw.split('\n').filter(Boolean);
  const items = lines.map((line, i) => {
    try {
      return JSON.parse(line);
    } catch {
      return { _parseError: true, line: i + 1, raw: line };
    }
  });
  return opts.limit && opts.limit > 0 ? items.slice(-opts.limit) : items;
}

/**
 * Verify hash-chain integrity and cryptographic signatures for every receipt.
 * @param {string} [filePath]
 * @param {{pubKeyFile?: string, publicKey?: string, hmacKey?: string}} [opts]
 */
function verifyAuditLog(filePath, opts = {}) {
  const file = filePath || auditLogFile();
  if (!fs.existsSync(file)) {
    return { ok: true, file, count: 0, brokenAt: null, reason: 'no audit log yet', headHash: GENESIS_HASH, keyId: null };
  }
  const raw = fs.readFileSync(file, 'utf8').trim();
  if (!raw) {
    return { ok: true, file, count: 0, brokenAt: null, reason: 'empty audit log', headHash: GENESIS_HASH, keyId: null };
  }

  let publicKey = opts.publicKey || null;
  if (!publicKey) {
    const pubPath = opts.pubKeyFile || auditPubKeyFile();
    if (fs.existsSync(pubPath)) publicKey = fs.readFileSync(pubPath, 'utf8');
  }
  const hmacKey = opts.hmacKey !== undefined ? opts.hmacKey : process.env.EAG_AUDIT_KEY || null;
  const verifier = { publicKey, hmacKey };

  const lines = raw.split('\n').filter(Boolean);
  let expectedPrev = GENESIS_HASH;
  let lastKeyId = null;

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    let rec;
    try {
      rec = JSON.parse(lines[i]);
    } catch {
      return { ok: false, file, count: lines.length, brokenAt: lineNum, reason: `line ${lineNum}: invalid JSON`, headHash: expectedPrev, keyId: lastKeyId };
    }
    if (rec.seq !== lineNum) {
      return { ok: false, file, count: lines.length, brokenAt: lineNum, reason: `line ${lineNum}: expected seq ${lineNum}, got ${rec.seq}`, headHash: expectedPrev, keyId: lastKeyId };
    }
    if (rec.prev_hash !== expectedPrev) {
      return { ok: false, file, count: lines.length, brokenAt: lineNum, reason: `line ${lineNum}: hash chain broken (prev_hash mismatch)`, headHash: expectedPrev, keyId: lastKeyId };
    }
    const recomputed = computeReceiptHash(rec);
    const a = Buffer.from(recomputed, 'utf8');
    const b = Buffer.from(String(rec.receipt_hash || ''), 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { ok: false, file, count: lines.length, brokenAt: lineNum, reason: `line ${lineNum}: receipt_hash tampered or mismatched`, headHash: expectedPrev, keyId: lastKeyId };
    }
    if (!verifyHashSig(rec.receipt_hash, rec.signature, rec.sig_alg, verifier)) {
      return { ok: false, file, count: lines.length, brokenAt: lineNum, reason: `line ${lineNum}: signature verification failed (${rec.sig_alg || 'unknown'})`, headHash: expectedPrev, keyId: lastKeyId };
    }
    expectedPrev = rec.receipt_hash;
    lastKeyId = rec.key_id || lastKeyId;
  }

  return { ok: true, file, count: lines.length, brokenAt: null, reason: null, headHash: expectedPrev, keyId: lastKeyId };
}

function auditStatus(filePath, opts = {}) {
  const file = filePath || auditLogFile();
  const verification = verifyAuditLog(file, opts);
  const tail = fs.existsSync(file) ? readTailReceipt(file) : null;
  const pubPath = opts.pubKeyFile || auditPubKeyFile();
  return {
    file,
    dir: auditDir(),
    exists: fs.existsSync(file),
    count: verification.count,
    verified: verification.ok,
    headHash: verification.headHash,
    sigAlg: tail ? tail.sig_alg : (process.env.EAG_AUDIT_KEY ? 'hmac-sha256' : 'ed25519'),
    keyId: verification.keyId,
    publicKeyPath: fs.existsSync(pubPath) ? pubPath : null,
    brokenAt: verification.brokenAt,
    reason: verification.reason,
  };
}

module.exports = {
  GENESIS_HASH,
  canonicalJson,
  sha256Hex,
  computeReceiptHash,
  ensureSigningKey,
  resolveHumanUser,
  sanitizeTarget,
  appendReceipt,
  readAuditLog,
  verifyAuditLog,
  auditStatus,
  auditLogFile,
};

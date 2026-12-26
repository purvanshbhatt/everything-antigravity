'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const audit = require('../../scripts/lib/audit');
const { googleKey: FAKE_KEY } = require('./fixtures');

const EAG = path.join(__dirname, '..', '..', 'bin', 'eag.js');
const tmpDir = (prefix = 'eag-audit-') => fs.mkdtempSync(path.join(os.tmpdir(), prefix));

test('appendReceipt builds an Ed25519-signed hash-chained JSONL log with required fields', () => {
  const dir = tmpDir();
  const file = path.join(dir, 'receipts.jsonl');
  const keyFile = path.join(dir, 'signing.pem');
  const pubKeyFile = path.join(dir, 'signing.pub.pem');

  const r1 = audit.appendReceipt({
    human_user: 'purvansh',
    agent_id: 'claude:sess-1',
    harness: 'claude',
    event: 'post-tool',
    tool_name: 'Bash',
    target_resource: 'npm test',
    policy_verdict: 'allow',
    policy_mode: 'enforce',
    policy_profile: 'strict',
  }, { file, keyFile, pubKeyFile });

  const r2 = audit.appendReceipt({
    human_user: 'purvansh',
    agent_id: 'claude:sess-1',
    harness: 'claude',
    event: 'pre-tool',
    tool_name: 'Bash',
    target_resource: 'rm -rf /',
    policy_verdict: 'deny',
    policy_mode: 'enforce',
    policy_profile: 'strict',
    rule_ids: ['rm-root'],
  }, { file, keyFile, pubKeyFile });

  assert.equal(r1.seq, 1);
  assert.equal(r1.prev_hash, audit.GENESIS_HASH);
  assert.equal(r1.sig_alg, 'ed25519');
  assert.equal(r2.seq, 2);
  assert.equal(r2.prev_hash, r1.receipt_hash);
  for (const field of ['human_user', 'agent_id', 'tool_name', 'target_resource', 'policy_verdict', 'timestamp']) {
    assert.ok(r1[field], `missing ${field}`);
  }

  // Public-key-only verification succeeds.
  const publicKey = fs.readFileSync(pubKeyFile, 'utf8');
  const v = audit.verifyAuditLog(file, { publicKey });
  assert.equal(v.ok, true);
  assert.equal(v.count, 2);
  assert.equal(v.headHash, r2.receipt_hash);
});

test('verifyAuditLog detects tampered fields, deleted lines, and bad signatures', () => {
  const dir = tmpDir();
  const file = path.join(dir, 'receipts.jsonl');
  const keyFile = path.join(dir, 'signing.pem');
  const pubKeyFile = path.join(dir, 'signing.pub.pem');

  for (let i = 0; i < 3; i++) {
    audit.appendReceipt({
      human_user: 'alice',
      agent_id: 'cursor:c1',
      tool_name: 'edit_file',
      target_resource: `src/f${i}.ts`,
      policy_verdict: 'allow',
    }, { file, keyFile, pubKeyFile });
  }
  const publicKey = fs.readFileSync(pubKeyFile, 'utf8');
  const lines = fs.readFileSync(file, 'utf8').trim().split('\n');

  // 1. Modify a field in line 2.
  const tamperedFile = path.join(dir, 'tampered.jsonl');
  const rec2 = JSON.parse(lines[1]);
  rec2.target_resource = 'src/evil.ts';
  fs.writeFileSync(tamperedFile, [lines[0], JSON.stringify(rec2), lines[2]].join('\n') + '\n');
  assert.equal(audit.verifyAuditLog(tamperedFile, { publicKey }).ok, false);

  // 2. Delete middle line.
  const deletedFile = path.join(dir, 'deleted.jsonl');
  fs.writeFileSync(deletedFile, [lines[0], lines[2]].join('\n') + '\n');
  assert.equal(audit.verifyAuditLog(deletedFile, { publicKey }).ok, false);

  // 3. Recompute hash without valid signature.
  const forgedFile = path.join(dir, 'forged.jsonl');
  const forged = JSON.parse(lines[1]);
  forged.policy_verdict = 'allow';
  forged.target_resource = 'innocent.ts';
  forged.receipt_hash = audit.computeReceiptHash(forged);
  fs.writeFileSync(forgedFile, [lines[0], JSON.stringify(forged), lines[2]].join('\n') + '\n');
  const forgedRes = audit.verifyAuditLog(forgedFile, { publicKey });
  assert.equal(forgedRes.ok, false);
  assert.match(forgedRes.reason, /signature/);
});

test('audit supports HMAC-SHA256 mode and redacts secrets from target_resource', () => {
  const dir = tmpDir();
  const file = path.join(dir, 'hmac.jsonl');
  const r = audit.appendReceipt({
    human_user: 'ci-bot',
    agent_id: 'antigravity:a1',
    tool_name: 'run_command',
    target_resource: `export API_KEY="${FAKE_KEY}"`,
    policy_verdict: 'allow',
  }, { file, hmacKey: 'test-hmac-key-material' });

  assert.equal(r.sig_alg, 'hmac-sha256');
  assert.ok(!r.target_resource.includes('KlMnOpQrStUvW'), 'secret must be redacted from audit log');
  assert.match(r.target_resource, /^\[redacted:/);
  assert.equal(audit.verifyAuditLog(file, { hmacKey: 'test-hmac-key-material' }).ok, true);
  assert.equal(audit.verifyAuditLog(file, { hmacKey: 'wrong-key' }).ok, false);
});

test('CLI eag audit status, verify, tail, and export work end-to-end', () => {
  const home = tmpDir('eag-ahome-');
  const env = { ...process.env, EAG_HOME: home };
  audit.appendReceipt({
    human_user: 'bob',
    agent_id: 'claude:c9',
    tool_name: 'Write',
    target_resource: 'app.ts',
    policy_verdict: 'allow',
  }, {
    file: path.join(home, 'audit', 'receipts.jsonl'),
    keyFile: path.join(home, 'audit', 'signing.pem'),
    pubKeyFile: path.join(home, 'audit', 'signing.pub.pem'),
  });

  const st = spawnSync(process.execPath, [EAG, 'audit', 'status', '--json'], { encoding: 'utf8', env });
  assert.equal(st.status, 0, st.stderr);
  assert.equal(JSON.parse(st.stdout).verified, true);
  assert.equal(JSON.parse(st.stdout).count, 1);

  const ver = spawnSync(process.execPath, [EAG, 'audit', 'verify'], { encoding: 'utf8', env });
  assert.equal(ver.status, 0);
  assert.match(ver.stdout, /OK/);

  const tail = spawnSync(process.execPath, [EAG, 'audit', 'tail', '-n', '5', '--json'], { encoding: 'utf8', env });
  assert.equal(tail.status, 0);
  assert.equal(JSON.parse(tail.stdout).length, 1);

  const expPath = path.join(home, 'export.jsonl');
  const exp = spawnSync(process.execPath, [EAG, 'audit', 'export', '--out', expPath], { encoding: 'utf8', env });
  assert.equal(exp.status, 0);
  assert.ok(fs.existsSync(expPath));
  assert.ok(fs.existsSync(`${expPath}.manifest.json`));
});

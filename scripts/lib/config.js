'use strict';
/**
 * Hook profile and policy mode resolution. Precedence (lowest → highest):
 * defaults → ~/.gemini/eag/config.json → environment variables → CLI flags.
 *
 * Modes:
 *  - `advisory` (default): fail-open on hook errors/garbage input; risky actions prompt.
 *  - `enforce`: fail-closed on hook errors/garbage input (deny + exit 2), escalate risky
 *    (`ask`) actions to `deny`, and force signed audit logging on.
 */
const { configFile, readJson, writeJson } = require('./paths');

const PROFILES = Object.freeze(['minimal', 'standard', 'strict']);
const MODES = Object.freeze(['advisory', 'enforce']);

/** Feature switches per profile. */
const PROFILE_FEATURES = Object.freeze({
  minimal: { guard: true, ask: false, secrets: false, tracker: false, memory: false, instincts: false, verifyGate: false, compactionNudge: false, autoFormat: false, consoleCheck: false, audit: false },
  standard: { guard: true, ask: true, secrets: true, tracker: true, memory: true, instincts: true, verifyGate: true, compactionNudge: true, autoFormat: false, consoleCheck: false, audit: true },
  strict: { guard: true, ask: true, secrets: true, tracker: true, memory: true, instincts: true, verifyGate: true, compactionNudge: true, autoFormat: true, consoleCheck: true, audit: true },
});

const FEATURE_IDS = Object.freeze(Object.keys(PROFILE_FEATURES.standard));

function loadUserConfig() {
  const cfg = readJson(configFile(), {});
  return cfg && typeof cfg === 'object' ? cfg : {};
}

/**
 * @param {{mode?: string, profile?: string}} [overrides]
 * @returns {{profile: string, mode: 'advisory'|'enforce', features: Record<string, boolean>, compactNudgeAt: number}}
 */
function resolveConfig(overrides = {}) {
  const user = loadUserConfig();
  const ovProfile = (overrides.profile || '').trim().toLowerCase();
  const envProfile = (process.env.EAG_HOOK_PROFILE || '').trim().toLowerCase();
  let profile = PROFILES.includes(ovProfile)
    ? ovProfile
    : PROFILES.includes(envProfile)
      ? envProfile
      : String(user.profile || 'standard').toLowerCase();
  if (!PROFILES.includes(profile)) profile = 'standard';

  const ovMode = (overrides.mode || '').trim().toLowerCase();
  const envMode = (process.env.EAG_MODE || '').trim().toLowerCase();
  let mode = MODES.includes(ovMode)
    ? ovMode
    : MODES.includes(envMode)
      ? envMode
      : String(user.mode || 'advisory').toLowerCase();
  if (!MODES.includes(mode)) mode = 'advisory';

  const features = { ...PROFILE_FEATURES[profile] };
  for (const id of FEATURE_IDS) {
    if (typeof user[id] === 'boolean' && profile !== 'minimal') features[id] = user[id];
  }
  const disabled = []
    .concat(Array.isArray(user.disabled) ? user.disabled : [])
    .concat((process.env.EAG_DISABLED_HOOKS || '').split(','))
    .map((s) => s.trim())
    .filter(Boolean);
  for (const id of disabled) {
    if (id in features) features[id] = false;
  }

  // Enforce mode mandates active guard, secret scanning, and signed audit logging.
  if (mode === 'enforce') {
    features.guard = true;
    features.ask = true;
    features.secrets = true;
    features.audit = true;
  }

  const nudge = Number(process.env.EAG_COMPACT_NUDGE_AT || user.compactNudgeAt || 60);
  return { profile, mode, features, compactNudgeAt: Number.isFinite(nudge) && nudge > 0 ? nudge : 60 };
}

function setProfile(profile) {
  if (!PROFILES.includes(profile)) throw new Error(`Unknown profile "${profile}". Use one of: ${PROFILES.join(', ')}`);
  const user = loadUserConfig();
  user.profile = profile;
  writeJson(configFile(), user);
  return user;
}

function setMode(mode) {
  if (!MODES.includes(mode)) throw new Error(`Unknown mode "${mode}". Use one of: ${MODES.join(', ')}`);
  const user = loadUserConfig();
  user.mode = mode;
  writeJson(configFile(), user);
  return user;
}

module.exports = { PROFILES, MODES, PROFILE_FEATURES, FEATURE_IDS, resolveConfig, setProfile, setMode, loadUserConfig };

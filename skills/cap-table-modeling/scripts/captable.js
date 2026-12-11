#!/usr/bin/env node
'use strict';
/**
 * Illustrative cap table model: SAFEs and notes converting into a priced round, then a
 * liquidation waterfall, each with reconciliation checks. Zero dependencies.
 * It is not the legal share ledger; counsel confirms every definition against signed documents.
 *
 *   node captable.js <input.json> [--exit 5000000,20000000]   prints JSON, exit code 1 if a check fails
 *   node captable.js --self-test
 *
 * shortcut: fractional shares, options counted as common with no strike, no dividends, no capped
 * participation, no warrants. Add them (or move to a spreadsheet) before relying on a close call.
 */
const fs = require('node:fs');
const assert = require('node:assert');

const near = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);

/** Solve the round price together with conversions and the option pool top-up. */
function priceRound(input) {
  const { holders, optionsGranted = 0, poolUnissued = 0, safes = [], notes = [], round } = input;
  const { preMoney, newMoney, poolPostPct = 0, convertsInPreMoney = true } = round;
  const existing = sum(holders, (h) => h.shares) + optionsGranted + poolUnissued;
  const converts = [
    ...safes.map((s) => ({ name: s.name, amount: s.amount, cap: s.cap, discount: s.discount || 0, postMoneyCap: s.type !== 'pre' })),
    ...notes.map((n) => ({ name: n.name, amount: n.principal * (1 + (n.rate || 0) * (n.days || 0) / 365), cap: n.cap, discount: n.discount || 0, postMoneyCap: false })),
  ];
  let price = preMoney / existing;
  let convShares = 0;
  let newShares = 0;
  let poolAdd = 0;
  let total = 0;
  let settled = false;
  // The price depends on the conversion shares and the pool top-up, which depend on the price.
  for (let i = 0; i < 1000 && !settled; i++) {
    for (const c of converts) {
      // Post-money cap: capitalization counts every converting security. Pre-money cap: existing shares only.
      c.capPrice = c.cap ? c.cap / (c.postMoneyCap ? existing + convShares : existing) : Infinity;
      c.discountPrice = price * (1 - c.discount);
      c.price = Math.min(c.capPrice, c.discountPrice);
      c.shares = c.amount / c.price;
    }
    const conv = sum(converts, (c) => c.shares);
    newShares = newMoney / price;
    total = (existing + conv + newShares - poolUnissued) / (1 - poolPostPct);
    poolAdd = poolPostPct * total - poolUnissued;
    if (poolAdd < 0) {
      poolAdd = 0;
      total = existing + conv + newShares;
    }
    const next = preMoney / (existing + (convertsInPreMoney ? conv : 0) + poolAdd);
    settled = near(next, price, 1e-13) && near(conv, convShares, 1e-13);
    price = next;
    convShares = conv;
  }
  assert(settled, 'round price did not converge; check the inputs');

  const postMoney = price * total;
  const rows = [
    ...holders.map((h) => ({ name: h.name, shares: h.shares })),
    { name: 'Options granted', shares: optionsGranted },
    { name: 'Option pool unissued', shares: poolUnissued + poolAdd },
    ...converts.map((c) => ({ name: c.name, shares: c.shares, price: c.price, converted: c.amount })),
    { name: 'New investors', shares: newShares, price },
  ].map((r) => ({ ...r, pct: r.shares / total }));
  const expectedPost = preMoney + newMoney + (convertsInPreMoney ? 0 : convShares * price);
  const checks = [
    { name: 'shares sum to fully diluted total', ok: near(sum(rows, (r) => r.shares), total) },
    { name: 'ownership sums to 100%', ok: near(sum(rows, (r) => r.pct), 1) },
    { name: 'price x total shares = post-money', ok: near(postMoney, expectedPost) },
    { name: 'new investors own new money / post-money', ok: near(newShares / total, newMoney / postMoney) },
    { name: 'unissued pool meets the post-money target', ok: (poolUnissued + poolAdd) / total >= poolPostPct - 1e-9 },
    { name: 'each instrument converts at the lower of cap and discount price', ok: converts.every((c) => c.price <= c.capPrice && c.price <= c.discountPrice) },
    { name: 'post-money SAFE at its cap owns amount / cap before new money', ok: converts.every((c) => !c.postMoneyCap || c.price < c.capPrice || near(c.shares / (existing + convShares), c.amount / c.cap)) },
  ];
  return { price, total, postMoney, poolAdd, rows, checks };
}

/**
 * Distribute exit proceeds. classes: { name, shares, pref, seniority, participating }.
 * pref is the total preference in currency (0 or absent for common); higher seniority is paid first.
 */
function waterfall(exit, classes) {
  const converted = new Set();
  const pay = () => {
    const out = new Map(classes.map((c) => [c.name, 0]));
    let left = exit;
    const prefs = classes.filter((c) => c.pref > 0 && !converted.has(c.name));
    for (const rank of [...new Set(prefs.map((c) => c.seniority || 0))].sort((a, b) => b - a)) {
      const tier = prefs.filter((c) => (c.seniority || 0) === rank);
      const due = sum(tier, (c) => c.pref);
      const paid = Math.min(left, due);
      for (const c of tier) out.set(c.name, (c.pref / due) * paid); // pari passu within a rank
      left -= paid;
    }
    const sharing = classes.filter((c) => !(c.pref > 0) || c.participating || converted.has(c.name));
    const shares = sum(sharing, (c) => c.shares);
    for (const c of sharing) out.set(c.name, out.get(c.name) + (left * c.shares) / shares);
    return out;
  };
  // A non-participating series converts when its as-converted share beats its preference.
  // Lowest preference per share decides first; repeat until nobody changes their mind.
  const optional = classes.filter((c) => c.pref > 0 && !c.participating).sort((a, b) => a.pref / a.shares - b.pref / b.shares);
  for (let changed = true; changed;) {
    changed = false;
    for (const c of optional) {
      if (converted.has(c.name)) continue;
      const before = pay().get(c.name);
      converted.add(c.name);
      if (pay().get(c.name) > before + 1e-9) changed = true;
      else converted.delete(c.name);
    }
  }
  const out = pay();
  const stable = [...converted].every((name) => {
    const now = out.get(name);
    converted.delete(name);
    const unconverted = pay().get(name);
    converted.add(name);
    return now >= unconverted - 1e-9;
  });
  return {
    exit,
    payouts: Object.fromEntries(out),
    converted: [...converted],
    checks: [
      { name: 'payouts sum to exit proceeds', ok: near(sum([...out.values()], (v) => v), exit) },
      { name: 'no payout is negative', ok: [...out.values()].every((v) => v >= 0) },
      { name: 'no converted series would do better on its preference', ok: stable },
    ],
  };
}

/** Post-round classes for the waterfall: converted amounts and new money carry a preference. */
function classesAfterRound(input, result) {
  const { round } = input;
  const preferred = (r, amount) => ({ name: r.name, shares: r.shares, pref: amount * (round.liqMultiple || 1), seniority: round.seniority ?? 1, participating: !!round.participating });
  return result.rows
    .filter((r) => r.name !== 'Option pool unissued')
    .map((r) => {
      if (r.name === 'New investors') return preferred(r, round.newMoney);
      if (r.converted !== undefined) return preferred(r, r.converted);
      const h = input.holders.find((x) => x.name === r.name) || {};
      return { name: r.name, shares: r.shares, pref: h.pref || 0, seniority: h.seniority || 0, participating: !!h.participating };
    });
}

function selfTest() {
  // 10,000,000 existing fully diluted shares; a 1,000,000 SAFE on a 10,000,000 post-money cap owns 10%.
  const input = {
    holders: [{ name: 'Founders', shares: 8000000 }],
    optionsGranted: 1000000,
    poolUnissued: 1000000,
    safes: [{ name: 'SAFE', amount: 1000000, cap: 10000000 }],
    round: { preMoney: 20000000, newMoney: 5000000, poolPostPct: 0.1 },
  };
  const r = priceRound(input);
  // Closed form: total = (existing + SAFE shares - old pool) / (1 - pool% - new money / post-money)
  assert(near(r.total, (10000000 + 10000000 / 9 - 1000000) / 0.7), 'total shares');
  assert(near(r.price, 25000000 / r.total), 'price');
  assert(r.checks.every((c) => c.ok), 'round checks');
  // A 20% discount beats a high cap: the note converts at 80% of the round price.
  const d = priceRound({ holders: [{ name: 'F', shares: 9000000 }], notes: [{ name: 'Note', principal: 500000, rate: 0.08, days: 365, cap: 90000000, discount: 0.2 }], round: { preMoney: 9000000, newMoney: 1000000 } });
  const note = d.rows.find((x) => x.name === 'Note');
  assert(near(note.price, d.price * 0.8) && near(note.converted, 540000) && d.checks.every((c) => c.ok), 'discount note');
  // 1x non-participating: 4,000,000 preference on 40% of the shares breaks even at a 10,000,000 exit.
  const classes = [{ name: 'Common', shares: 6000000 }, { name: 'Series A', shares: 4000000, pref: 4000000, seniority: 1 }];
  assert(near(waterfall(5000000, classes).payouts['Series A'], 4000000), 'takes preference');
  assert(near(waterfall(20000000, classes).payouts['Series A'], 8000000), 'converts');
  assert(near(waterfall(3000000, classes).payouts.Common, 0), 'common wiped out below the preference');
  classes[1].participating = true;
  assert(near(waterfall(20000000, classes).payouts['Series A'], 4000000 + 0.4 * 16000000), 'participating');
  assert(waterfall(7000000, classesAfterRound(input, r)).checks.every((c) => c.ok), 'waterfall checks');
  console.log('self-test passed');
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) {
    selfTest();
  } else if (!args[0] || args[0].startsWith('--')) {
    console.error('usage: node captable.js <input.json> [--exit 5000000,20000000] | --self-test');
    process.exit(2);
  } else {
    const input = JSON.parse(fs.readFileSync(args[0], 'utf8'));
    const result = priceRound(input);
    const exitArg = args[args.indexOf('--exit') + 1];
    const exits = args.includes('--exit') && exitArg ? exitArg.split(',').map(Number) : [];
    const classes = classesAfterRound(input, result);
    const waterfalls = exits.map((x) => waterfall(x, classes));
    console.log(JSON.stringify({ ...result, waterfalls }, null, 2));
    const failed = [...result.checks, ...waterfalls.flatMap((w) => w.checks)].filter((c) => !c.ok);
    if (failed.length) {
      console.error(`FAILED CHECKS: ${failed.map((c) => c.name).join('; ')}`);
      process.exit(1);
    }
  }
}

module.exports = { priceRound, waterfall, classesAfterRound };

#!/usr/bin/env node
/**
 * RateCraft 2027 — Freelance Rate, Quarterly Tax & 3-Tier Proposal CLI
 * Zero dependencies. Runs on any Node.js >= 18 runtime.
 *
 * Interactive Web App: https://ratecraft-2027.cloud.run
 */

function parseArgs(argv) {
  const opts = {
    net: 85000,
    overhead: 650,
    tax: 28,
    weeks: 46,
    hoursPerWeek: 40,
    utilization: 65,
    buffer: 15,
    projectHours: 40,
    currency: '$',
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    const next = argv[i + 1];
    if (a === '-h' || a === '--help') opts.help = true;
    else if (a === '--net' && next) { opts.net = Number(next); i += 1; }
    else if (a === '--overhead' && next) { opts.overhead = Number(next); i += 1; }
    else if (a === '--tax' && next) { opts.tax = Number(next); i += 1; }
    else if (a === '--weeks' && next) { opts.weeks = Number(next); i += 1; }
    else if (a === '--hours' && next) { opts.hoursPerWeek = Number(next); i += 1; }
    else if (a === '--utilization' && next) { opts.utilization = Number(next); i += 1; }
    else if (a === '--buffer' && next) { opts.buffer = Number(next); i += 1; }
    else if (a === '--project-hours' && next) { opts.projectHours = Number(next); i += 1; }
    else if (a === '--currency' && next) { opts.currency = String(next); i += 1; }
  }
  return opts;
}

function fmt(n, sym) {
  const rounded = Math.round(n).toLocaleString('en-US');
  return sym.length > 1 ? `${rounded} ${sym}` : `${sym}${rounded}`;
}

function roundClean(val) {
  if (val >= 10000) return Math.round(val / 100) * 100;
  if (val >= 1000) return Math.round(val / 50) * 50;
  return Math.round(val / 10) * 10;
}

function calculate(o) {
  const annualOverhead = o.overhead * 12;
  const taxRate = Math.min(0.8, Math.max(0, o.tax / 100));
  const bufferRate = Math.max(0, o.buffer / 100);
  const billableHours = Math.max(1, Math.round(o.weeks * o.hoursPerWeek * (o.utilization / 100)));

  const grossBeforeBuffer = (o.net + annualOverhead) / Math.max(0.15, 1 - taxRate);
  const grossTarget = grossBeforeBuffer * (1 + bufferRate);
  const annualTax = grossTarget * taxRate;
  const quarterlyTax = annualTax / 4;

  const breakEvenRate = grossBeforeBuffer / billableHours;
  const targetRate = grossTarget / billableHours;
  const dayRate = targetRate * 7;

  const naiveRate = o.net / 2000;
  const annualUnderchargeGap = Math.max(0, (targetRate - naiveRate) * billableHours);

  const tier1 = roundClean(targetRate * o.projectHours * 1.2);
  const tier2 = roundClean(tier1 * 1.35);
  const tier3 = roundClean(tier1 * 1.8);

  return {
    annualOverhead,
    billableHours,
    grossTarget,
    annualTax,
    quarterlyTax,
    breakEvenRate,
    targetRate,
    dayRate,
    naiveRate,
    annualUnderchargeGap,
    tiers: { tier1, tier2, tier3 },
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(`RateCraft 2027 — Freelance Rate, Tax & 3-Tier Proposal CLI

Usage:
  node bin/ratecraft.js [options]

Options:
  --net <amount>            Target annual take-home net income (default: 85000)
  --overhead <amount>       Monthly business overhead & software (default: 650)
  --tax <percent>           Effective tax & contributions % (default: 28)
  --weeks <count>           Working weeks per year (default: 46)
  --hours <count>           Work hours per week (default: 40)
  --utilization <percent>   Billable utilization % (default: 65)
  --buffer <percent>        Cash-flow & profit safety buffer % (default: 15)
  --project-hours <count>   Estimated hours for 3-tier quote (default: 40)
  --currency <symbol>       Currency symbol, e.g. $, €, £, RSD (default: $)
  -h, --help                Show this help

Interactive Web Calculator: https://ratecraft-2027.cloud.run`);
    return;
  }

  const r = calculate(opts);
  const s = opts.currency;

  console.log('\n======================================================');
  console.log('  RATECRAFT 2027 — FREELANCE PROFIT & RATE ENGINE');
  console.log('======================================================');
  console.log(`  Billable Hours / Year : ${r.billableHours.toLocaleString('en-US')} hrs (${opts.weeks} wks x ${opts.hoursPerWeek}h x ${opts.utilization}%)`);
  console.log(`  Gross Revenue Needed  : ${fmt(r.grossTarget, s)} (${fmt(r.grossTarget / 12, s)}/mo)`);
  console.log(`  Quarterly Tax Reserve : ${fmt(r.quarterlyTax, s)} (${fmt(r.annualTax, s)}/yr)`);
  console.log('------------------------------------------------------');
  console.log(`  Break-Even Hourly     : ${fmt(r.breakEvenRate, s)}/hr`);
  console.log(`  TARGET 2027 HOURLY    : ${fmt(r.targetRate, s)}/hr`);
  console.log(`  Recommended Day Rate  : ${fmt(r.dayRate, s)}/day (7h)`);
  console.log('------------------------------------------------------');
  console.log(`  Undercharging Warning : Naive 2,000h math = ${fmt(r.naiveRate, s)}/hr`);
  console.log(`  Annual Gap Protected  : +${fmt(r.annualUnderchargeGap, s)}/yr`);
  console.log('------------------------------------------------------');
  console.log(`  3-TIER FIXED PROPOSAL (${opts.projectHours}h + 20% scope buffer):`);
  console.log(`    Option 1 (Core)      : ${fmt(r.tiers.tier1, s)}  (50% deposit: ${fmt(r.tiers.tier1 * 0.5, s)})`);
  console.log(`    Option 2 (Growth ★)  : ${fmt(r.tiers.tier2, s)}  (50% deposit: ${fmt(r.tiers.tier2 * 0.5, s)})`);
  console.log(`    Option 3 (Executive) : ${fmt(r.tiers.tier3, s)}  (50% deposit: ${fmt(r.tiers.tier3 * 0.5, s)})`);
  console.log('======================================================');
  console.log('  Web App + Email Generator : https://ratecraft-2027.cloud.run');
  console.log('  Full 2027 Excel OS & Kit  : https://ratecraftco.gumroad.com/l/ratecraft-2027\n');
}

if (require.main === module) {
  main();
}

module.exports = { calculate };

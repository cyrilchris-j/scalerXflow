#!/usr/bin/env node
/**
 * test.js — Bijli Bol unit tests
 * Imports pure functions directly from public/js/app.js (no duplicated logic).
 * Run: node test/test.js
 * No npm install needed — uses only Node built-ins.
 */

'use strict';

const {
  parseDigits,
  parseGroupDigits,
  formatDigitGroups,
  detectIntent,
  detectIntentDetail,
  detectLanguage,
} = require('../public/js/app.js');

let passed = 0;
let failed = 0;

function assert(description, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) {
    console.log(`  ✅ ${description}`);
    passed++;
  } else {
    console.error(`  ❌ ${description}`);
    console.error(`     Expected: ${JSON.stringify(expected)}`);
    console.error(`     Got:      ${JSON.stringify(actual)}`);
    failed++;
  }
}

console.log('\n📋 BIJLI BOL — Unit Tests\n');

// ── Digit Parsing ──────────────────────
console.log('── Digit Parsing ──────────────────────');

assert(
  'All English digit words (1234567890)',
  parseDigits('one two three four five six seven eight nine zero'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Raw digits string',
  parseDigits('1234567890'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Digits with spaces and dashes',
  parseDigits('123 456 7890'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Transliterated Tamil (onnu rendu moonu naalu anju aaru ezhu ettu onbadu poojyam)',
  parseDigits('onnu rendu moonu naalu anju aaru ezhu ettu onbadu poojyam'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Hindi words (ek do teen char paanch chhe saat aath nau shunya)',
  parseDigits('ek do teen char paanch chhe saat aath nau shunya'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Mixed languages in one number ("ek teen onnu seven do paanch aaru eight nau zero")',
  parseDigits('ek teen onnu seven do paanch aaru eight nau zero'),
  ['1', '3', '1', '7', '2', '5', '6', '8', '9', '0']
);

assert(
  'Mixed digits and words ("one 2 three 4567890")',
  parseDigits('one 2 three 4567890'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Double digit phrasing ("double five double five zero zero 1 2 3 4")',
  parseDigits('double five double five zero zero 1 2 3 4'),
  ['5', '5', '5', '5', '0', '0', '1', '2', '3', '4']
);

assert(
  'Tamil Unicode numerals ("௧௨௩௪௫௬௭௮௯௦")',
  parseDigits('௧௨௩௪௫௬௭௮௯௦'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Devanagari numerals ("१२३४५६७८९०")',
  parseDigits('१२३४५६७८९०'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

assert(
  'Accent typo tolerance ("sevan fife moonoo naalu anju aaru")',
  parseDigits('sevan fife moonoo naalu anju aaru'),
  ['7', '5', '3', '4', '5', '6']
);

assert(
  'Short input (5 digits) returns null',
  parseDigits('one two three four five'),
  null
);

assert(
  'Empty string returns null',
  parseDigits(''),
  null
);

assert(
  'Clips to 10 digits when more given',
  parseDigits('1 2 3 4 5 6 7 8 9 0 1 2'),
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
);

// ── Group Formatting & Repair ──────────
console.log('\n── Group Formatting & Repair ──────────');

assert(
  'Format 10 digits: 4-3-3 groups',
  formatDigitGroups(['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']),
  '1234 - 567 - 890'
);

assert(
  'Format <10 digits: space separated',
  formatDigitGroups(['1', '2', '3', '4', '5']),
  '1 2 3 4 5'
);

assert(
  'Group repair: parse 4 digits for first group ("one two 3 four")',
  parseGroupDigits('one two 3 four', 4),
  ['1', '2', '3', '4']
);

assert(
  'Group repair: parse 3 digits for middle group ("anju aaru seven")',
  parseGroupDigits('anju aaru seven', 3),
  ['5', '6', '7']
);

assert(
  'Group repair: rejects wrong length (2 digits when 3 expected)',
  parseGroupDigits('five six', 3),
  null
);

// ── Intent Detection ───────────────────
console.log('\n── Intent Detection ──────────────────');

assert('English "check my bill"',        detectIntent('check my bill'),       'check_bill');
assert('Hindi "bill batao"',             detectIntent('bill batao'),          'check_bill');
assert('Tamil transliterated "evlo"',    detectIntent('En bill evlo?'),       'check_bill');
assert('"mera bill kitna hai"',          detectIntent('mera bill kitna hai'), 'check_bill');
assert('"yes"',                          detectIntent('yes'),                 'yes');
assert('"haan"',                         detectIntent('haan'),                'yes');
assert('"aama" (Tamil yes)',             detectIntent('aama'),                'yes');
assert('"no"',                           detectIntent('no'),                  'no');
assert('"nahi"',                         detectIntent('nahi'),                'no');
assert('"illai" (Tamil no)',             detectIntent('illai seri illai'),    'no');
assert('"pay karo"',                     detectIntent('pay karo'),            'pay');
assert('"seluttu" (Tamil pay)',          detectIntent('seluttu'),             'pay');
assert('"why is my bill high"',          detectIntent('why is my bill high'), 'why_high');
assert('"kyun zyada" (Hindi high bill)', detectIntent('kyun zyada hai'),      'why_high');
assert('"yen adhigama irukku"',          detectIntent('yen adhigama irukku'), 'why_high');
assert('"remind me"',                    detectIntent('remind me'),           'remind');
assert('"repeat"',                       detectIntent('repeat'),              'repeat');
assert('"dobara" (Hindi repeat)',        detectIntent('dobara bolo'),         'repeat');
assert('"stop"',                         detectIntent('stop'),                'stop');
assert('"nirutthu" (Tamil stop)',        detectIntent('nirutthu'),            'stop');
assert('"change number"',                detectIntent('change number'),       'change_number');
assert('Group selector "middle"',        detectIntent('middle'),              'group_2');
assert('Fuzzy accent "bataw" -> uncertain check_bill', detectIntentDetail('bataw'), { intent: 'check_bill', uncertain: true });
assert('Gibberish returns "unknown"',    detectIntent('asjkdhaksjdh'),        'unknown');
assert('Empty string returns "unknown"', detectIntent(''),                    'unknown');

// ── Language Detection (Most Recent) ───
console.log('\n── Language Detection ─────────────────');

assert('Tamil Unicode script',               detectLanguage('உங்கள் பில் எவ்வளவு?'), 'ta');
assert('Hindi Unicode script',               detectLanguage('बिल बताओ'),             'hi');
assert('English command',                    detectLanguage('check my bill'),        'en');
assert('Tamil transliterated "evlo"',        detectLanguage('En bill evlo'),         'ta');
assert('Hindi transliterated "haan batao"',  detectLanguage('haan batao'),           'hi');
assert('Mixed Hindi->Tamil uses most recent ("mera bill evlo?")', detectLanguage('mera bill evlo?'), 'ta');
assert('Mixed Tamil->Hindi uses most recent ("en bill batao")',   detectLanguage('en bill batao'),   'hi');
assert('Mixed Hindi->English uses most recent ("mera bill check")', detectLanguage('mera bill check'), 'en');
assert('Pure digits return null (keeps active lang)', detectLanguage('9876543210'), null);
assert('English digit words during digitPhase return null', detectLanguage('one two three', { digitPhase: true }), null);
assert('Null input',                         detectLanguage(null),                   null);

// ════════════════════════════════════════
// RESULTS
// ════════════════════════════════════════
console.log(`\n${'─'.repeat(40)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);
if (failed === 0) {
  console.log('🎉 All tests passed!\n');
  process.exit(0);
} else {
  console.error(`⚠️  ${failed} test(s) failed.\n`);
  process.exit(1);
}

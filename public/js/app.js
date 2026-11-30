/**
 * BIJLI BOL — Voice App Core
 * Handles: speech recognition, TTS (0.85x), fuzzy intent matching,
 * multilingual digit parsing + group repair, state machine, UI updates.
 * No external APIs or keys. Works offline for static assets; Web Speech API in Chrome.
 */

'use strict';

// ═══════════════════════════════════════════
// 1. I18N — All strings in Tamil, Hindi, English
// ═══════════════════════════════════════════
const I18N = {
  ta: {
    greeting:         'வணக்கம்! நான் பிஜ்லி போல். உங்கள் மின் கட்டணத்தை குரலில் கட்டலாம். "என் பில் எவ்வளவு?" என்று சொல்லுங்கள்.',
    ask_number:       'சரி! உங்கள் 10 இலக்க நுகர்வோர் எண்ணை சொல்லுங்கள்.',
    confirm_number:   'நான் கேட்டது: {num}. சரியா? "ஆமா" அல்லது "இல்லை" சொல்லுங்கள்.',
    ask_which_group:  'எந்த பகுதி தவறு? முதல் ({g0}), நடு ({g1}), கடைசி ({g2}) — அல்லது "எல்லாம்" சொல்லுங்கள்.',
    fix_group:        '{label} ({count} இலக்கங்கள்) மட்டும் மீண்டும் சொல்லுங்கள்.',
    group_labels:     ['முதல் பகுதி', 'நடு பகுதி', 'கடைசி பகுதி'],
    bill_info:        '{name} அவர்களின் மின் கட்டணம் ₹{amount}. கட்டண கடைசி தேதி {due}. இப்போது கட்டவா?',
    bill_remembered:  'நினைவில் உள்ள எண் {num}. {bill}',
    upi_ready:        'சரி! கீழே உள்ள UPI பட்டனை அழுத்துங்கள். PIN உங்கள் தொலைபேசியில் மட்டுமே உள்ளிடவும் — PIN அல்லது OTP-ஐ எப்போதும் சொல்லாதீர்கள்.',
    payment_info:     'UPI கொடுப்பனவு சரிபார்க்கப்படுகிறது...',
    payment_ok:       '₹{amount} கட்டணம் வெற்றிகரமாக செலுத்தப்பட்டது! இது டெமோ ஆகும்.',
    payment_fail:     'கொடுப்பனவு தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவா? "ஆமா" சொல்லுங்கள்.',
    high_bill:        'இந்த மாதம் {cur} யூனிட், கடந்த மாதம் {prev} யூனிட் — {diff} யூனிட் அதிகம். AC அல்லது மோட்டார் உபயோகம் அதிகரித்திருக்கலாம்.',
    lower_bill:       'இந்த மாதம் {cur} யூனிட், கடந்த மாதம் {prev} யூனிட் — {diff} யூனிட் குறைவு! உங்கள் பயன்பாடு சாதாரணமாக உள்ளது.',
    same_bill:        'இந்த மாதமும் கடந்த மாதமும் {cur} யூனிட் மட்டுமே பயன்படுத்தியுள்ளீர்கள்.',
    need_bill_first:  'முதலில் உங்கள் பில் பார்க்க "என் பில் எவ்வளவு?" என்று சொல்லுங்கள்.',
    remind_ok:        'சரி! கடைசி தேதிக்கு முன் கட்டண நினைவூட்டல் அனுப்பப்படும். இது டெமோ ஆகும்.',
    repeat:           'மீண்டும் சொல்கிறேன்: {msg}',
    confirm_intent:   'நீங்கள் "{action}" என்று சொன்னீர்களா? "ஆமா" அல்லது "இல்லை" சொல்லுங்கள்.',
    not_understood:   'மன்னிக்கவும். நான் மின் கட்டணம் பார்க்கவும் கட்டவும் உதவுகிறேன். "என் பில் எவ்வளவு?" என்று சொல்லுங்கள்.',
    ask_again:        'மீண்டும் சொல்லுங்கள். நான் சரியாக கேட்கவில்லை.',
    quiet_place:      'சத்தம் அதிகமாக உள்ளது. அமைதியான இடத்தில் இருந்து முயற்சிக்கவும்.',
    yesno_mode:       'ஆமா அல்லது இல்லை மட்டும் சொல்லுங்கள். {q}',
    yesno_q_bill:     'உங்கள் மின் கட்டணத்தை பார்க்கவா? ஆமா அல்லது இல்லை சொல்லுங்கள்.',
    yesno_q_demo_num: 'டெமோ எண் 1234567890 பயன்படுத்தவா? ஆமா அல்லது இல்லை சொல்லுங்கள்.',
    yesno_q_pay:      '₹{amount} கட்டவா? ஆமா அல்லது இல்லை சொல்லுங்கள்.',
    yesno_q_retry:    'மீண்டும் கட்ட முயற்சிக்கவா? ஆமா அல்லது இல்லை சொல்லுங்கள்.',
    mic_denied:       'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. கீழே உள்ள "Test without mic" பட்டன்களை பயன்படுத்தவும்.',
    no_support:       'இந்த browser speech recognition ஆதரிக்கவில்லை. Chrome பயன்படுத்தவும் அல்லது கீழே உள்ள பட்டன்களை தட்டவும்.',
    stopped:          'நிறுத்தப்பட்டது. மீண்டும் தொடங்க mic பட்டனை அழுத்தவும்.',
    number_saved:     'சரி, {num} நினைவில் வைக்கப்பட்டது.',
    number_cleared:   'நுகர்வோர் எண் நீக்கப்பட்டது. புதிய 10 இலக்க எண்ணை சொல்லுங்கள்.',
    not_found:        'இந்த எண் கிடைக்கவில்லை. டெமோ எண்கள்: 1234567890, 9876543210, 5555001234.',
    intent_names: {
      check_bill: 'பில் பார்க்க',
      pay: 'பில் கட்ட',
      why_high: 'பில் அதிகமான காரணம்',
      remind: 'நினைவூட்டல்',
      repeat: 'மீண்டும் சொல்ல',
      stop: 'நிறுத்த',
      change_number: 'எண் மாற்ற',
    },
  },
  hi: {
    greeting:         'नमस्ते! मैं बिजली बोल हूँ। बोलकर बिजली बिल देखें और चुकाएँ। "बिल बताओ" कहिए।',
    ask_number:       'ठीक है! अपना 10 अंकों का उपभोक्ता नंबर बोलिए।',
    confirm_number:   'मैंने सुना: {num}. क्या यह सही है? "हाँ" या "नहीं" बोलिए।',
    ask_which_group:  'कौन सा हिस्सा गलत है? पहला ({g0}), बीच ({g1}), आख़िरी ({g2}) — या "सब" बोलिए।',
    fix_group:        'सिर्फ़ {label} ({count} अंक) दोबारा बोलिए।',
    group_labels:     ['पहला हिस्सा', 'बीच का हिस्सा', 'आख़िरी हिस्सा'],
    bill_info:        '{name} जी का बिजली बिल ₹{amount} है। देय तारीख {due}। अभी भुगतान करें?',
    bill_remembered:  'याद रखा गया नंबर {num}। {bill}',
    upi_ready:        'ठीक है! नीचे UPI बटन दबाएँ। PIN सिर्फ़ अपने फ़ोन पर डालें — कभी भी PIN या OTP बोलकर न बताएँ।',
    payment_info:     'UPI भुगतान जाँच हो रही है...',
    payment_ok:       '₹{amount} का भुगतान सफल! यह डेमो है।',
    payment_fail:     'भुगतान असफल रहा। फिर से कोशिश करें? "हाँ" बोलिए।',
    high_bill:        'इस महीने {cur} यूनिट, पिछले महीने {prev} यूनिट — {diff} यूनिट ज़्यादा। AC या मोटर का इस्तेमाल बढ़ा होगा।',
    lower_bill:       'इस महीने {cur} यूनिट, पिछले महीने {prev} यूनिट — {diff} यूनिट कम! आपका उपयोग सामान्य है।',
    same_bill:        'इस महीने और पिछले महीने दोनों में {cur} यूनिट ही उपयोग हुए हैं।',
    need_bill_first:  'पहले अपना बिल देखने के लिए "बिल बताओ" कहिए।',
    remind_ok:        'ठीक है! देय तारीख से पहले भुगतान रिमाइंडर भेजा जाएगा। यह डेमो है।',
    repeat:           'दोबारा: {msg}',
    confirm_intent:   'क्या आपने "{action}" कहा? "हाँ" या "नहीं" बोलिए।',
    not_understood:   'माफ़ करें। मैं बिजली बिल देखने और चुकाने में मदद करता हूँ। "बिल बताओ" कहिए।',
    ask_again:        'दोबारा बोलिए। मुझे सही से सुनाई नहीं दिया।',
    quiet_place:      'बहुत शोर है। किसी शांत जगह से कोशिश करें।',
    yesno_mode:       'सिर्फ़ हाँ या नहीं बोलिए। {q}',
    yesno_q_bill:     'क्या आप अपना बिजली बिल देखना चाहते हैं? हाँ या नहीं बोलिए।',
    yesno_q_demo_num: 'क्या डेमो नंबर 1234567890 इस्तेमाल करें? हाँ या नहीं बोलिए।',
    yesno_q_pay:      'क्या अभी ₹{amount} का भुगतान करें? हाँ या नहीं बोलिए।',
    yesno_q_retry:    'क्या फिर से भुगतान की कोशिश करें? हाँ या नहीं बोलिए।',
    mic_denied:       'माइक्रोफ़ोन की अनुमति नहीं मिली। नीचे के "Test without mic" बटन का उपयोग करें।',
    no_support:       'यह browser speech recognition नहीं चलाता। Chrome इस्तेमाल करें या नीचे के बटन दबाएँ।',
    stopped:          'रुक गया। फिर शुरू करने के लिए mic दबाएँ।',
    number_saved:     'ठीक है, {num} याद रखा गया।',
    number_cleared:   'नंबर हटा दिया गया। नया 10 अंकों का नंबर बोलिए।',
    not_found:        'यह नंबर नहीं मिला। डेमो नंबर हैं: 1234567890, 9876543210, 5555001234.',
    intent_names: {
      check_bill: 'बिल देखना',
      pay: 'बिल भरना',
      why_high: 'बिल ज़्यादा क्यों है',
      remind: 'रिमाइंडर',
      repeat: 'दोबारा सुनना',
      stop: 'रुकना',
      change_number: 'नंबर बदलना',
    },
  },
  en: {
    greeting:         'Hello! I am Bijli Bol. Check and pay your electricity bill by voice. Say "check my bill" to begin.',
    ask_number:       'Please say your 10-digit consumer number.',
    confirm_number:   'I heard: {num}. Is that correct? Say "yes" or "no".',
    ask_which_group:  'Which part is wrong? First ({g0}), middle ({g1}), or last ({g2}) — or say "all".',
    fix_group:        'Please say only the {label} ({count} digits).',
    group_labels:     ['first group', 'middle group', 'last group'],
    bill_info:        '{name}\'s electricity bill is ₹{amount}. Due date: {due}. Pay now?',
    bill_remembered:  'Using saved number {num}. {bill}',
    upi_ready:        'Tap Approve UPI below. Enter your UPI PIN only on your own phone — never speak your PIN or OTP.',
    payment_info:     'Verifying UPI payment...',
    payment_ok:       'Payment of ₹{amount} successful! This is a demo.',
    payment_fail:     'Payment failed. Would you like to try again? Say "yes".',
    high_bill:        'You used {cur} units this month vs {prev} last month — {diff} units more. AC or motor usage may have increased.',
    lower_bill:       'You used {cur} units this month vs {prev} last month — {diff} units less! Your usage is normal.',
    same_bill:        'You used {cur} units this month, the same as last month.',
    need_bill_first:  'First say "check my bill" so I can load your consumer details.',
    remind_ok:        'Done! A payment reminder will be sent before the due date. This is a demo.',
    repeat:           'Again: {msg}',
    confirm_intent:   'Did you mean "{action}"? Say "yes" or "no".',
    not_understood:   'Sorry, I can only check and pay electricity bills. Say "check my bill" to start.',
    ask_again:        'Please say that again. I didn\'t catch it.',
    quiet_place:      'Too much noise. Please try from a quieter place.',
    yesno_mode:       'Please say only yes or no. {q}',
    yesno_q_bill:     'Do you want to check your electricity bill? Say yes or no.',
    yesno_q_demo_num: 'Use demo consumer number 1234567890? Say yes or no.',
    yesno_q_pay:      'Pay ₹{amount} now? Say yes or no.',
    yesno_q_retry:    'Try payment again? Say yes or no.',
    mic_denied:       'Microphone permission denied. Use the "Test without mic" buttons below.',
    no_support:       'Speech recognition is not supported in this browser. Use Chrome or tap the test buttons below.',
    stopped:          'Stopped. Press the mic button to restart.',
    number_saved:     'Got it, {num} saved.',
    number_cleared:   'Saved number cleared. Please say your 10-digit consumer number.',
    not_found:        'Number not found. Demo numbers: 1234567890, 9876543210, 5555001234.',
    intent_names: {
      check_bill: 'check bill',
      pay: 'pay bill',
      why_high: 'why bill is high',
      remind: 'set reminder',
      repeat: 'repeat',
      stop: 'stop',
      change_number: 'change number',
    },
  }
};

function t(lang, key, vars = {}) {
  let str = (I18N[lang] && I18N[lang][key] !== undefined) ? I18N[lang][key] : I18N.en[key];
  if (typeof str !== 'string') return str;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
  }
  return str;
}

// ═══════════════════════════════════════════
// 2. DIGIT WORD MAP & FUZZY PARSING
// ═══════════════════════════════════════════
const DIGIT_WORDS = {
  // English
  zero: 0, oh: 0, one: 1, won: 1, two: 2, too: 2, three: 3, tree: 3,
  four: 4, fife: 5, five: 5, six: 6, seven: 7, sevan: 7, eight: 8, ate: 8, nine: 9, niner: 9,
  // Hindi (Devanagari)
  'शून्य': 0, 'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पाँच': 5, 'पांच': 5,
  'छः': 6, 'छह': 6, 'सात': 7, 'आठ': 8, 'नौ': 9,
  // Hindi (transliterated)
  shunya: 0, sunya: 0, ek: 1, ik: 1, do: 2, teen: 3, tin: 3, char: 4, chaar: 4,
  paanch: 5, panch: 5, chhe: 6, che: 6, chhah: 6, saat: 7, sat: 7, aath: 8, aat: 8, nau: 9,
  // Tamil (Unicode)
  'பூஜ்ஜியம்': 0, 'ஒன்று': 1, 'ஒண்ணு': 1, 'இரண்டு': 2, 'ரெண்டு': 2, 'மூன்று': 3, 'மூணு': 3,
  'நான்கு': 4, 'நாலு': 4, 'ஐந்து': 5, 'அஞ்சு': 5, 'ஆறு': 6, 'ஏழு': 7, 'எட்டு': 8, 'ஒன்பது': 9,
  // Tamil (transliterated)
  poojyam: 0, poojjiyam: 0, onnu: 1, onru: 1, ondru: 1, rendu: 2, irandu: 2,
  moonu: 3, moondru: 3, naalu: 4, nangu: 4, naangu: 4, anju: 5, aindhu: 5, ainthu: 5,
  aaru: 6, ezhu: 7, yezhu: 7, ettu: 8, onbadu: 9, onpathu: 9, ombathu: 9,
};

const DIGIT_KEYS = Object.keys(DIGIT_WORDS);

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/**
 * Convert Tamil (௦-௯) and Devanagari (०-९) numerals to ASCII 0-9.
 */
function normalizeUnicodeNumerals(text) {
  return text
    .replace(/[\u0966-\u096F]/g, ch => String(ch.charCodeAt(0) - 0x0966))
    .replace(/[\u0BE6-\u0BEF]/g, ch => String(ch.charCodeAt(0) - 0x0BE6));
}

function matchDigitWord(tok) {
  if (tok in DIGIT_WORDS) return String(DIGIT_WORDS[tok]);
  // Fuzzy fallback only for >= 4 char Latin words to avoid "no" -> "do" collisions
  if (/^[a-z]{4,}$/.test(tok)) {
    const maxDist = tok.length >= 6 ? 2 : 1;
    let bestKey = null;
    let bestDist = maxDist + 1;
    for (const k of DIGIT_KEYS) {
      if (!/^[a-z]{4,}$/.test(k)) continue;
      const d = levenshtein(tok, k);
      if (d < bestDist) {
        bestDist = d;
        bestKey = k;
      }
    }
    if (bestKey) return String(DIGIT_WORDS[bestKey]);
  }
  return null;
}

function extractDigitSequence(text) {
  if (!text) return [];
  const digits = [];
  const normalized = normalizeUnicodeNumerals(text).toLowerCase().trim();
  const tokens = normalized.split(/[\s,.\-]+/).filter(Boolean);

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if ((tok === 'double' || tok === 'triple') && i + 1 < tokens.length) {
      const repeatCount = tok === 'double' ? 2 : 3;
      const next = tokens[i + 1];
      const nextDigit = /^\d$/.test(next) ? next : matchDigitWord(next);
      if (nextDigit !== null) {
        for (let r = 0; r < repeatCount; r++) digits.push(nextDigit);
        i++;
        continue;
      }
    }
    if (/^\d+$/.test(tok)) {
      for (const ch of tok) digits.push(ch);
    } else {
      const matched = matchDigitWord(tok);
      if (matched !== null) digits.push(matched);
    }
  }
  return digits;
}

/**
 * Extract up to 10 digits from spoken transcript (requires at least 6 digits).
 * Returns array of digit strings or null.
 */
function parseDigits(text) {
  if (!text) return null;
  const digits = extractDigitSequence(text);
  if (digits.length >= 6) return digits.slice(0, 10);

  const numericChars = normalizeUnicodeNumerals(text).replace(/[^0-9]/g, '');
  if (numericChars.length >= 6) return numericChars.slice(0, 10).split('');

  return null;
}

/**
 * Extract digits for a single misheard group (expectedLen = 3 or 4).
 */
function parseGroupDigits(text, expectedLen) {
  if (!text) return null;
  const digits = extractDigitSequence(text);
  if (digits.length === expectedLen) return digits;
  const raw = normalizeUnicodeNumerals(text).replace(/[^0-9]/g, '');
  if (raw.length === expectedLen) return raw.split('');
  return null;
}

function splitDigitGroups(digits) {
  const d = digits.slice(0, 10);
  return [
    d.slice(0, 4).join(''),
    d.slice(4, 7).join(''),
    d.slice(7, 10).join(''),
  ];
}

/**
 * Format digits into groups of 3-4: 4-3-3 for 10-digit number
 */
function formatDigitGroups(digits) {
  const d = digits.slice(0, 10);
  if (d.length < 10) return d.join(' ');
  return splitDigitGroups(d).join(' - ');
}

// ═══════════════════════════════════════════
// 3. INTENT & LANGUAGE MATCHER
// ═══════════════════════════════════════════
const INTENTS = [
  {
    name: 'stop',
    test: (l) => /\b(stop|quit|exit|ruko|nirutthu)\b/.test(l)
                 || l.includes('band karo') || l.includes('நிறுத்து'),
  },
  {
    name: 'repeat',
    test: (l) => /\b(repeat|again|dobara|phir|sollu)\b/.test(l)
                 || l.includes('once more') || l.includes('மறு') || l.includes('फिर')
                 || l.includes('matra'),
  },
  {
    name: 'why_high',
    test: (l) => {
      const q = /\b(why|kyun|yen|yeno|reason)\b/.test(l);
      const u = /\b(high|zyada|adhik|adhigam|adhigama|units|usage|compare)\b/.test(l);
      return q || u || l.includes('அதிக') || l.includes('ஏன்') || l.includes('ज़्यादा') || l.includes('क्यों');
    },
  },
  {
    name: 'remind',
    test: (l) => /\b(remind|reminder|ninavootu|yaad|alert)\b/.test(l)
                 || l.includes('நினைவு') || l.includes('याद'),
  },
  {
    name: 'change_number',
    test: (l) => /\b(change|switch|new|different|maathu|badlo)\b/.test(l)
                 && /\b(number|consumer|account|no|id)\b/.test(l)
                 || l.includes('மாற்று') || l.includes('बदलो'),
  },
  {
    name: 'pay',
    test: (l) => /\b(pay|payment|seluttu|upi|transfer|approve)\b/.test(l)
                 || l.includes('செலு') || l.includes('karna') || l.includes('bharke') || l.includes('bhardu')
                 || l.includes('pay karo') || l.includes('भुगतान'),
  },
  {
    name: 'check_bill',
    test: (l) => /\b(bill|batao|evlo|check|electricity|kitna)\b/.test(l)
                 || l.includes('en bill') || l.includes('my bill') || l.includes('mera bill')
                 || l.includes('பில்') || l.includes('மின்')
                 || l.includes('बिल') || /\b(tell me|show)\b/.test(l),
  },
  {
    name: 'yes',
    test: (l) => /\b(yes|yeah|yep|yup|ok|okay|haan|han|aama|aamaa|sure|correct|right|sahi|sari|retry)\b/.test(l)
                 || l.includes('ஆமா') || l.includes('हाँ') || l.includes('சரி'),
  },
  {
    name: 'no',
    test: (l) => /\b(no|nope|nahi|nahin|illai|illa|wrong|galat|cancel)\b/.test(l)
                 || l.includes('இல்லை') || l.includes('नहीं'),
  },
  {
    name: 'group_1',
    test: (l) => /\b(first|1st|one|mudhal|pehla|group 1)\b/.test(l) || l.includes('முதல்') || l.includes('पहला'),
  },
  {
    name: 'group_2',
    test: (l) => /\b(middle|second|2nd|two|naduvula|beech|doosra|group 2)\b/.test(l) || l.includes('நடு') || l.includes('बीच'),
  },
  {
    name: 'group_3',
    test: (l) => /\b(last|third|3rd|three|kadaisi|aakhri|teesra|group 3)\b/.test(l) || l.includes('கடைசி') || l.includes('आख़िरी'),
  },
  {
    name: 'group_all',
    test: (l) => /\b(all|full|everything|ellam|sab)\b/.test(l) || l.includes('எல்லாம்') || l.includes('सब'),
  },
];

// Fuzzy accent keywords for fallback confirmation when exact rules miss
const FUZZY_KEYWORDS = [
  { word: 'batao',   intent: 'check_bill' },
  { word: 'evlo',    intent: 'check_bill' },
  { word: 'check',   intent: 'check_bill' },
  { word: 'seluttu', intent: 'pay' },
  { word: 'payment', intent: 'pay' },
  { word: 'approve', intent: 'pay' },
  { word: 'remind',  intent: 'remind' },
  { word: 'repeat',  intent: 'repeat' },
  { word: 'dobara',  intent: 'repeat' },
  { word: 'nirutthu',intent: 'stop' },
  { word: 'aama',    intent: 'yes' },
  { word: 'haan',    intent: 'yes' },
  { word: 'illai',   intent: 'no' },
  { word: 'nahi',    intent: 'no' },
];

function detectIntentDetail(text) {
  if (!text) return { intent: 'unknown', uncertain: false };
  const lower = text.toLowerCase().trim();
  for (const intent of INTENTS) {
    if (intent.test(lower)) return { intent: intent.name, uncertain: false };
  }
  // Fuzzy accent match: allow edit distance 1–2 on words >= 4 chars
  const tokens = lower.split(/[^a-z]+/).filter(w => w.length >= 4);
  for (const tok of tokens) {
    for (const entry of FUZZY_KEYWORDS) {
      const maxDist = entry.word.length >= 6 ? 2 : 1;
      if (levenshtein(tok, entry.word) <= maxDist) {
        return { intent: entry.intent, uncertain: true };
      }
    }
  }
  return { intent: 'unknown', uncertain: false };
}

function detectIntent(text) {
  return detectIntentDetail(text).intent;
}

const LANG_TOKEN_MAP = {
  ta: new Set([
    'evlo','en','aama','aamaa','illai','illa','seluttu','yen','yeno','adhigam','adhigama',
    'nirutthu','ninavootu','matra','sollu','solu','sari','onnu','onru','ondru','rendu',
    'irandu','moonu','moondru','naalu','anju','aaru','ezhu','ettu','onbadu','mudhal',
    'naduvula','kadaisi','ellam','maathu'
  ]),
  hi: new Set([
    'batao','mera','kitna','haan','han','nahi','nahin','karo','karna','kyun','zyada',
    'adhik','dobara','phir','bolo','yaad','ruko','band','sahi','galat','pehla','beech',
    'aakhri','sab','badlo','ek','teen','char','chaar','paanch','chhe','saat','aath','nau'
  ]),
  en: new Set([
    'check','my','bill','electricity','yes','yeah','yep','no','nope','pay','now','why',
    'high','remind','repeat','stop','change','number','approve','first','middle','last','all'
  ]),
};

/**
 * Detect the MOST RECENT language used in a (possibly mixed-language) sentence.
 * Pure numeric strings (e.g. "1234567890") return null so active language stays intact.
 */
function detectLanguage(text, options = {}) {
  if (!text) return null;
  const trimmed = text.trim();
  if (!trimmed) return null;

  // Pure numerals/punctuation should not override the user's selected language
  if (/^[\d\u0966-\u096F\u0BE6-\u0BEF\s,\-./]+$/.test(trimmed)) return null;

  const tokens = trimmed.toLowerCase().split(/[\s,.\-?!]+/).filter(Boolean);
  let lastLang = null;

  for (const tok of tokens) {
    if (/[\u0B80-\u0BFF]/.test(tok)) {
      lastLang = 'ta';
    } else if (/[\u0900-\u097F]/.test(tok)) {
      lastLang = 'hi';
    } else if (LANG_TOKEN_MAP.ta.has(tok)) {
      lastLang = 'ta';
    } else if (LANG_TOKEN_MAP.hi.has(tok)) {
      lastLang = 'hi';
    } else if (LANG_TOKEN_MAP.en.has(tok)) {
      lastLang = 'en';
    }
  }

  if (lastLang) return lastLang;
  // When entering digits, don't force English if only digit words like "one two" appeared
  if (options.digitPhase) return null;
  return 'en';
}

// ═══════════════════════════════════════════
// 4. APP STATE & PERSISTENCE
// ═══════════════════════════════════════════
const STORAGE_KEY = 'bijli_bol_consumer';

const STATE = {
  lang: 'ta',
  phase: 'greeting',       // greeting | ask_number | confirm_number | ask_which_group | fix_group | bill_shown | awaiting_upi | payment_failed | confirm_intent | done
  consumer: null,
  pendingDigits: null,
  fixGroupIndex: null,     // 0 (first 4), 1 (middle 3), 2 (last 3)
  pendingFuzzyIntent: null,
  failCount: 0,
  yesNoMode: false,
  lastBotMsg: '',
  silenceTimer: null,
  recognizing: false,
  timedOut: false,
  paidConsumers: {},       // { [consumer_number]: { ref, time } }
};

function saveConsumerNumber(num) {
  try { localStorage.setItem(STORAGE_KEY, num); } catch (_) { /* ignore */ }
}

function loadSavedConsumerNumber() {
  try { return localStorage.getItem(STORAGE_KEY); } catch (_) { return null; }
}

function clearSavedConsumerNumber() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
}

// ═══════════════════════════════════════════
// 5. TTS — Web Speech API at 0.85 speed
// ═══════════════════════════════════════════
let ttsVoices = [];

function loadVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  ttsVoices = window.speechSynthesis.getVoices();
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function speak(text, lang) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.85;
  utter.pitch = 1.0;
  utter.volume = 1.0;

  const langCode = { ta: 'ta-IN', hi: 'hi-IN', en: 'en-IN' }[lang] || 'en-IN';
  const preferred = ttsVoices.find(v => v.lang === langCode)
    || ttsVoices.find(v => v.lang.startsWith(langCode.slice(0, 2)))
    || ttsVoices.find(v => v.lang.startsWith('en'));

  if (preferred) utter.voice = preferred;
  utter.lang = langCode;
  window.speechSynthesis.speak(utter);
  return utter;
}

// ═══════════════════════════════════════════
// 6. UI HELPERS
// ═══════════════════════════════════════════
const $ = id => document.getElementById(id);

function setHeard(text) {
  $('heard-text').textContent = text ? `"${text}"` : '';
}

function setBot(text, lang) {
  $('bot-text').textContent = text;
  STATE.lastBotMsg = text;
  speak(text, lang || STATE.lang);
}

function showError(show, msg = '') {
  const p = $('error-panel');
  if (show) {
    p.querySelector('.error-msg').textContent = msg;
    p.classList.add('visible');
  } else {
    p.classList.remove('visible');
  }
}

function showDigitConfirm(digits, highlightGroup = null, showGroupPicker = false) {
  const panel = $('digit-confirm');
  const display = $('digit-display');
  const groups = splitDigitGroups(digits);

  display.innerHTML = '';
  groups.forEach((grp, idx) => {
    const chip = document.createElement('span');
    chip.className = 'digit-group-chip' + (highlightGroup === idx ? ' editing' : '');
    chip.textContent = grp;
    display.appendChild(chip);
  });

  // Update group buttons with actual digit groups
  const labels = t(STATE.lang, 'group_labels');
  groups.forEach((grp, idx) => {
    const btn = $(`group-btn-${idx}`);
    if (btn) btn.textContent = `${labels[idx]} (${grp})`;
  });

  $('confirm-yesno-row').style.display = showGroupPicker ? 'none' : 'flex';
  $('group-fix-row').classList.toggle('visible', showGroupPicker);
  panel.classList.add('visible');
}

function hideDigitConfirm() {
  $('digit-confirm').classList.remove('visible');
  $('group-fix-row').classList.remove('visible');
}

function showUPIBox(visible) {
  const box = $('upi-box');
  box.classList.toggle('visible', visible);
  if (visible) {
    const lang = STATE.lang;
    $('upi-btn').disabled = false;
    $('upi-btn').textContent =
      lang === 'ta' ? '📱 UPI ஒப்புதல் (டெமோ)' :
      lang === 'hi' ? '📱 UPI स्वीकृति दें (डेमो)' :
                      '📱 Approve UPI Payment (Demo)';
    $('upi-security-note').textContent =
      lang === 'ta' ? '🔒 PIN உங்கள் தொலைபேசியில் மட்டுமே உள்ளிடவும். PIN/OTP சொல்லாதீர்கள்.' :
      lang === 'hi' ? '🔒 PIN सिर्फ़ अपने फ़ोन पर डालें। PIN/OTP कभी न बोलें।' :
                      '🔒 Enter UPI PIN only on your own phone. Never speak your PIN or OTP.';
  }
}

function showReceipt(consumer, showUPI = false) {
  const card = $('receipt-card');
  const lang = STATE.lang;

  const names = { ta: consumer.name_ta, hi: consumer.name_hi, en: consumer.name };
  $('r-name').textContent = names[lang] || consumer.name;
  $('r-number').textContent = consumer.consumer_number;
  $('r-amount').textContent = `₹${consumer.amount}`;
  $('r-due').textContent = formatDate(consumer.due_date, lang);
  $('r-units-cur').textContent = `${consumer.units_this_month} units`;
  $('r-units-prev').textContent = `${consumer.units_last_month} units`;

  card.classList.add('visible');

  // Check if already paid in this demo session
  const paidInfo = STATE.paidConsumers[consumer.consumer_number];
  if (paidInfo) {
    showPaidStamp(consumer.amount, lang, paidInfo.ref);
    showUPIBox(false);
  } else {
    $('paid-stamp').classList.remove('visible');
    showUPIBox(showUPI);
  }
}

function showPaidStamp(amount, lang, refId) {
  $('paid-stamp').classList.add('visible');
  $('paid-stamp').querySelector('.paid-text').textContent =
    lang === 'ta' ? `✅ ₹${amount} கட்டணம் செலுத்தப்பட்டது (DEMO)` :
    lang === 'hi' ? `✅ ₹${amount} भुगतान सफल (DEMO)` :
                    `✅ ₹${amount} Paid Successfully (DEMO)`;
  $('paid-meta').textContent = `Demo Ref: ${refId}`;
  showUPIBox(false);
}

function setMicListening(active) {
  const btn = $('mic-btn');
  const label = $('mic-label');
  const lang = STATE.lang;
  btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  if (active) {
    btn.classList.add('listening');
    label.textContent = lang === 'ta' ? '🔴 கேட்கிறது...' :
                        lang === 'hi' ? '🔴 सुन रहा हूँ...' : '🔴 Listening...';
  } else {
    btn.classList.remove('listening');
    label.textContent = lang === 'ta' ? '🎙️ மைக்கை அழுத்து பேசுங்கள்' :
                        lang === 'hi' ? '🎙️ माइक दबाएँ और बोलें' : '🎙️ Press mic and speak';
  }
}

function getYesNoQuestion() {
  const lang = STATE.lang;
  if (STATE.phase === 'confirm_number' && STATE.pendingDigits) {
    return t(lang, 'confirm_number', { num: formatDigitGroups(STATE.pendingDigits) });
  }
  if ((STATE.phase === 'bill_shown' || STATE.phase === 'awaiting_upi') && STATE.consumer) {
    return t(lang, 'yesno_q_pay', { amount: STATE.consumer.amount });
  }
  if (STATE.phase === 'payment_failed') {
    return t(lang, 'yesno_q_retry');
  }
  if (STATE.phase === 'ask_number') {
    return t(lang, 'yesno_q_demo_num');
  }
  return t(lang, 'yesno_q_bill');
}

function setYesNoMode(on) {
  STATE.yesNoMode = on;
  document.body.classList.toggle('yesno-mode', on);
}

function setLang(lang) {
  STATE.lang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => {
    const active = b.dataset.lang === lang;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  setMicListening(STATE.recognizing);

  if (STATE.consumer && $('receipt-card').classList.contains('visible')) {
    showReceipt(STATE.consumer, STATE.phase === 'awaiting_upi');
  }

  if (recognition) {
    const wasRunning = STATE.recognizing;
    if (wasRunning) recognition.stop();
    recognition.lang = { ta: 'ta-IN', hi: 'hi-IN', en: 'en-IN' }[lang];
    if (wasRunning) setTimeout(() => { try { recognition.start(); } catch (_) {} }, 400);
  }
}

// ═══════════════════════════════════════════
// 7. SILENCE TIMER (6 seconds)
// ═══════════════════════════════════════════
function startSilenceTimer() {
  clearSilenceTimer();
  STATE.timedOut = false;
  STATE.silenceTimer = setTimeout(() => {
    if (STATE.recognizing) {
      STATE.timedOut = true;
      try { recognition.abort(); } catch (_) {}
      STATE.recognizing = false;
      setMicListening(false);
      handleFailure();
    }
  }, 6000);
}

function clearSilenceTimer() {
  if (STATE.silenceTimer) {
    clearTimeout(STATE.silenceTimer);
    STATE.silenceTimer = null;
  }
}

// ═══════════════════════════════════════════
// 8. FAILURE HANDLING (1 -> repeat, 2 -> quiet + retry, 3 -> yes/no)
// ═══════════════════════════════════════════
function handleFailure() {
  STATE.failCount++;
  const lang = STATE.lang;

  if (STATE.failCount >= 3) {
    setYesNoMode(true);
    showError(false);
    setBot(t(lang, 'yesno_mode', { q: getYesNoQuestion() }), lang);
    return;
  }

  if (STATE.failCount >= 2) {
    showError(true, t(lang, 'quiet_place'));
    setBot(t(lang, 'quiet_place'), lang);
    return;
  }

  showError(false);
  setBot(t(lang, 'ask_again'), lang);
}

// ═══════════════════════════════════════════
// 9. MAIN STATE MACHINE
// ═══════════════════════════════════════════
let consumers = [];
let recognition = null;

async function loadConsumers() {
  try {
    const r = await fetch('/data/consumers.json');
    consumers = await r.json();
    const savedNum = loadSavedConsumerNumber();
    if (savedNum) {
      const match = consumers.find(c => c.consumer_number === savedNum);
      if (match) STATE.consumer = match;
    }
  } catch (e) {
    console.error('Failed to load consumers.json', e);
    consumers = [];
  }
}

function findConsumer(digits) {
  if (!digits || digits.length < 10) return null;
  const num = digits.join('');
  return consumers.find(c => c.consumer_number === num) || null;
}

function formatDate(dateStr, lang) {
  try {
    const d = new Date(dateStr);
    const opts = { day: 'numeric', month: 'long', year: 'numeric' };
    const locale = { ta: 'ta-IN', hi: 'hi-IN', en: 'en-IN' }[lang];
    return d.toLocaleDateString(locale, opts);
  } catch { return dateStr; }
}

function executeIntent(intent, text, lang) {
  // Global commands work at any time
  if (intent === 'stop') {
    STATE.phase = 'greeting';
    STATE.pendingFuzzyIntent = null;
    if (recognition && STATE.recognizing) {
      try { recognition.stop(); } catch (_) {}
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setBot(t(lang, 'stopped'), lang);
    return;
  }

  if (intent === 'repeat') {
    setBot(t(lang, 'repeat', { msg: STATE.lastBotMsg }), lang);
    return;
  }

  if (intent === 'why_high') {
    processWhyHigh();
    return;
  }

  if (intent === 'remind') {
    processRemind();
    return;
  }

  if (intent === 'change_number') {
    resetSavedConsumer();
    return;
  }

  // Yes/No-only mode shortcuts
  if (STATE.yesNoMode) {
    if (intent === 'yes') { setYesNoMode(false); processYes(); return; }
    if (intent === 'no')  { setYesNoMode(false); processNo();  return; }
    setBot(t(lang, 'yesno_mode', { q: getYesNoQuestion() }), lang);
    return;
  }

  // Allow speaking a fresh 10-digit number anytime outside group-fix
  if (STATE.phase !== 'ask_number' && STATE.phase !== 'fix_group' && STATE.phase !== 'confirm_number') {
    const directDigits = parseDigits(text);
    if (directDigits && directDigits.length === 10) {
      STATE.pendingDigits = directDigits;
      STATE.phase = 'confirm_number';
      showDigitConfirm(directDigits);
      setBot(t(lang, 'confirm_number', { num: formatDigitGroups(directDigits) }), lang);
      return;
    }
  }

  switch (STATE.phase) {
    case 'greeting':
    case 'done':
      if (intent === 'check_bill' || intent === 'pay') {
        if (STATE.consumer) {
          STATE.phase = 'bill_shown';
          showBillInfo(true);
        } else {
          STATE.phase = 'ask_number';
          setBot(t(lang, 'ask_number'), lang);
        }
      } else {
        setBot(t(lang, 'not_understood'), lang);
      }
      break;

    case 'ask_number': {
      const digits = parseDigits(text);
      if (digits && digits.length === 10) {
        STATE.pendingDigits = digits;
        STATE.phase = 'confirm_number';
        showDigitConfirm(digits);
        setBot(t(lang, 'confirm_number', { num: formatDigitGroups(digits) }), lang);
      } else if (digits) {
        setBot(`${digits.join(' ')}... ${t(lang, 'ask_again')}`, lang);
      } else {
        handleFailure();
      }
      break;
    }

    case 'confirm_number':
      if (intent === 'yes') {
        processNumberConfirmed();
      } else if (intent === 'no') {
        enterWhichGroupPrompt();
      } else {
        const digits = parseDigits(text);
        if (digits && digits.length === 10) {
          STATE.pendingDigits = digits;
          showDigitConfirm(digits);
          setBot(t(lang, 'confirm_number', { num: formatDigitGroups(digits) }), lang);
        } else {
          setBot(t(lang, 'confirm_number', { num: formatDigitGroups(STATE.pendingDigits) }), lang);
        }
      }
      break;

    case 'ask_which_group':
      if (intent === 'group_1') {
        startFixGroup(0);
      } else if (intent === 'group_2') {
        startFixGroup(1);
      } else if (intent === 'group_3') {
        startFixGroup(2);
      } else if (intent === 'group_all') {
        STATE.pendingDigits = null;
        hideDigitConfirm();
        STATE.phase = 'ask_number';
        setBot(t(lang, 'ask_number'), lang);
      } else {
        // Check if user directly spoke 4 digits (group 0) or 10 digits
        const full = parseDigits(text);
        if (full && full.length === 10) {
          STATE.pendingDigits = full;
          STATE.phase = 'confirm_number';
          showDigitConfirm(full);
          setBot(t(lang, 'confirm_number', { num: formatDigitGroups(full) }), lang);
        } else {
          enterWhichGroupPrompt();
        }
      }
      break;

    case 'fix_group': {
      const idx = STATE.fixGroupIndex;
      const expectedLen = idx === 0 ? 4 : 3;
      const repaired = parseGroupDigits(text, expectedLen);
      if (repaired) {
        const starts = [0, 4, 7];
        const start = starts[idx];
        for (let i = 0; i < expectedLen; i++) {
          STATE.pendingDigits[start + i] = repaired[i];
        }
        STATE.fixGroupIndex = null;
        STATE.phase = 'confirm_number';
        showDigitConfirm(STATE.pendingDigits);
        setBot(t(lang, 'confirm_number', { num: formatDigitGroups(STATE.pendingDigits) }), lang);
      } else {
        const label = t(lang, 'group_labels')[idx];
        setBot(t(lang, 'fix_group', { label, count: expectedLen }), lang);
      }
      break;
    }

    case 'bill_shown':
      if (intent === 'yes' || intent === 'pay') {
        startUPIApproval();
      } else if (intent === 'no') {
        setBot(t(lang, 'stopped'), lang);
        STATE.phase = 'greeting';
      } else if (intent === 'check_bill') {
        showBillInfo(false);
      } else {
        setBot(t(lang, 'not_understood'), lang);
      }
      break;

    case 'awaiting_upi':
      if (intent === 'yes' || intent === 'pay') {
        processPayConfirmed();
      } else if (intent === 'no') {
        STATE.phase = 'bill_shown';
        showUPIBox(false);
        showBillInfo(false);
      } else {
        setBot(t(lang, 'upi_ready'), lang);
      }
      break;

    case 'payment_failed':
      if (intent === 'yes' || intent === 'pay') {
        showError(false);
        startUPIApproval();
      } else if (intent === 'no') {
        showError(false);
        STATE.phase = 'bill_shown';
        showBillInfo(false);
      } else {
        setBot(t(lang, 'payment_fail'), lang);
      }
      break;

    case 'confirm_intent':
      if (intent === 'yes' && STATE.pendingFuzzyIntent) {
        const confirmed = STATE.pendingFuzzyIntent;
        STATE.pendingFuzzyIntent = null;
        STATE.phase = STATE.preFuzzyPhase || 'greeting';
        executeIntent(confirmed, text, lang);
      } else if (intent === 'no') {
        STATE.pendingFuzzyIntent = null;
        STATE.phase = STATE.preFuzzyPhase || 'greeting';
        setBot(t(lang, 'ask_again'), lang);
      } else {
        const actionName = t(lang, 'intent_names')[STATE.pendingFuzzyIntent] || STATE.pendingFuzzyIntent;
        setBot(t(lang, 'confirm_intent', { action: actionName }), lang);
      }
      break;

    default:
      setBot(t(lang, 'not_understood'), lang);
  }
}

function handleTranscript(text, confidence) {
  clearSilenceTimer();
  setHeard(text);
  showError(false);

  const digitPhase = STATE.phase === 'ask_number' || STATE.phase === 'fix_group';
  const detectedLang = detectLanguage(text, { digitPhase });
  if (detectedLang && detectedLang !== STATE.lang) {
    setLang(detectedLang);
  }
  const lang = STATE.lang;

  if (confidence < 0.6) {
    handleFailure();
    return;
  }

  STATE.failCount = 0;

  // In number-entry phases, parse digits directly unless user clearly asks to stop/repeat/change
  if (digitPhase) {
    const { intent } = detectIntentDetail(text);
    if (intent === 'stop' || intent === 'repeat' || intent === 'why_high' || intent === 'remind') {
      executeIntent(intent, text, lang);
      return;
    }
    executeIntent('unknown', text, lang);
    return;
  }

  const { intent, uncertain } = detectIntentDetail(text);
  if (uncertain && intent !== 'unknown' && STATE.phase !== 'confirm_intent') {
    STATE.preFuzzyPhase = STATE.phase;
    STATE.pendingFuzzyIntent = intent;
    STATE.phase = 'confirm_intent';
    const actionName = t(lang, 'intent_names')[intent] || intent;
    setBot(t(lang, 'confirm_intent', { action: actionName }), lang);
    return;
  }

  executeIntent(intent, text, lang);
}

function enterWhichGroupPrompt() {
  const lang = STATE.lang;
  STATE.phase = 'ask_which_group';
  const [g0, g1, g2] = splitDigitGroups(STATE.pendingDigits);
  showDigitConfirm(STATE.pendingDigits, null, true);
  setBot(t(lang, 'ask_which_group', { g0, g1, g2 }), lang);
}

function startFixGroup(groupIdx) {
  const lang = STATE.lang;
  STATE.fixGroupIndex = groupIdx;
  STATE.phase = 'fix_group';
  const expectedLen = groupIdx === 0 ? 4 : 3;
  const label = t(lang, 'group_labels')[groupIdx];
  showDigitConfirm(STATE.pendingDigits, groupIdx, false);
  setBot(t(lang, 'fix_group', { label, count: expectedLen }), lang);
}

function resetSavedConsumer() {
  clearSavedConsumerNumber();
  STATE.consumer = null;
  STATE.pendingDigits = null;
  STATE.phase = 'ask_number';
  $('receipt-card').classList.remove('visible');
  hideDigitConfirm();
  showUPIBox(false);
  setBot(t(STATE.lang, 'number_cleared'), STATE.lang);
}

function processNumberConfirmed() {
  const lang = STATE.lang;
  const c = findConsumer(STATE.pendingDigits);
  hideDigitConfirm();

  if (!c) {
    setBot(t(lang, 'not_found'), lang);
    STATE.phase = 'ask_number';
    STATE.pendingDigits = null;
    return;
  }

  STATE.consumer = c;
  saveConsumerNumber(c.consumer_number);
  STATE.phase = 'bill_shown';
  showBillInfo(false, c.consumer_number);
}

function showBillInfo(rememberedNote = false, justSavedNum = null) {
  const lang = STATE.lang;
  const c = STATE.consumer;
  if (!c) return;
  showReceipt(c, false);
  const billMsg = t(lang, 'bill_info', {
    name: { ta: c.name_ta, hi: c.name_hi, en: c.name }[lang] || c.name,
    amount: c.amount,
    due: formatDate(c.due_date, lang),
  });
  if (justSavedNum) {
    setBot(`${t(lang, 'number_saved', { num: justSavedNum })} ${billMsg}`, lang);
  } else if (rememberedNote) {
    setBot(t(lang, 'bill_remembered', { num: c.consumer_number, bill: billMsg }), lang);
  } else {
    setBot(billMsg, lang);
  }
}

function startUPIApproval() {
  const lang = STATE.lang;
  STATE.phase = 'awaiting_upi';
  showReceipt(STATE.consumer, true);
  setBot(t(lang, 'upi_ready'), lang);
}

function processPayConfirmed() {
  const lang = STATE.lang;
  if (!STATE.consumer) return;
  setBot(t(lang, 'payment_info'), lang);
  $('upi-btn').disabled = true;
  $('upi-btn').textContent =
    lang === 'ta' ? '⏳ செயலாக்குகிறது...' :
    lang === 'hi' ? '⏳ प्रोसेस हो रहा है...' :
                    '⏳ Processing...';

  setTimeout(() => {
    STATE.phase = 'done';
    const refId = `DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    STATE.paidConsumers[STATE.consumer.consumer_number] = {
      ref: refId,
      time: new Date().toISOString(),
    };
    setBot(t(lang, 'payment_ok', { amount: STATE.consumer.amount }), lang);
    showPaidStamp(STATE.consumer.amount, lang, refId);
  }, 1200);
}

function simulatePaymentFailure() {
  const lang = STATE.lang;
  STATE.phase = 'payment_failed';
  showUPIBox(false);
  showError(true, t(lang, 'payment_fail'));
  setBot(t(lang, 'payment_fail'), lang);
}

function processWhyHigh() {
  const lang = STATE.lang;
  const c = STATE.consumer;
  if (!c) {
    setBot(t(lang, 'need_bill_first'), lang);
    return;
  }
  const diff = c.units_this_month - c.units_last_month;
  if (diff > 0) {
    setBot(t(lang, 'high_bill', { cur: c.units_this_month, prev: c.units_last_month, diff }), lang);
  } else if (diff < 0) {
    setBot(t(lang, 'lower_bill', { cur: c.units_this_month, prev: c.units_last_month, diff: Math.abs(diff) }), lang);
  } else {
    setBot(t(lang, 'same_bill', { cur: c.units_this_month }), lang);
  }
}

function processRemind() {
  setBot(t(STATE.lang, 'remind_ok'), STATE.lang);
}

function processYes() {
  if (STATE.phase === 'confirm_number') {
    processNumberConfirmed();
  } else if (STATE.phase === 'bill_shown') {
    startUPIApproval();
  } else if (STATE.phase === 'awaiting_upi') {
    processPayConfirmed();
  } else if (STATE.phase === 'payment_failed') {
    showError(false);
    startUPIApproval();
  } else if (STATE.phase === 'ask_number') {
    const demo = consumers[0];
    if (demo) {
      STATE.pendingDigits = demo.consumer_number.split('');
      processNumberConfirmed();
    }
  } else {
    // greeting / done -> start check bill
    executeIntent('check_bill', 'check bill', STATE.lang);
  }
}

function processNo() {
  if (STATE.phase === 'confirm_number') {
    enterWhichGroupPrompt();
  } else if (STATE.phase === 'awaiting_upi' || STATE.phase === 'payment_failed') {
    showError(false);
    showUPIBox(false);
    STATE.phase = 'bill_shown';
    showBillInfo(false);
  } else {
    STATE.phase = 'greeting';
    setBot(t(STATE.lang, 'stopped'), STATE.lang);
  }
}

// ═══════════════════════════════════════════
// 10. SPEECH RECOGNITION SETUP
// ═══════════════════════════════════════════
function setupRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    $('mic-denied').textContent = t(STATE.lang, 'no_support');
    $('mic-denied').classList.add('visible');
    $('mic-btn').disabled = true;
    return false;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;
  recognition.lang = 'ta-IN';

  recognition.onstart = () => {
    STATE.recognizing = true;
    setMicListening(true);
    startSilenceTimer();
  };

  recognition.onend = () => {
    STATE.recognizing = false;
    setMicListening(false);
    clearSilenceTimer();
  };

  recognition.onerror = (e) => {
    STATE.recognizing = false;
    setMicListening(false);
    clearSilenceTimer();
    if (STATE.timedOut) {
      STATE.timedOut = false;
      return; // Already counted by the 6s silence timer
    }
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
      $('mic-denied').textContent = t(STATE.lang, 'mic_denied');
      $('mic-denied').classList.add('visible');
    } else if (e.error === 'no-speech' || e.error === 'audio-capture') {
      handleFailure();
    }
  };

  recognition.onresult = (e) => {
    clearSilenceTimer();
    let finalText = '';
    let interimText = '';
    let confidence = 1.0;

    for (let i = e.resultIndex; i < e.results.length; i++) {
      const result = e.results[i];
      if (result.isFinal) {
        finalText += result[0].transcript;
        if (typeof result[0].confidence === 'number' && result[0].confidence > 0) {
          confidence = Math.min(confidence, result[0].confidence);
        }
      } else {
        interimText += result[0].transcript;
      }
    }

    if (interimText) setHeard(interimText);
    if (finalText) {
      handleTranscript(finalText.trim(), confidence);
    }
  };

  return true;
}

// ═══════════════════════════════════════════
// 11. TEST PANEL — tap-to-say phrases
// ═══════════════════════════════════════════
function simulatePhrase(text, confidence = 0.95) {
  setHeard(text);
  handleTranscript(text, confidence);
}

function buildTestPanel() {
  const phrases = [
    { label: 'En bill evlo? (Tamil)',       action: () => simulatePhrase('En bill evlo?') },
    { label: 'Bill batao (Hindi)',          action: () => simulatePhrase('bill batao') },
    { label: 'Check my bill (English)',     action: () => simulatePhrase('check my bill') },
    { label: 'Mixed: ek teen onnu...',      action: () => simulatePhrase('one two three four five six seven eight nine zero') },
    { label: 'Consumer: 9876543210',        action: () => simulatePhrase('9876543210') },
    { label: 'Consumer: 5555001234',        action: () => simulatePhrase('5555001234') },
    { label: 'Yes / Haan / Aama',           action: () => simulatePhrase('yes') },
    { label: 'No / Nahi / Illai',           action: () => simulatePhrase('no') },
    { label: 'Pay karo / Seluttu',          action: () => simulatePhrase('pay now') },
    { label: 'Why high? / Yen adhigam?',    action: () => simulatePhrase('why is my bill high') },
    { label: 'Remind me',                   action: () => simulatePhrase('remind me') },
    { label: 'Repeat',                      action: () => simulatePhrase('repeat') },
    { label: 'Stop',                        action: () => simulatePhrase('stop') },
    { label: '⚠️ Low confidence (0.4)',     action: () => simulatePhrase('mumbled noise...', 0.4), danger: true },
    { label: '🔄 Forget saved number',      action: () => resetSavedConsumer() },
  ];

  const container = $('test-buttons');
  container.innerHTML = '';
  phrases.forEach(p => {
    const btn = document.createElement('button');
    btn.className = 'test-phrase-btn' + (p.danger ? ' test-danger' : '');
    btn.textContent = p.label;
    btn.onclick = p.action;
    container.appendChild(btn);
  });
}

// ═══════════════════════════════════════════
// 12. INIT
// ═══════════════════════════════════════════
async function init() {
  await loadConsumers();
  buildTestPanel();
  setupRecognition();

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLang(btn.dataset.lang);
      if (STATE.phase === 'greeting') {
        setBot(t(STATE.lang, 'greeting'), STATE.lang);
      }
    });
  });

  // Mic button
  $('mic-btn').addEventListener('click', () => {
    if (!recognition) return;
    if (STATE.recognizing) {
      recognition.stop();
    } else {
      showError(false);
      try { recognition.start(); } catch (_) {}
    }
  });

  // Digit confirm & group repair buttons
  $('confirm-yes-btn').addEventListener('click', () => simulatePhrase('yes'));
  $('confirm-no-btn').addEventListener('click', () => simulatePhrase('no'));
  $('group-btn-0').addEventListener('click', () => simulatePhrase('first'));
  $('group-btn-1').addEventListener('click', () => simulatePhrase('middle'));
  $('group-btn-2').addEventListener('click', () => simulatePhrase('last'));
  $('group-btn-all').addEventListener('click', () => simulatePhrase('all'));

  // Yes/No mode buttons
  $('yesno-yes-btn').addEventListener('click', () => simulatePhrase('yes'));
  $('yesno-no-btn').addEventListener('click', () => simulatePhrase('no'));

  // UPI buttons
  $('upi-btn').addEventListener('click', processPayConfirmed);
  $('upi-fail-btn').addEventListener('click', simulatePaymentFailure);

  // Switch consumer button on receipt
  $('change-consumer-btn').addEventListener('click', resetSavedConsumer);

  // Retry button
  $('retry-btn').addEventListener('click', () => {
    showError(false);
    if (STATE.phase === 'payment_failed') {
      startUPIApproval();
      return;
    }
    STATE.failCount = 0;
    setYesNoMode(false);
    setBot(t(STATE.lang, 'ask_again'), STATE.lang);
  });

  // Greeting on load
  setLang('ta');
  setTimeout(() => {
    setBot(t(STATE.lang, 'greeting'), STATE.lang);
  }, 500);
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', init);
}

// Export pure functions for Node unit tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DIGIT_WORDS,
    parseDigits,
    parseGroupDigits,
    splitDigitGroups,
    formatDigitGroups,
    detectIntent,
    detectIntentDetail,
    detectLanguage,
    levenshtein,
  };
}

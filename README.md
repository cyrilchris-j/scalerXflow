# Bijli Bol ⚡ — Voice-First Electricity Bill Assistant

> Check and pay your electricity bill entirely by voice — in Tamil, Hindi or English (including mixed speech). No forms. No typing. Just speak.

---

## What It Is

**Bijli Bol** ("Speak Electricity" in Hindi) is a voice-first web app built for elderly citizens, homemakers, and small-shop owners in small towns across India who find English electricity portals, menus, and typing difficult. Users speak naturally—such as *"En bill evlo?"* (Tamil), *"Bill batao"* (Hindi), or *"Check my bill"* (English), or mix all three in one sentence—and the app reads back their bill, compares monthly units, and walks them through a clearly labelled **Demo** UPI approval flow entirely by voice.

Built as an extension of our Round 1 idea for the **Public Infrastructure and Civic Services** hackathon track (Tamil Nadu, 2026).

---

## One-Command Run

```bash
docker compose up --build
```

Then open **http://localhost:8080** in **Google Chrome**.

> No `.env` file, no secret keys, no paid APIs, and no database required. All 3 demo consumers are served from [`data/consumers.json`](./data/consumers.json) via `nginx:alpine`.

---

## Works Best In

- **Google Chrome** (desktop or Android) — recommended for `Web Speech API` (`ta-IN`, `hi-IN`, `en-IN`) speech recognition and synthesis (`0.85x` speed).
- Chrome requires **microphone permission** and an internet connection for cloud speech recognition.
- If the microphone is denied, unavailable, or you are on another browser (Safari/Firefox), scroll down to the **"🧪 Test without mic"** panel to click through every step of the flow.

---

## How to Test

### Option 1: With a Microphone (Chrome)
1. Start the app (`docker compose up --build`) and open `http://localhost:8080`.
2. Click the large microphone button and allow microphone access.
3. Say **"En bill evlo?"** (Tamil), **"Bill batao"** (Hindi), or **"Check my bill"** (English).
4. On your first visit, speak a 10-digit demo consumer number in any language mix (e.g., *"one two three..."* or *"ek teen onnu..."*):
   - `1234567890` — Murugan Pillai (₹847)
   - `9876543210` — Lakshmi Devi (₹420)
   - `5555001234` — Rajan Sharma (₹1,230)
5. The app displays the number in groups (`1234 - 567 - 890`) and reads it back. Confirm with **"Aama" / "Haan" / "Yes"** — or say **"No"** to fix only the misheard group (first, middle, or last).
6. Hear your bill amount and due date, then say **"Yes"** when asked *"Pay now?"*.
7. Tap **"Approve UPI Payment (Demo)"** (the app explicitly reminds you never to speak a PIN or OTP).
8. Try follow-ups at any time: **"Why is my bill high?"**, **"Remind me"**, **"Repeat"**, **"Stop"**, or **"Change number"**.

### Option 2: Without a Microphone ("Test without mic" Panel)
Tap the quick-test buttons at the bottom of the screen in sequence:
1. **En bill evlo? (Tamil)** (or **Bill batao (Hindi)** / **Check my bill (English)**)
2. **Mixed: ek teen onnu...** (or **Consumer: 9876543210** / **Consumer: 5555001234**)
3. **Yes / Haan / Aama** (or **No / Nahi / Illai** to test group-only digit repair)
4. **Pay karo / Seluttu** → tap **Approve UPI Payment (Demo)** (or **Simulate Payment Failure (Demo)** to test failure + retry)
5. **Why high? / Yen adhigam?**, **Remind me**, **Repeat**, **Stop**
6. **⚠️ Low confidence (0.4)** — tap 1× (ask to repeat), 2× (quiet place + Retry button), 3× (Yes/No-only fallback mode)

### Demo Consumers (`data/consumers.json`)

| Consumer Number | Name | Amount | Due Date | Units (This / Last Month) |
|---|---|---|---|---|
| `1234567890` | Murugan Pillai | ₹847 | 2026-12-15 | 312 / 198 |
| `9876543210` | Lakshmi Devi | ₹420 | 2026-12-18 | 145 / 160 |
| `5555001234` | Rajan Sharma | ₹1,230 | 2026-12-10 | 489 / 310 |

---

## Voice Commands Reference

| Action | Tamil | Hindi | English |
|---|---|---|---|
| Check bill | *En bill evlo?* / *மின் கட்டணம்* | *Bill batao* / *Mera bill kitna hai* | *Check my bill* |
| Confirm | *Aama* / *Sari* / *ஆமா* | *Haan* / *Sahi* / *हाँ* | *Yes* / *OK* |
| Reject / fix group | *Illai* / *இல்லை* | *Nahi* / *नहीं* | *No* |
| Fix specific group | *Mudhal / Naduvula / Kadaisi* | *Pehla / Beech / Aakhri* | *First / Middle / Last* |
| Pay | *Seluttu* / *செலுத்து* | *Pay karo* | *Pay now* |
| Explain bill change | *Yen adhigama irukku?* | *Kyun zyada hai?* | *Why is my bill high?* |
| Reminder (demo) | *Ninavootu* / *நினைவு* | *Remind karo* / *Yaad* | *Remind me* |
| Repeat last prompt | *Matra sollu* / *மறு* | *Dobara bolo* / *Phir* | *Repeat* |
| Change consumer | *Number maathu* | *Number badlo* | *Change number* |
| Stop | *Nirutthu* / *நிறுத்து* | *Band karo* / *Ruko* | *Stop* |

---

## Run Unit Tests

The Node test script imports the parsing, intent, and language functions directly from [`public/js/app.js`](./public/js/app.js) using only Node built-ins (no `npm install` needed):

```bash
node test/test.js
```

---

## Known Limits

- **Chrome-only speech recognition:** Firefox and Safari have incomplete or missing `Web Speech API` recognition support; use the **"Test without mic"** panel on those browsers.
- **Requires internet for voice recognition:** Chrome's `Web Speech API` streams microphone audio to Google's speech recognition service.
- **Simulated data & payment:** All 3 consumers, bill amounts, payment approvals, payment failures, and reminders are simulated **Demo** flows. No real electricity board (TNEB/BBPS) or UPI APIs are called, and the app never asks for a PIN or OTP.
- **Keyword-based matching:** Handles common Tamil/Hindi/English phrases, transliterations, and minor accent variations via Levenshtein fuzzy matching, but arbitrary free-form conversation outside bill checking/payment triggers the supported-actions prompt.

---

## Project Structure

```
bijli-bol/
├── Dockerfile               # nginx:alpine serving static app on port 8080
├── docker-compose.yml       # Single-command run on http://localhost:8080
├── nginx/
│   └── default.conf         # Static routing, cache control, gzip
├── data/
│   └── consumers.json       # 3 demo consumers (no database)
├── public/
│   ├── index.html           # Single-screen UI + Test without mic panel
│   ├── css/style.css        # High-contrast, mobile-first, 24px+ captions
│   └── js/app.js            # Voice flow, digit parser, fuzzy matcher, state machine
├── test/
│   └── test.js              # Node unit tests (zero dependencies)
├── DEMO_SCRIPT.md           # 2.5-minute screen-recording script
├── DECK.md                  # 8-slide text-only pitch deck
├── deck.pdf                 # PDF export of DECK.md (< 10 MB)
├── README.md
├── .gitignore
└── LICENSE                  # MIT License
```

---

## License

MIT © 2026 — See [LICENSE](./LICENSE).

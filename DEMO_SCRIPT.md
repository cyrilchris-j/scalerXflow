# DEMO_SCRIPT.md — Bijli Bol Screen Recording Script

**Target duration:** 2.5 minutes (150 seconds)
**Setup:** Screen recorder (QuickTime / OBS / Loom) + Google Chrome (incognito) at `http://localhost:8080`
**Note:** Speak into your microphone in Chrome, or tap the buttons in **"🧪 Test without mic"** if recording without audio input.

---

## Pre-Recording Setup (before hitting Record)

1. Run `docker compose up --build` and confirm `http://localhost:8080` loads cleanly.
2. Open `http://localhost:8080` in a fresh **Chrome Incognito** window and allow microphone access.
3. Keep zoom at **100–110%** so the 24px+ captions and receipt card fill the frame cleanly.
4. Make sure language starts on **தமிழ்** (default) and no previous consumer number is saved (tap **"🔄 Forget saved number"** in the Test panel if needed).

---

## Scene 1 — Opening & Greeting (0:00 – 0:15)

**Show:** Full single-screen UI with **தமிழ்** active, huge caption box, and the large blue microphone button.

**App displays & speaks (at 0.85x speed):**
> *"வணக்கம்! நான் பிஜ்லி போல். உங்கள் மின் கட்டணத்தை குரலில் கட்டலாம். 'என் பில் எவ்வளவு?' என்று சொல்லுங்கள்."*

**Voice-over (brief):**
> "This is Bijli Bol — a voice-first electricity bill assistant in Tamil, Hindi, and English. Zero forms, zero typing."

---

## Scene 2 — Check Bill & 10-Digit Confirmation in Tamil (0:15 – 0:50)

**Action:** Click the mic button and say **"En bill evlo?"** (or tap **"En bill evlo? (Tamil)"**).

**Show:**
- "You said" caption updates immediately to `"En bill evlo?"`.
- App asks for the 10-digit consumer number: *"சரி! உங்கள் 10 இலக்க நுகர்வோர் எண்ணை சொல்லுங்கள்."*

**Action:** Speak mixed digits (or tap **"Mixed: ek teen onnu..."**):
> *"one two three four five six seven eight nine zero"* (or *"ek, teen, onnu, seven..."* when speaking live)

**Show:**
- The large digit-confirmation panel opens showing grouped digits: **`1234` `567` `890`**.
- App reads them back in groups of 3–4 and asks: *"நான் கேட்டது: 1234 - 567 - 890. சரியா?"*

**Action:** Say **"Aama"** (or tap **"Yes / Haan / Aama"**).

**Show:**
- Consumer number `1234567890` is saved/remembered.
- Receipt card slides open for **முருகன் பிள்ளை (Murugan Pillai)** showing **₹847**, due **15 December 2026**, and units (**312** vs **198**).
- App reads the amount and due date aloud and asks: *"இப்போது கட்டவா?"* ("Pay now?").

---

## Scene 3 — Mock UPI Approval & Safety Notice (0:50 – 1:15)

**Action:** Say **"Seluttu"** or **"Yes"** (or tap **"Pay karo / Seluttu"**).

**Show:**
- The **DEMO** UPI approval box appears with the security warning and the orange **"📱 Approve UPI Payment (Demo)"** button.
- App speaks clearly: *"PIN உங்கள் தொலைபேசியில் மட்டுமே உள்ளிடவும் — PIN அல்லது OTP-ஐ எப்போதும் சொல்லாதீர்கள்."* ("Enter PIN only on your own phone — never speak your PIN or OTP.")

**Action:** Click **"📱 Approve UPI Payment (Demo)"**.

**Show:**
- Brief processing state (`⏳ செயலாக்குகிறது...`), then the green **DEMO** paid stamp appears (`✅ ₹847 கட்டணம் செலுத்தப்பட்டது (DEMO)`) with a Demo Ref ID, and the app confirms payment by voice.

**Voice-over:**
> "Notice the security promise — it never asks for a PIN or OTP, and payment is clearly labelled Demo."

---

## Scene 4 — Follow-Up: "Why Is My Bill High?" (1:15 – 1:35)

**Action:** Say **"Yen bill adhigam?"** or **"Why is my bill high?"** (or tap **"Why high? / Yen adhigam?"**).

**Show:**
- Works anytime, even right after payment.
- App compares this month vs last month in simple words:
  > *"இந்த மாதம் 312 யூனிட், கடந்த மாதம் 198 யூனிட் — 114 யூனிட் அதிகம். AC அல்லது மோட்டார் உபயோகம் அதிகரித்திருக்கலாம்."*

---

## Scene 5 — Noise Failure & Progressive Recovery (1:35 – 2:05)

**Action 1:** Tap **"⚠️ Low confidence (0.4)"** once (or stay silent for 6 seconds with mic on).
- **Show:** Failure 1 — App asks politely to repeat: *"மீண்டும் சொல்லுங்கள். நான் சரியாக கேட்கவில்லை."*

**Action 2:** Tap **"⚠️ Low confidence (0.4)"** a second time.
- **Show:** Failure 2 — Red error box appears suggesting a quieter place along with a **"🔄 Try Again"** button.

**Action 3:** Tap **"⚠️ Low confidence (0.4)"** a third time (to show Yes/No fallback), or tap **"🔄 Try Again"** to recover!
- **Show:** On 3rd failure, mic turns purple and **Yes/No-only mode** activates with clear Yes/No buttons. Then tap **"Yes / Haan / Aama"** to recover cleanly back into the flow!

---

## Scene 6 — Language Switch to Hindi & Second Consumer (2:05 – 2:30)

**Action:** Click **"हिन्दी"** in the top language switcher, then tap **"🔄 Forget saved number"** (or say *"number badlo"*), then tap **"Bill batao (Hindi)"** followed by **"Consumer: 9876543210"** and **"Yes / Haan / Aama"**.

*(Alternative live voice shortcut: just switch to **हिन्दी** and speak **"9 8 7 6 5 4 3 2 1 0"** directly!)*

**Show:**
- Instant switch to Hindi captions and `hi-IN` voice.
- **लक्ष्मी देवी (Lakshmi Devi)** bill loads: **₹420**, due **18 December 2026**.
- Tap **"Why high? / Yen adhigam?"** -> app accurately notes **145 units vs 160 last month — 15 units less!**

**Voice-over:**
> "Instant switching between Tamil, Hindi, and English — even mid-session, with mixed-language support. Ready to run in one Docker command."

---

## Closing Frame (2:30)

Keep the screen on the clean **Bijli Bol** receipt + paid badge for 3 seconds before stopping the recording.

# Bijli Bol — Voice-First Electricity Bill Assistant

---

## Slide 1: Title

**Bijli Bol** is a voice-first web application that lets people in India check and pay their electricity bills simply by speaking Tamil, Hindi, or English, including mixed-language sentences. It is designed for citizens who find English utility portals, nested menus, and small on-screen keyboards hard to use. There are no forms to fill out, no passwords to type, and no menus to navigate—just a single large microphone button, huge readable captions, and spoken guidance in the user's own language.

This submission is an extension of our Round 1 idea for the **Public Infrastructure and Civic Services** track in **Tamil Nadu (2026)**.

---

## Slide 2: The Problem

India serves more than 300 million electricity consumers, yet paying a routine monthly bill online still assumes comfort with English text, multi-step menus, and careful numeric typing. State electricity board portals and digital payment apps typically present bill breakdowns in English, ask users to type a 10-digit consumer number without mistakes, and expect them to understand technical terms like billing cycles and unit slabs. For an elderly parent or a small shop owner whose daily language is Tamil or Hindi, a single mistyped digit or confusing screen stops the transaction altogether.

When digital self-service breaks down, households either fall behind on due dates—incurring late fees and risk of disconnection—or lose half a day travelling to a collection counter or paying an intermediary at a service centre. Utility call centres are equally strained with basic balance inquiries and "why is my bill so high?" complaints that could be answered in twenty seconds with simple plain-language comparisons.

---

## Slide 3: Our Users — Who, Where, and How Often

**Who they are:** Our primary users are elderly citizens (aged 60 and above), homemakers (aged 30 to 55), and small shop owners running kirana stores, tea stalls, and tailoring shops who are fluent in spoken Tamil or Hindi but struggle with English interfaces and touchscreen typing.

**Where they are:** We focus first on Tier-2 and Tier-3 towns and rural areas across Tamil Nadu (beginning with Tirunelveli and Madurai districts), alongside Hindi-speaking households and migrant workers in industrial hubs such as Coimbatore. Many use entry-level Android phones (such as Redmi or Realme devices) on patchy 4G connections, often in noisy outdoor courtyards or busy shop fronts.

**How often they use it:** Electricity bills arrive once a month, giving each household a predictable recurring touchpoint. Beyond the monthly payment itself, users check intermediate due dates, ask why a summer bill jumped compared to the previous month, and set payment reminders—making for roughly two to three short voice sessions per household each month.

---

## Slide 4: The Voice Flow

The entire interaction fits on a single high-contrast screen with captions sized at 24px and above, spoken back slowly at 0.85x speed:

1. **Greeting and bill check:** The app greets the user in Tamil (or Hindi or English) and listens for a natural phrase such as *"En bill evlo?"*, *"Bill batao"*, or *"Check my bill"*.
2. **First-time consumer number capture:** On the first visit, the app asks for the 10-digit consumer number and accepts digits spoken across any mix of Tamil, Hindi, and English (for example, *"ek, teen, onnu, seven"*). It reads the number back in groups of three and four digits (`1234 - 567 - 890`), displays those groups large on screen, and asks for confirmation (*"Aama" / "Haan" / "Yes"*). Once confirmed, the consumer number is remembered locally.
3. **Group-level digit correction:** If the user says *"No"*, the app does not throw away all 10 digits; instead, it asks which group was wrong (first, middle, or last) and re-asks only that group.
4. **Bill readout and UPI approval:** The app reads the bill amount and due date aloud and asks whether to pay now. When the user says *"Yes"*, it displays a simulated **Approve UPI Payment (Demo)** button while stating clearly that the UPI PIN must be entered only on the user's own phone—never spoken aloud.
5. **Receipt and anytime follow-ups:** After approval, the app confirms payment by voice and displays a Demo receipt card. At any point, the user can ask *"Why is my bill high?"* to hear a plain comparison of this month's units versus last month's, say *"Remind me"* for a demo reminder, or say *"Repeat"* and *"Stop"*.
6. **Built-in failure recovery:** Six seconds of silence or recognition confidence below 0.6 triggers a polite repeat prompt. Two consecutive failures show a Retry button and suggest moving to a quieter spot, and three failures switch into a simple Yes/No-only mode.

---

## Slide 5: Why Voice Comes First

Voice is not an add-on feature here; it is the primary interface because speaking requires zero literacy in Roman script and zero training in mobile navigation. Nearly everyone who manages a household or runs a small shop already asks questions and confirms prices aloud in their native language every day.

A touchscreen form demands focused eyes, clean dry fingers, and steady attention, which breaks down when a shopkeeper is attending to customers or an elder has poor eyesight. Voice lets the user complete a fixed, predictable utility workflow—one consumer number, one bill readout, one confirmation—in under ninety seconds while glancing at large captions for reassurance. By accepting Tamil, Hindi, and English words inside the same sentence and replying in the most recent language spoken, the interface adapts to how people in India naturally talk rather than forcing them into rigid single-language menus.

---

## Slide 6: What It Depends On (Honest Prototype vs. Production)

Our hackathon prototype runs locally in a single container with zero API keys, no database, and no external backend. To be completely transparent, every external integration is simulated in this build so judges can test the full voice experience safely:

- **Speech recognition and synthesis:** In the prototype, listening (`ta-IN`, `hi-IN`, `en-IN`) and speaking rely on the browser's built-in Web Speech API, which works best in Google Chrome and sends audio to Google's speech servers over an internet connection. In production, we would pair this with a lightweight on-device or edge speech model (such as compressed Whisper or an Indic ASR endpoint) to handle weak rural connectivity and strong regional accents offline.
- **Electricity board billing data (TNEB / BBPS):** In the prototype, three demo consumers (`1234567890`, `9876543210`, and `5555001234`) are loaded from a static `data/consumers.json` file. In production, a secure backend proxy would fetch live dues and previous-month unit history through the Bharat Bill Payment System (BBPS) API or a state DISCOM partner API such as TNEB.
- **UPI payments:** In the prototype, payment is entirely simulated—clicking **Approve UPI Payment (Demo)** plays a short check and displays a clearly labelled **DEMO** receipt with no real money moved and no PIN or OTP collected. In production, the app would launch a standard UPI intent deep link to the user's installed UPI app (BHIM, GPay, PhonePe) via a licensed BBPS Operating Unit and verify completion through an NPCI/PSP webhook.
- **SMS and WhatsApp reminders:** In the prototype, *"Remind me"* triggers a simulated confirmation message. In production, a scheduled worker would dispatch due-date reminders through an Indian SMS gateway (such as MSG91 or Gupshup) or WhatsApp Business notifications.

---

## Slide 7: Launch Plan — 90-Day Pilot

Our goal after the hackathon is a disciplined 90-day pilot reaching **1,000 real households across two districts in Tamil Nadu**, starting small and measuring completion rates at every step.

**Days 1 to 30 (Partners and BBPS sandbox):** We will approach a local TNEB circle (starting with Tirunelveli) alongside a licensed fintech BBPS Operating Unit to gain sandbox API access and replace the mock JSON lookup and simulated UPI button with live test transactions. We will also onboard five Common Service Centre (CSC) operators and two local consumer self-help groups to assist first-time users.

**Days 31 to 60 (District 1 rollout — 500 users):** We will launch with 500 households across Tirunelveli via a simple shareable Chrome link and a 30-second Tamil voice note explaining how to tap the microphone. We will log anonymous recognition failures, digit-group mishearings, and drop-off points to tune our Tamil and mixed-speech keyword lists.

**Days 61 to 90 (District 2 expansion — 1,000 total users):** We will expand to a second district (Madurai, plus Hindi-speaking shopkeepers and workers in Coimbatore), enable real SMS reminders three days before due dates, and target at least 75% first-attempt bill-check completion without human assistance.

**What comes next after 90 days:** With pilot metrics validated, we will add an offline fallback speech model for low-network villages, extend the same voice interface to municipal water bills and LPG refills, and explore an IVRS phone-call bridge for elders who use feature phones without smartphones.

---

## Slide 8: Impact, Main Risk, and Team

**Impact:** Even modest adoption across Tamil Nadu's 2.2 crore electricity connections would prevent thousands of avoidable late-payment penalties every month, cut travel and middleman costs for elderly residents, and ease walk-in congestion at utility counters. More broadly, giving citizens a respectful, zero-typing way to understand their monthly consumption ("why is my bill high?") builds everyday trust in digital public infrastructure.

**Main Risk:** The single largest technical risk in the current architecture is dependence on the browser Web Speech API, which requires an active internet connection and performs unevenly under heavy street noise or unsupported browsers such as Safari and Firefox. We mitigate this immediately with our progressive failure recovery (repeat prompt, quieter-place guidance with retry, and yes/no-only mode) plus an on-screen tap fallback, and long term by integrating an offline-capable Indic ASR model during our post-hackathon pilot. A second operational risk is securing BBPS Operating Unit certification for live payments, which we address by partnering with an already-licensed payment aggregator rather than seeking independent licensing.

**Team:** Built in Tamil Nadu by the Bijli Bol team for the Public Infrastructure and Civic Services track (2026). All source code, Docker configuration, demo data, and tests are open-sourced under the MIT License so utility boards and civic technologists can inspect and extend every component directly.

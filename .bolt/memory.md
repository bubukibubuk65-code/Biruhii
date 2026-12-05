# Project memory

## Product intent & audience

- "Bruh" (ብሩህ) — a confidential, front-end-only prototype for women in Ethiopia to report gender-based violence and find support.
- Disguised-app pattern: decoy "Number Puzzle" screen (fully working 15-puzzle) guards entry; long-press on its title (~1s, gold progress bar) opens a 4-digit PIN pad. PIN **1234** → real app; PIN **4321** → duress "safe mode" (all lists appear empty — no reports, no recordings). Wrong PIN shows brief error and clears.
- Entry flow order: Decoy → PIN → Language screen → Access screen. Access screen: "Continue as guest" is the large default primary button; "Log in" is a mock phone-number + 4-digit PIN form.
- Multilingual support (Amharic, Afaan Oromoo, Tigrinya, English) is core, not cosmetic.
- Report flow is a guided interview, one gentle question per screen: what happened (six tappable types) → when → is she safe now (red, reminder to call 7711 / police 991) → who can safely contact her + best contact method → location (GPS with explicit gold consent panel + "Allow location this once", manual region/city, or Skip — never silent) → consent (Anonymous / Confidential / Share with a service, each one-line explained).
- Completion screen: generated case key (`K7M2-Q4XP` format), QR code encoding that key, "Keep this safe. Services only see what you allow," note it disappears on exit.
- Flow-wide: thin gold progress bar + "Step N of 6", Skip and Pause on every step; Pause shows calm overlay resuming to exact step.
- **My reports screen**: vertical timeline of one mock case — Submitted, Under review, Referred, Support scheduled, Closed — with "Simulate next step" demo button and a "nothing here is real" note; empty state in safe mode. Reached via "My reports" header link.
- **Find help screen**: eight fictional provider cards (police, health, legal aid, shelter, counselling) with name, type badge, distance, hours, what to bring, cost, Call and Directions buttons, and type filter chips. Uses mock GPS or manual area chosen in report flow; note that results are near the chosen area.
- **Record screen**: calm; single tap anywhere → full black screen with only a tiny discreet timer; tap again to stop; then mock encrypt/upload progress ending in "Encrypted and uploaded. Nothing saved on this phone." Never accesses microphone. Recordings list empty in safe mode.
- **Learn screen**: mock AI chatbot (what counts as GBV, rights, where to get help, helping a friend) with canned answers, disclaimer "General information only, not legal or medical advice"; typing urgent words ("hurt", "danger", "now") surfaces a red urgent card with 7711 and 991. Mock voice-input button (fills sample question), read-aloud button (speaks last answer), four expandable educational cards.

## Brand personality & voice

- Supportive, discreet, plain-language; privacy reassurance is part of the voice (shield badge, consent prompts, "nothing stored" notes).
- Safety-critical info stays direct and actionable; red used sparingly for urgency.

## Visual design & UX direction

- Mobile-first; max width 420px centered on desktop (phone-frame feel).
- Colors: warm off-white bg #FAF7F2, deep teal primary #0F5C63, gold accent #D4A24C (long-press bar, report progress bar, GPS consent panel); red reserved for emergency/urgent contexts (safe-now step, chatbot urgent card).
- Rounded cards (16px), large text (min 16px), generous white space, soft fade transitions; one primary button per screen.
- Report steps use large tappable option lists; full-screen pause overlay is calm and non-alarming.
- New patterns: vertical timeline for status; horizontal filter chips for providers; tap-anywhere interaction + full-black screen with corner timer for recording; chat bubbles with expandable educational cards for Learn.

## Decisions, constraints & rationale

- React + Vite + Tailwind; no backend; all state in React memory — explicitly no localStorage/sessionStorage/cookies (discretion is a safety requirement). Leaving the app clears all data.
- Safe mode applies consistently across Report (won't open), My reports (empty), Record (empty list); Find help/Learn remain accessible.
- QR code: small QR package installed (necessary exception to default no-extra-packages rule in `.bolt/prompt`).
- Mock login stores nothing; simple screen router in React state (no router library).
- Structure: `/components`, `/screens`, `/data/mockData.js`, `/i18n/translations.js`.
- Language switcher: አማርኛ, Afaan Oromoo, ትግርኛ, English; Amharic and English fully translated (all report-flow keys plus new screens), other two placeholders.
- Global elements after decoy: Exit button top-right (clears state back to decoy), language switcher, "No traces stored" shield badge, bottom emergency bar "Need urgent help? Call 7711 (police 991)".
- Long-press unlock timer cleaned up on unmount/release (bug previously fixed).
- All providers are explicitly fictional; recording and voice-input/read-aloud are mocks (read-aloud uses speech synthesis of the last answer).
- Lucide icons; `@/` path alias for imports (per `.bolt/prompt` global rules).

## Open questions & assumptions

- Full translations for Afaan Oromoo and Tigrinya pending (placeholders).
- Duress PIN behavior beyond blocking/emptying views not fully specified.
- Emergency numbers (7711, police 991) are user-specified; verify per region/language later.
- Mock login's post-login experience (what "logged in" changes) undefined.
- Case key: purely client-generated random string; whether real services can consume QR/keys is unresolved (prototype only).
- Chatbot keyword trigger list (hurt/danger/now) may need expansion for other languages.
- Whether provider data should ever come from a real source is unresolved (mock-only for now).
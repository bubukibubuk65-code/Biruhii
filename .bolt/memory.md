# Project memory

## Product intent & audience

- "Bruh" (ብሩህ) — a confidential, front-end-only prototype for women in Ethiopia to report gender-based violence and find support.
- Disguised-app pattern: decoy "Number Puzzle" screen guards entry; long-press on its title (~1s, gold progress bar fill) opens a 4-digit PIN pad. PIN **1234** → real app; PIN **4321** → duress "safe mode" (all lists appear empty — no reports, no recordings). Wrong PIN shows brief error and clears.
- Decoy is a fully working sliding 15-puzzle that looks like an ordinary game.
- Entry flow order: Decoy → PIN → Language screen → Access screen. Access screen: "Continue as guest" is the large default primary button; "Log in" is a mock phone-number + 4-digit PIN form.
- Multilingual support (Amharic, Afaan Oromoo, Tigrinya, English) is core, not cosmetic.
- Report flow is implemented as a guided interview, one gentle question per screen:
  1. What happened — six tappable types (physical, threats, sexual violence, emotional abuse, economic control, other); tapping advances.
  2. When — Today / This week / This month / More than a month ago; approximate is fine.
  3. Is she safe now — rendered in red with reminder to call 7711 / police 991.
  4. Who can safely contact her — choices; if allowed, second list for best contact method (call, text, in person, through app).
  5. Location — GPS ("Use my location (GPS)" with explicit gold consent panel + "Allow location this once"; declining offers manual option), "Choose area manually" (region dropdown + city/sub-city fields), or Skip. Never silent.
  6. Consent — Anonymous / Confidential / Share with a service, each with a one-line explanation.
- Completion screen: generated case key (format like `K7M2-Q4XP`), QR code encoding that key, caption "Keep this safe. Services only see what you allow," plus note it disappears on exit.
- Flow-wide: thin gold progress bar + "Step N of 6", Skip and Pause on every step; Pause shows calm overlay with resume button returning to exact step.
- Find help / Record / Learn cards remain placeholders.

## Brand personality & voice

- Supportive, discreet, plain-language; privacy reassurance is part of the voice (shield badge, consent prompts, "nothing stored" notes).
- Safety-critical info stays direct and actionable (emergency numbers; red used sparingly for urgency).

## Visual design & UX direction

- Mobile-first; max width 420px centered on desktop (phone-frame feel).
- Colors: warm off-white bg #FAF7F2, deep teal primary #0F5C63, gold accent #D4A24C (long-press progress bar, report progress bar, GPS consent panel); red reserved for emergency/urgent-safety contexts.
- Rounded cards (16px), large text (min 16px), generous white space, soft fade transitions; one primary button per screen.
- Report steps use large tappable option lists; full-screen pause overlay is calm and non-alarming.

## Decisions, constraints & rationale

- React + Vite + Tailwind; no backend; all state in React memory — explicitly no localStorage/sessionStorage/cookies (discretion is a safety requirement). Report data lives only in flow state; leaving the app clears it.
- Safe mode: Report flow does not open (consistent with duress behavior).
- QR code: installed a small QR package (deemed necessary; an exception to the default no-extra-packages rule in `.bolt/prompt`).
- Mock login stores nothing; simple screen router in React state (no router library).
- Structure: `/components`, `/screens`, `/data/mockData.js`, `/i18n/translations.js`.
- Language switcher: አማርኛ, Afaan Oromoo, ትግርኛ, English; Amharic and English fully translated (including all report-flow keys), other two placeholders.
- Global elements after decoy: Exit button top-right (clears all state back to decoy), language switcher, "No traces stored" shield badge, bottom emergency bar "Need urgent help? Call 7711 (police 991)".
- Long-press unlock timer cleaned up on unmount/release (bug previously fixed).
- Lucide icons; `@/` path alias for imports (per `.bolt/prompt` global rules).

## Open questions & assumptions

- Find help / Record / Learn screens not yet defined.
- Full translations for Afaan Oromoo and Tigrinya pending (placeholders).
- Duress PIN behavior beyond blocking/emptying views not fully specified.
- Emergency numbers (7711, police 991) are user-specified; verify per region/language later.
- Mock login's post-login experience (what "logged in" changes) undefined.
- Case key: purely client-generated random string; whether real services can consume QR/keys is unresolved (prototype only).
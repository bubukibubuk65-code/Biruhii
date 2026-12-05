# Bruh (ብሩህ) — confidential support app prototype

A front-end-only prototype for women in Ethiopia to report gender-based violence
and find support. Disguised as a "Number Puzzle" game.

## Run

```bash
npm install
npm run dev
```

Open the preview URL. The app is also buildable with `npm run build`.

## How to enter the real app

1. On the puzzle screen, press and hold the title "Number Puzzle" for about a
   second (a thin gold bar fills).
2. Enter the PIN:
   - **1234** opens the real app.
   - **4321** opens it in "safe mode" — every list appears empty (a duress
     behavior demo).
   - Any other PIN shows a brief error and clears.
3. Pick a language, then "Continue as guest" (or the mock login).

## Privacy model

- No backend, no accounts. All state lives in React memory only.
- No `localStorage`, `sessionStorage`, cookies, or IndexedDB are used anywhere.
- Exiting (Exit button, top-right) clears every piece of in-memory state.
- The recording screen never touches the microphone; GPS is only read after an
  explicit consent tap each time.
- All providers, case keys, and data are fictional. The footer note
  "Prototype. All data is fictional." appears on every screen after the decoy.

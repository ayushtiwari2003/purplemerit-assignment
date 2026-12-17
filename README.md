# Creators.app — PurpleMerit Assignment

Login + booking flows built from the PurpleMerit Figma assignment
(creator registration/login and the bookings dashboard). React + Vite,
fully client-side demo — no backend, all data is local demo data.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run build      # outputs static site to dist/
npm run preview    # preview the production build
```

## Deploy (Vercel / Render)

- **Vercel:** import the GitHub repo → framework preset "Vite" →
  build command `npm run build`, output directory `dist`. Deploy.
- **Render:** New → Static Site → build command `npm run build`,
  publish directory `dist`.

No environment variables are needed.

## Demo instructions

- Landing (lo-fi dummy: Nav1–Nav4, PLACEHOLDER EYEBROW TEXT) →
  **Get Started / Join as a Creator / Sign In** opens the ~440px auth
  modal "Welcome to Creators.app".
- **Existing account:** `aanya@example.com` → "Enter your password".
  Password `wrong` shows "⚠ Incorrect password. Try again or reset it.";
  any other password logs in. "Forgot password?" → reset → check inbox.
- **New account:** `new.creator@example.com` (or any other valid email) →
  "Create a password" (8+ chars, letter + number + symbol; `weak123`
  shows the exact weak-password error) → complete profile.
  Invalid `aanya.kapoor` shows the exact invalid-email error.
- **Phone:** "Use Mobile Number" → +91 98765 43210 → Send Code → OTP
  boxes prefilled 4 8 2 9 1 6 (correct code); change a digit for
  "⚠ That code didn't match. Try again." Resend timer 00:30.
- **Profile:** Aanya/Kapoor/aanya prefilled, creators.app/aanya helper.
  Upload PNG/JPG under 5MB (crop + zoom modal) or demo photo;
  Continue without photo / oversize file / username-taken (demo link,
  chips aanya.kapoor · aanya_k · itsaanya) show exact errors;
  file named `fail…` shows Upload failed modal. With photo:
  Replace Photo + purple Continue.
- **Here's your website:** creators.app/aanya, Maya Chen preview,
  Color Purple/Charcoal/Orange/Red, Font Geist/Figtree/DM Sans/Urbanist,
  purple "Complete Building the Website" / gray "Skip to Dashboard".
- **Bookings first-time:** black hero, Priya Sharma sample card,
  Nike pill, steps 1–2, "0 of 2 done".
- **Availability:** Mon–Fri 9:00 AM–12:00 PM + 2:00–5:00 PM, Sat/Sun
  Unavailable, + Add hours dropdown (6:00 PM In use greyed), copy-hours
  popover (Tue–Fri checked, Sat/Sun Turns it on, Copy to 4 days),
  unavailable-days calendar (black selected circles, amber warning),
  Saving… + exact saved toast, unsaved-changes modal, How fans book
  you + Barter / collab cards, floating creators.link/aisha pill.
  Pricing tab is minimal only — no pricing inputs in Figma (gap).
- **Bookings dashboard:** exact stats (₹18,400 ↑32%, 24 calls,
  92% response, 1,284 views), NEEDS YOUR RESPONSE 2 (Priya Sharma
  ₹1,500 Thu Oct 8, Rohan Mehta ₹800 Fri Oct 9), Upcoming 3
  (Kabir/Ananya/Meera), black next-call rail with 8 min / 2h 15m /
  Live preview switch, AI agent Zomato/Lenskart card, reminder +
  live cards, Priya side panel, decline modal → refund toast + Undo.
- Shortcuts: `/#/bookings`, `/#/availability`, `/#/calls` open the
  dashboard directly (hash contains bookings/availability/calls).

## Stack

React 18 + Vite 5, plain CSS design tokens (Geist stack, #111 buttons,
#5B2EE5 purple accent). Responsive, labelled controls for keyboard use.
Exact copy/data per ../FIGMA-SPEC-FULL.md.

## Screens covered (verbatim Figma alignment)

All exact texts, stats, fonts (Geist/Figtree/DM Sans/Urbanist), sidebar
(aanya, red badge 3, KD Karina Dang), sample data (Priya/Rohan/Kabir/
Ananya/Meera, Maya Chen preview) and error strings from
../FIGMA-SPEC-FULL.md are implemented. Identity inconsistency in the
Figma (Aanya vs creators.link/aisha vs Karina Dang) is kept verbatim.

## Known gaps

- Pricing tab has no Figma design; minimal voice/video price inputs only.
- No backend/auth/payments/video: demo state; Google/Apple sign-in,
  Join call, AI agent and side sections are simulated. Priya/Rohan
  side-panel message text was not in the exact detail list (plausible
  demo copy). Username-taken state is reached via a demo link because
  filled `aanya` is the success state. Next-call 2h/Live variants use
  a small Preview switch. No mobile frames in Figma; desktop-first,
  responsive-ish. Font files are not bundled (named stacks with
  system fallback).

## Next step: GitHub + deploy (needs Ayush login)

```bash
# in app/ — create empty repo "purplemerit-assignment" on github.com first
git remote add origin https://github.com/ayushtiwari2003/purplemerit-assignment.git
git branch -M main
git push -u origin main
```

Then Vercel: Add New Project → import that repo → Vite preset →
build `npm run build`, output `dist` → Deploy. Submit the GitHub repo
link + Vercel deployed link in the PurpleMerit form before
19 Dec 2026, 2:00 PM IST.

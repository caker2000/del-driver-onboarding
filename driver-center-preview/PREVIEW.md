# Driver Center preview (not live)

This folder is a **preview** of the live DEL Driver Center, hosted on the onboarding GitHub Pages site only:

https://caker2000.github.io/del-driver-onboarding/driver-center-preview/

It is **not** the live site at https://del-express.github.io/del-driver-center/. Do not merge or push these files to `del-express/del-driver-center`.

What changed vs live:

- A yellow PREVIEW banner on every page.
- The Payment page (`payment.html`) adds an email-code pay check and a Weekly Pay History of exactly 3 Saturday–Friday periods (Current / Last / Previous), in EN / ES / 中文.
- Use **View sample history (demo)** to click through the cards with sample amounts. After the Apps Script backend (Code.gs v3) is redeployed, sign in with a registered email to see real bills.

Everything else (pickup, POD, schedule, policies, etc.) is a copy of the live site as of commit 9e10d43 (2026-12-06).

# V3 preview checklist

Preview only. The live pages were not changed. Deploying this preview onto the live site needs Caker's approval.

## Preview URLs

- https://del-express.github.io/del-driver-center/v3/
- https://del-express.github.io/del-driver-center/v3/index.html
- https://del-express.github.io/del-driver-center/v3/pickup.html
- https://del-express.github.io/del-driver-center/v3/schedule.html
- https://del-express.github.io/del-driver-center/v3/payment.html
- https://del-express.github.io/del-driver-center/v3/policies.html
- https://del-express.github.io/del-driver-center/v3/faq.html
- https://del-express.github.io/del-driver-center/v3/exception.html
- https://del-express.github.io/del-driver-center/v3/pod.html
- https://del-express.github.io/del-driver-center/v3/returns.html
- https://del-express.github.io/del-driver-center/v3/finish.html
- https://del-express.github.io/del-driver-center/v3/support.html
- https://del-express.github.io/del-driver-center/v3/onboarding.html
- https://del-express.github.io/del-driver-center/v3/unable-to-finish.html
- https://del-express.github.io/del-driver-center/v3/missing.html

`/preview/` still redirects to the live pages. `signoff.html` still redirects to `pickup.html`. `reprint.html` still redirects to `index.html`.

## Changelog

- Home in the preview features four tiles: Pickup, Delivery & POD, Returns, End of route. Schedule, New driver, Unable to Finish, Missing/Wrong Package, Payment, and Support sit in a compact list, with Policies, FAQ, and Exception report under them.
- Bottom nav is Home, Weekly Schedule, Payment, Support.
- Weekly Schedule is the name on the nav, the home list, the page title, and links that used to say Schedule Your Pickup. Spanish: Horario semanal. Chinese: 每周排班.
- `assets/announcements.js` ships empty. Home and Pickup show an announcement only while its `startsAt`/`expiresAt` window is active. Nothing is shown when the list is empty.
- Policies & Safety groups existing sentences from `assets/content.js`. Each section shows Version and Effective date. Both are "Not set" until `v3/settings.js` has a real value.
- The 8:00 AM pickup rule remains on Pickup and is repeated in Policies. Its effective date is not set.
- FAQ answers are the existing blocks, with a link back to the source page.
- Exception report builds a `wa.me/15558754974` message from the form. Nothing is stored or sent to a server.
- Payment shows an estimate of the current Saturday–Friday work week, the following Friday, and the Monday–Wednesday deposit window, labeled as an estimate. The existing NET 7 text stays underneath.
- The weekly-form deadline field in `v3/settings.js` is empty, so the line is hidden.
- `support.sms` in `assets/config.js` is already `""`. The preview does not show an SMS button.
- Optimize: no sentence on the site tells drivers not to tap Optimize. No wording was changed. The Pickup step and the New driver list already say to tap Optimize before scanning.
  - EN: "Before you scan, tap Optimize in the app to get your best route."
  - ES: "Antes de escanear, toque Optimize en la aplicación para obtener su mejor ruta."
  - ZH: "扫描之前，先在应用里点优化（Optimize），得到最适合您的路线。"
- Cache bust: v3 pages load `../assets/styles.css?v=8`, `../assets/content.js?v=8`, and `app.js?v=1`.

## Conflicts (not changed)

These are different sentences already on the live site. The preview shows them as they are.

1. Lost-package fine vs return fine. Pickup, all three languages, says a lost package after you leave can cost up to $65. Returns says the $65 fine applies after 24 hours, and mentions a 48-hour appeal. Onboarding repeats the 24-hour $65 line and does not mention the appeal.
   - EN Pickup: "each lost package can cost you a fine of up to $65."
   - EN Returns: "After that, the fine is **$65** per package. If you hand it in within 48 hours, you may appeal."
   - EN New driver: "After 24 hours the fine is $65 per package."
   - ES Pickup: "cada paquete perdido puede tener una multa de hasta $65."
   - ES Returns: "Después de eso, la multa es de **$65** por paquete. Si lo entrega dentro de 48 horas, puede apelar."
   - ZH Pickup: "每个丢失包裹最高罚款 $65。"
   - ZH Returns: "超过这个时间，每件罚款 **$65**。如果在 48 小时内交回，可以申诉。"
2. When an unfinished route comes back. Unable to Finish says bring the packages back the next day. Returns says every undelivered package must be back within 24 hours of scan-out.
   - EN: "The next day, bring those packages back to the warehouse." vs "Within 24 hours after you leave the warehouse (scan-out), every undelivered and unfinished package must be returned."
   - ES: "Al día siguiente, lleve esos paquetes de vuelta al almacén." vs "Dentro de las 24 horas después de salir del almacén (escaneo de salida), todo paquete no entregado o sin terminar debe volver."
   - ZH: "第二天，把这些包裹带回仓库。" vs "离开仓库（扫出库）后的 24 小时内，所有未送达和未完成的包裹都必须退回。"
3. How weekend routes are described. Weekly Schedule says weekend drivers get first choice of the best routes, and steadier attendance raises priority. Pickup says weekend drivers get first choice of routes, and does not mention the priority sentence.
   - EN Schedule: "Drivers who work weekends get first choice of the best routes. The more reliable your attendance, the higher your priority."
   - EN Pickup: "Weekend drivers get first choice of routes."
   - ES Schedule: "Los conductores que trabajan los fines de semana tienen prioridad para elegir las mejores rutas. Cuanto más constante sea su asistencia, mayor será su prioridad."
   - ES Pickup: "Los conductores de fin de semana eligen ruta primero."
   - ZH Schedule: "周末出勤的司机优先选最好的路线，出勤越稳定，优先级越高。"
   - ZH Pickup: "周末出勤的司机优先选路线。"

8:00 AM, 7:00 PM, and "tap Optimize" are the same rule in the long and short sentences. They are not listed as conflicts.

## Needs Caker

- This week's Google Form URL and next week's URL (`assets/schedule-links.js`). Both buttons stay grey until a `https` link is set.
- The weekly form submission deadline (`v3/settings.js` `scheduleDeadline`). The line is hidden while empty.
- A version and an effective date for each Policies section: warehouse, attendance, delivery, returns, penalties, payment. The page says "Not set". The 8:00 AM pickup rule is included, and its effective date is also not set.
- The SMS number. `assets/config.js` `support.sms` is empty, so no SMS button is shown.
- Whether the pay week closes at a specific time of day. The site only says Saturday–Friday, payment initiated the following Friday, deposit usually Monday–Wednesday. The preview estimates from that and does not pick a single deposit day.
- Announcement text, if any (`assets/announcements.js` is empty).
- What a driver ID looks like. The exception form has the field, and the site never defines the format.

## Questions the FAQ does not answer

- What time the weekly form must be submitted.
- The warehouse street address.
- An SMS number.
- Which day inside Monday–Wednesday a deposit arrives for a particular driver.

## Onboarding gaps (suggestions only)

The New driver page already has the 8:00 AM rule, the morning and evening hours, the assignment sheet, Optimize then scan, columns of 10, signing missing packages before loading, three POD photos, the 24-hour return and $65, and bank info. It does not walk through these existing steps:

- Count, sign, and get the exit code before leaving, including the up-to-$65 loss rule that is on Pickup.
- Tap Accept Route only after arriving at the warehouse.
- What to do at 10:00 PM if the route is not finished.
- The 48-hour appeal on a return fine.
- PUDO stores only: scan the store QR code (regular business addresses follow SpeedX POD Standards Guide p. 19).
- Which POD photos are not accepted.
- The warehouse safety list.
- Filling in the weekly schedule form.

## Tool results

- `node tools/check_language_keys.js` — ok, en/es/zh have the same 529 keys.
- `node tools/check_links.js` — ok, internal files exist. External: site 200, payment form 200, wa.me/15558754974 302, YouTube embed host 200.
- `node tools/check_mobile.js http://127.0.0.1:8765` — ok, iOS Safari and Android Chrome user agents at 360, 390, and 430. No horizontal overflow and no overlap with the bottom nav on the v3 pages.

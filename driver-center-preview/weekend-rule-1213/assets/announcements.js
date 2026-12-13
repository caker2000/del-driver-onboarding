/* Warehouse announcements for the /v3/ preview home and pickup pages.
   Live pages do not load this file.

   Leave DEL_ANNOUNCEMENTS as an empty array when there is nothing to say.
   The preview shows nothing in that case.

   Each entry:
     {
       type: "notice" | "hours" | "truck-delay" | "pickup-cancelled",
       title: { en: "", es: "", zh: "" },
       body:  { en: "", es: "", zh: "" },
       startsAt:  "2026-12-07T06:00:00-05:00",
       expiresAt: "2026-12-07T20:00:00-05:00"
     }

   type
     notice            Home only
     hours             Home and Pickup
     truck-delay       Home and Pickup
     pickup-cancelled  Home and Pickup

   startsAt / expiresAt
     ISO 8601 timestamps with an America/New_York offset
     (-05:00 from early November through early March, -04:00 otherwise).
     The entry is shown only when the current time is at or after startsAt
     and before expiresAt.

   Example (keep this commented until Caker writes a real announcement):
     // {
     //   type: "truck-delay",
     //   title: { en: "Truck delay", es: "Retraso del camión", zh: "货车晚点" },
     //   body:  { en: "The linehaul is late. Wait for WhatsApp Support.", es: "La línea llega tarde. Espere al Soporte de WhatsApp.", zh: "干线晚点。请等 WhatsApp 客服通知。" },
     //   startsAt: "2026-12-07T06:00:00-05:00",
     //   expiresAt: "2026-12-07T12:00:00-05:00"
     // }
*/
window.DEL_ANNOUNCEMENTS = [];

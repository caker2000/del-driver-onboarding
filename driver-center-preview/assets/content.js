/* DEL × SpeedX FAY Driver Center — every word on the site.
   Edit the text between quotes. Keep the en, es, and zh blocks in the same order.
   Do not rename ids (pickup-arrive, and so on). Those ids match assets/config.js.
   Wrap words in **double asterisks** to make them bold.
   中文：只改引号里的文字。不要改 id。en、es、zh 的顺序要一致。用 **两个星号** 加粗。
*/
window.DEL_CONTENT = {
  en: {
    brandName: "DEL × SpeedX",
    center: "FAY Driver Center",
    tagline: "Driver Instructions & Support",
    footer: "Desert Express Logistics Inc. | FAY Operations",
    langLabel: "Language",
    back: "Home",
    backBtn: "Back",
    nextBtn: "Next",
    stepLabel: "Step {i} / {n}",
    pagerLabel: "Page navigation",
    photoSoon: "Photo coming soon",
    playVideo: "Play short video",
    videoBad: "This video cannot be played.",
    mostImportant: "Most important",
    fineLabel: "Fine",
    safetyLabel: "Safety",
    alsoSee: "Also see",
    openForm: "Submit / update your bank info",
    bankStep: "Submit your bank info so you get paid.",
    waFooter: "WhatsApp Driver Support",
    call: "Call",
    whatsapp: "WhatsApp",
    thisWeek: "This week",
    nextWeek: "Next week",
    weekClosed: "Not open yet. Questions? Contact WhatsApp Support",
    navGuide: "Guide",
    navSchedule: "Schedule",
    navSupport: "Support",
    hoursTitle: "Pickup hours",
    quickTitle: "Quick access",
    reminderTitle: "Important reminder",
    reminder: "Finish your route by 10 PM. Return all undelivered packages within 24 hours.",
    stepShort: {
      "pickup-ready": "Get ready",
      "pickup-route": "Your route",
      "pickup-optimize": "Tap Optimize",
      "pickup-scan-own": "Scan your own packages",
      "pickup-crowd": "If the area is crowded",
      "pickup-count": "Count in columns of 10",
      "returns-app": "Mark Undelivered",
      "returns-cross": "Cross out the route number",
      "returns-bring": "Bring it to the Return Area",
      "pod-label": "Photo 1: Label",
      "pod-address": "Photo 2: Address",
      "pod-place": "Photo 3: Placement",
      "missing-report": "Report it right away",
      "missing-damaged": "Damaged package",
      "missing-wrong": "Not your package",
      "unable-mark": "Mark Undelivered",
      "unable-complete": "Finish the route",
      "unable-return": "Bring them back tomorrow",
      "onboarding-welcome": "Welcome"
    },
    textMsg: "Text message",
    paydayHeading: "Payday and schedule",
    newDriver: "New driver? Start here",
    diagramTitle: "Example: 100 packages",
    diagramNote: "Top to bottom, then the next column to the right.",
    diagramAria: "Example of 100 packages in columns of 10. Top to bottom: column 1 is 1, 2, 3, down to 10. Column 2 is 11 through 20. Column 3 is 21 through 30. Columns continue. The last column is 91 through 100.",
    home: {
      prompt: "What do you need help with?",
      support: "Contact Driver Support",
      cards: [
        { href: "onboarding.html", icon: "start", prominent: true, title: "New driver? Start here", sub: "Your first day, in order" },
        { href: "schedule.html", icon: "schedule", title: "Schedule Your Pickup", sub: "Next week's delivery form" },
        { href: "pickup.html", icon: "pickup", title: "Package Pickup", sub: "Pick up, count, and sign" },
        { href: "pod.html", icon: "pod", title: "Delivery & POD", sub: "Three photos at every stop" },
        { href: "finish.html", icon: "signoff", title: "End of route", sub: "Checklist when the deliveries are done" },
        { href: "unable-to-finish.html", icon: "unable", title: "Unable to Finish Route", sub: "What to do before 10 PM" },
        { href: "returns.html", icon: "returns", title: "Package Returns", sub: "Back within 24 hours of scan-out" },
        { href: "missing.html", icon: "missing", title: "Missing / Wrong Package", sub: "Package exceptions" },
        { href: "payment.html", icon: "payment", title: "Pay & Bank Info", sub: "How you get paid" },
        { href: "support.html", icon: "support", title: "Contact Driver Support", sub: "WhatsApp" }
      ]
    },
    pages: {
      schedule: {
        title: "Schedule Your Pickup",
        lede: "Next week's delivery form",
        blocks: [
          {
            type: "ol",
            tone: "info",
            items: [
              "Every week, mid-week, we send next week's delivery schedule form. If you don't receive it, contact WhatsApp Support.",
              "Fill it in based on the days you can actually work.",
              "The system assigns routes and package volume based on your attendance and delivery success rate.",
              "Drivers who work weekends get first choice of the best routes. The more reliable your attendance, the higher your priority.",
              "If you reject a route without a special reason and without telling us in advance, you may lose your delivery privileges."
            ]
          },
          { type: "contact" }
        ]
      },
      pickup: {
        title: "Package Pickup",
        lede: "How to pick up packages",
        blocks: [
          {
            type: "banner",
            tone: "important",
            title: "Pickup stops at 8:00 AM",
            text: "The warehouse stops pickup at 8:00 AM every day. If you have a route in the app and have not picked up by 8:00 AM, we will treat it as you are not delivering today, and your route will be assigned to another driver. If you have a special reason, tell WhatsApp Support before 8:00 AM. Drivers without a route who want to deliver can contact WhatsApp Support or come to the warehouse after 8:00 AM to check for remaining routes (first come, first served)."
          },
          {
            type: "hours",
            items: [
              {
                kind: "morning",
                label: "Morning pickup",
                time: "6:30 – 8:00 AM",
                text: "Opens at 6:30. No pickup by 8:00 means you are not delivering today. For a special reason, tell WhatsApp Support before 8:00."
              },
              {
                kind: "evening",
                label: "Evening pickup",
                time: "Before 7:00 PM",
                text: "After 7:00 PM, pickup moves to the next morning."
              }
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "The TO-DO list is your package list in the app, and the Driver Assignment Sheet is the paper you ask the manager for, where you record missing packages and sign."
          },
          {
            type: "banner",
            tone: "important",
            text: "If the TO-DO list count does not match the real packages, record it. **Before** you pack or load, write the missing packages on the Driver Assignment Sheet and sign. Every package you report will **not** count toward your fines for lost packages."
          },
          {
            type: "step",
            id: "pickup-ready",
            photo: "phone, app, vehicle, and a marker",
            text: "Before you start: charge your phone, open the SpeedX driver app, ready the vehicle, and bring a marker."
          },
          {
            type: "step",
            id: "pickup-route",
            photo: "route on the driver app",
            text: "The system assigns routes and package volume based on your attendance and delivery success rate, and it draws the delivery areas. Weekend drivers get first choice of routes. Today's route cannot be changed. **Only tap \"Accept Route\" after you arrive at the warehouse. Do not tap it before you arrive.**"
          },
          {
            type: "banner",
            tone: "fine",
            title: "Eligibility",
            text: "If you reject a route without a special reason and without telling us in advance, you may lose your delivery privileges."
          },
          {
            type: "links",
            items: [
              { href: "schedule.html", title: "Schedule Your Pickup", sub: "Next week's delivery form" }
            ]
          },
          {
            type: "step",
            id: "pickup-optimize",
            photo: "Optimize in the driver app",
            text: "Before you scan, tap Optimize in the app to get your best route. Then scan and write your route number on each package, for example B-27."
          },
          {
            type: "step",
            id: "pickup-scan-own",
            photo: "scanning only your own packages",
            text: "Only scan packages on your own route. If you scan someone else's package, hand it to the warehouse manager. If your pickup spot is too crowded, ask warehouse staff to move your packages to an open area."
          },
          {
            type: "step",
            id: "pickup-crowd",
            photo: "forklift moving packages to an open area",
            text: "If the scan or pickup area is too crowded, ask the manager to use a forklift or to help move your packages to an open area."
          },
          {
            type: "step",
            id: "pickup-count",
            diagram: true,
            photo: "packages laid out in columns of 10",
            text: "Write a count number on each package as you scan (1, 2, 3…), then lay them on the floor in that order: 10 per column, top to bottom."
          },
          {
            type: "banner",
            tone: "important",
            text: "⚠️ **Important: Before you leave the warehouse, count your packages and sign for them on the spot.** You get the exit code only after you sign, and you need that code before the route starts. Once packages are loaded, scanned out, and your route has started, the warehouse is not responsible for any loss, and each lost package can cost you a fine of up to $65."
          },
          {
            type: "list",
            tone: "safety",
            title: "Safety",
            items: [
              "No children in the warehouse.",
              "No food or drinks during pickup.",
              "Do not drive under the influence of alcohol or drugs during pickup or delivery.",
              "Park before you use the phone or the app. Do not use the phone while you drive."
            ]
          }
        ]
      },
      returns: {
        title: "Package Returns",
        lede: "How to return packages",
        blocks: [
          {
            type: "step",
            id: "returns-app",
            photo: "Undelivered and No Access in the app",
            text: "In the app, mark the package Undelivered and choose the reason No Access."
          },
          {
            type: "step",
            id: "returns-cross",
            photo: "route number crossed out",
            text: "Cross out the route number you wrote on the package."
          },
          {
            type: "step",
            id: "returns-bring",
            photo: "return area",
            text: "Bring it back to the warehouse Return Area. The warehouse scans every return."
          },
          {
            type: "banner",
            tone: "fine",
            text: "Within 24 hours after you leave the warehouse (scan-out), every undelivered and unfinished package must be returned. After that, the fine is **$65** per package. If you hand it in within 48 hours, you may appeal."
          },
          {
            type: "banner",
            tone: "info",
            text: "Follow the steps and return on time, and you will not be fined for a package that has no status update."
          },
          {
            type: "links",
            items: [
              { href: "pod.html", title: "Delivery & POD", sub: "Photo requirements" },
              { href: "unable-to-finish.html", title: "Unable to Finish Route", sub: "What to do before 10 PM" }
            ]
          }
        ]
      },
      pod: {
        title: "Delivery & POD",
        lede: "Three photos at every stop",
        blocks: [
          {
            type: "step",
            id: "pod-label",
            mark: "good",
            badge: "Photo 1",
            heading: "Photo 1: Label",
            photo: "a clear label photo",
            text: "Take a clear photo of the whole label."
          },
          {
            type: "step",
            id: "pod-address",
            mark: "good",
            badge: "Photo 2",
            heading: "Photo 2: Address",
            photo: "a clear house-number photo",
            text: "Take a photo where the house number or address is easy to see."
          },
          {
            type: "step",
            id: "pod-place",
            mark: "good",
            badge: "Photo 3",
            heading: "Photo 3: Placement",
            photo: "where the package was placed",
            text: "Take a photo that shows where you placed the package."
          },
          {
            type: "gallery",
            title: "Not accepted",
            note: "Do not send photos like these.",
            items: [
              { src: "assets/pod/no-blurry.jpg", text: "Blurry" },
              { src: "assets/pod/no-dark.jpg", text: "Too dark" },
              { src: "assets/pod/no-face.jpg", text: "A person or face is in the photo" },
              { src: "assets/pod/no-mailbox.jpg", text: "Left in a mailbox" },
              { src: "assets/pod/no-nonumber.jpg", text: "No house number" },
              { src: "assets/pod/no-public.jpg", text: "Left in a public area" }
            ]
          },
          {
            type: "links",
            items: [
              { href: "returns.html", title: "Package Returns", sub: "When you cannot deliver" }
            ]
          }
        ]
      },
      missing: {
        title: "Missing / Wrong Package",
        lede: "Package exceptions",
        blocks: [
          {
            type: "step",
            id: "missing-report",
            photo: "telling the manager right away",
            text: "Report a DNR, a Suspect Stolen case, or an SLA deadline to the manager right away."
          },
          {
            type: "list",
            tone: "info",
            title: "What the words mean",
            items: [
              "DNR: the customer says they did not receive the package.",
              "Suspect Stolen: SpeedX thinks the package may have been stolen.",
              "SLA: the time limit to answer, usually within 24 hours."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "Tell the manager your name, route number, the address, what happened, and what time it happened. Reply as soon as you can."
          },
          {
            type: "step",
            id: "missing-damaged",
            photo: "a damaged package",
            text: "If a package is damaged, in the warehouse or on the route, tell the manager the same day."
          },
          {
            type: "step",
            id: "missing-wrong",
            photo: "a package that is not yours",
            text: "A package that is not yours goes to the manager. Do not pass it to another driver."
          },
          { type: "contact" },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contact Driver Support", sub: "Phone, WhatsApp, and text" },
              { href: "pickup.html", title: "Package Pickup", sub: "Report a short count before you load" }
            ]
          }
        ]
      },
      "unable-to-finish": {
        title: "Unable to Finish Route",
        lede: "What to do before 10 PM",
        blocks: [
          {
            type: "banner",
            tone: "call",
            title: "Before 10 PM",
            text: "If you cannot finish by 10:00 PM, do these three things."
          },
          {
            type: "step",
            id: "unable-mark",
            photo: "Undelivered and No Access in the app",
            text: "In the app, mark every package you have not delivered as Undelivered (not delivered), reason No Access (no access)."
          },
          {
            type: "step",
            id: "unable-complete",
            photo: "Complete Route in the app",
            text: "Then tap Complete, or Finish Route."
          },
          {
            type: "step",
            id: "unable-return",
            photo: "packages brought back the next day",
            text: "The next day, bring those packages back to the warehouse."
          },
          { type: "contact" }
        ]
      },
      payment: {
        title: "Pay & Bank Info",
        lede: "Check your weekly pay and submit or update your bank details",
        blocks: [
          {
            type: "pay",
            text: "To get paid, every driver must fill out the DEL direct-deposit form.",
            note: "The form is in English and Spanish. This button opens the Spanish form when the page is in Spanish."
          },
          {
            type: "list",
            tone: "info",
            title: "How you get paid: NET 7",
            items: [
              "Pay is sent by direct deposit. Here is when to expect your money.",
              "Step 1. Work week. Sat – Fri. You deliver during this billing week. e.g. Sat 11/28 – Fri 12/4",
              "Step 2. Payment initiated. Following Friday. DEL Finance sends your payment. e.g. Fri 12/11",
              "Step 3. Money in your bank. Mon – Wed next week. Direct deposit lands in your account. e.g. Mon 12/14 – Wed 12/16",
              "Example: work Sat 11/28 – Fri 12/4 → payment sent Fri 12/11 → arrives ~Mon 12/14 – Wed 12/16.",
              "When will I be paid? (NET 7) You are paid for each Saturday–Friday work week. DEL Finance initiates payment the following Friday, and funds usually arrive Monday–Wednesday of the week after, by direct deposit."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "Check the form again before you submit it."
          },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contact Driver Support", sub: "If you cannot reach your manager" }
            ]
          }
        ]
      },
      support: {
        title: "Contact Driver Support",
        lede: "WhatsApp",
        blocks: [
          {
            type: "prose",
            text: "Message Driver Support on WhatsApp."
          },
          { type: "contact" },
          {
            type: "list",
            tone: "info",
            title: "When to call",
            items: [
              "You cannot finish by 10:00 PM: mark the remaining packages No Access, tap Finish Route, and bring them back the next day.",
              "Damaged package, DNR, Suspect Stolen, or an accident: tell the manager right away.",
              "The driver app will not open: tell the manager. Do not guess a delivery."
            ]
          },
          {
            type: "links",
            items: [
              { href: "unable-to-finish.html", title: "Unable to Finish Route", sub: "Before 10 PM" },
              { href: "missing.html", title: "Missing / Wrong Package", sub: "Report exceptions the same day" }
            ]
          }
        ]
      },
      finish: {
        title: "End of route",
        lede: "Checklist when the deliveries are done",
        blocks: [
          {
            type: "checks",
            tone: "info",
            title: "End of day checklist",
            items: [
              "Every stop is marked delivered with a POD photo, or Undelivered with the reason No Access.",
              "Within 24 hours after scan-out, every undelivered package is back, the route number is crossed out, and the warehouse has scanned it.",
              "No package is left in the cargo area, on the seats, or on the floor.",
              "Damage, a DNR, or any other problem is already reported to the manager.",
              "You answered the manager about today’s deliveries.",
              "Your phone is charging, and you know tomorrow’s pickup time."
            ]
          }
        ]
      },
      onboarding: {
        title: "New driver",
        lede: "Rules before your first route",
        blocks: [
          {
            type: "step",
            id: "onboarding-welcome",
            photo: "onboarding desk",
            text: "Welcome to Desert Express Logistics (DEL). You deliver for SpeedX at the Fayetteville (FAY) warehouse, routes FAY001 to FAY017."
          },
          {
            type: "hours",
            items: [
              {
                kind: "morning",
                label: "Morning pickup",
                time: "6:30 – 8:00 AM",
                text: "Opens at 6:30. No pickup by 8:00 means you are not delivering today. For a special reason, tell WhatsApp Support before 8:00."
              },
              {
                kind: "evening",
                label: "Evening pickup",
                time: "Before 7:00 PM",
                text: "After 7:00 PM, pickup moves to the next morning."
              }
            ]
          },
          {
            type: "ol",
            tone: "info",
            title: "Your first day, in order",
            items: [
              "The warehouse stops pickup at 8:00 AM every day. If you have a route in the app and have not picked up by 8:00 AM, we will treat it as you are not delivering today, and your route will be assigned to another driver. If you have a special reason, tell WhatsApp Support before 8:00 AM. Drivers without a route who want to deliver can contact WhatsApp Support or come to the warehouse after 8:00 AM to check for remaining routes (first come, first served).",
              "Ask the warehouse manager for the Driver Assignment Sheet.",
              "Tap Optimize, then scan only your packages and write your route number on each one, for example B-27.",
              "Lay the packages in columns of 10, top to bottom.",
              "If the TO-DO list count does not match, record the missing packages on the Driver Assignment Sheet and sign before you load. Packages you report are not fined.",
              "Deliver with three POD photos: the label, the house number or address, and where you placed the package.",
              "Return every undelivered package within 24 hours after you leave the warehouse. After 24 hours the fine is $65 per package.",
              "Submit your bank info so you get paid."
            ]
          },
          { type: "bank" },
          { type: "contact" },
          {
            type: "links",
            title: "Open a how-to",
            items: [
              { href: "pickup.html", title: "Package Pickup", sub: "Times, scan, count, exit code" },
              { href: "pod.html", title: "Delivery & POD", sub: "Photo requirements" },
              { href: "finish.html", title: "End of route", sub: "Checklist when the deliveries are done" },
              { href: "returns.html", title: "Package Returns", sub: "24 hours and the $65 fine" },
              { href: "missing.html", title: "Missing / Wrong Package", sub: "Tell the manager the same day" },
              { href: "payment.html", title: "Pay & Bank Info", sub: "Direct-deposit form" },
              { href: "support.html", title: "Contact Driver Support", sub: "Phone, WhatsApp, and text" }
            ]
          }
        ]
      }
    }
  },
  es: {
    brandName: "DEL × SpeedX",
    center: "Centro de conductores FAY",
    tagline: "Instrucciones y ayuda",
    footer: "Desert Express Logistics Inc. | FAY Operations",
    langLabel: "Idioma",
    back: "Inicio",
    backBtn: "Atrás",
    nextBtn: "Siguiente",
    stepLabel: "Paso {i} / {n}",
    pagerLabel: "Navegación",
    photoSoon: "Foto próximamente",
    playVideo: "Ver video corto",
    videoBad: "Este video no se puede reproducir.",
    mostImportant: "Lo más importante",
    fineLabel: "Multa",
    safetyLabel: "Seguridad",
    alsoSee: "También vea",
    openForm: "Envíe / actualice sus datos bancarios",
    bankStep: "Envíe sus datos bancarios para que le paguen.",
    waFooter: "WhatsApp Soporte para conductores (Driver Support)",
    thisWeek: "Esta semana",
    nextWeek: "La próxima semana",
    weekClosed: "Aún no está abierto. ¿Preguntas? Contacte al Soporte de WhatsApp",
    navGuide: "Guía",
    navSchedule: "Horario",
    navSupport: "Soporte",
    hoursTitle: "Horario de recolección",
    quickTitle: "Acceso rápido",
    reminderTitle: "Recordatorio importante",
    reminder: "Termine su ruta antes de las 10 p. m. Devuelva todos los paquetes no entregados dentro de las 24 horas.",
    stepShort: {
      "pickup-ready": "Prepárese",
      "pickup-route": "Su ruta",
      "pickup-optimize": "Toque Optimize",
      "pickup-scan-own": "Escanee sus paquetes",
      "pickup-crowd": "Si el área está llena",
      "pickup-count": "Cuente en columnas de 10",
      "returns-app": "Marque Undelivered",
      "returns-cross": "Tache el número de ruta",
      "returns-bring": "Llévelo al área de devolución",
      "pod-label": "Foto 1: Etiqueta",
      "pod-address": "Foto 2: Dirección",
      "pod-place": "Foto 3: Dónde lo dejó",
      "missing-report": "Repórtelo de inmediato",
      "missing-damaged": "Paquete dañado",
      "missing-wrong": "No es su paquete",
      "unable-mark": "Marque Undelivered",
      "unable-complete": "Termine la ruta",
      "unable-return": "Tráigalos mañana",
      "onboarding-welcome": "Bienvenido"
    },
    call: "Llamar",
    whatsapp: "WhatsApp",
    textMsg: "Mensaje de texto",
    paydayHeading: "Día de pago y horario",
    newDriver: "¿Conductor nuevo? Empiece aquí",
    diagramTitle: "Ejemplo: 100 paquetes",
    diagramNote: "De arriba hacia abajo, y luego la columna de la derecha.",
    diagramAria: "Ejemplo de 100 paquetes en columnas de 10. De arriba hacia abajo: la columna 1 es 1, 2, 3 hasta 10. La columna 2 es 11 a 20. La columna 3 es 21 a 30. Las columnas siguen. La última columna es 91 a 100.",
    home: {
      prompt: "¿En qué necesita ayuda?",
      support: "Soporte para conductores (Driver Support)",
      cards: [
        { href: "onboarding.html", icon: "start", prominent: true, title: "¿Conductor nuevo? Empiece aquí", sub: "Su primer día, en orden" },
        { href: "schedule.html", icon: "schedule", title: "Programe su recolección", sub: "Formulario de la próxima semana" },
        { href: "pickup.html", icon: "pickup", title: "Recoger paquetes", sub: "Recoja, cuente y firme" },
        { href: "pod.html", icon: "pod", title: "Entrega y POD", sub: "Tres fotos en cada parada" },
        { href: "finish.html", icon: "signoff", title: "Fin de la ruta", sub: "Lista cuando terminan las entregas" },
        { href: "unable-to-finish.html", icon: "unable", title: "No puede terminar la ruta", sub: "Qué hacer antes de las 10 p. m." },
        { href: "returns.html", icon: "returns", title: "Devolución de paquetes", sub: "Dentro de 24 horas después de salir" },
        { href: "missing.html", icon: "missing", title: "Falta un paquete o es el equivocado", sub: "Excepciones" },
        { href: "payment.html", icon: "payment", title: "Pago e información bancaria", sub: "Cómo le pagan" },
        { href: "support.html", icon: "support", title: "Soporte para conductores (Driver Support)", sub: "WhatsApp" }
      ]
    },
    pages: {
      schedule: {
        title: "Programe su recolección",
        lede: "Formulario de la próxima semana",
        blocks: [
          {
            type: "ol",
            tone: "info",
            items: [
              "Cada semana, a mitad de semana, enviamos el formulario de horario de entregas de la próxima semana. Si no lo recibe, contacte al Soporte de WhatsApp.",
              "Llénelo según los días que realmente puede trabajar.",
              "El sistema asigna las rutas y la cantidad de paquetes según su asistencia y su tasa de entregas exitosas.",
              "Los conductores que trabajan los fines de semana tienen prioridad para elegir las mejores rutas. Cuanto más constante sea su asistencia, mayor será su prioridad.",
              "Si rechaza una ruta sin un motivo especial y sin avisarnos con anticipación, podría perder su derecho a repartir."
            ]
          },
          { type: "contact" }
        ]
      },
      pickup: {
        title: "Recoger paquetes",
        lede: "Cómo recoger los paquetes",
        blocks: [
          {
            type: "banner",
            tone: "important",
            title: "La recolección termina a las 8:00 a. m.",
            text: "El almacén deja de entregar paquetes a las 8:00 a. m. todos los días. Si tiene una ruta en la app y no ha recogido antes de las 8:00 a. m., se considerará que no va a repartir hoy y su ruta se asignará a otro conductor. Si tiene un motivo especial, avise al Soporte de WhatsApp antes de las 8:00 a. m. Los conductores sin ruta que quieran repartir pueden contactar al Soporte de WhatsApp o venir al almacén después de las 8:00 a. m. para ver si quedan rutas disponibles (por orden de llegada)."
          },
          {
            type: "hours",
            items: [
              {
                kind: "morning",
                label: "Recogida en la mañana",
                time: "6:30 – 8:00 a. m.",
                text: "Abre a las 6:30. Si no recoge antes de las 8:00, hoy no reparte. Si tiene un motivo especial, avise al Soporte de WhatsApp antes de las 8:00."
              },
              {
                kind: "evening",
                label: "Recogida en la tarde",
                time: "Antes de las 7:00 p. m.",
                text: "Después de las 7:00 p. m., la recolección pasa a la mañana siguiente."
              }
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "La lista TO-DO es su lista de paquetes en la aplicación, y la Driver Assignment Sheet es la hoja de papel que pide al encargado, donde anota los paquetes que faltan y firma."
          },
          {
            type: "banner",
            tone: "important",
            text: "Si la cantidad de la lista TO-DO no coincide con los paquetes reales, anótelo. **Antes** de empacar o cargar, escriba los paquetes que faltan en la Driver Assignment Sheet (hoja de asignación) y firme. Todos los paquetes que usted reporte **no cuentan** para las multas por paquetes perdidos."
          },
          {
            type: "step",
            id: "pickup-ready",
            photo: "teléfono, aplicación, vehículo y un marcador",
            text: "Antes de empezar: cargue el teléfono, abra la aplicación de conductor de SpeedX, prepare el vehículo y lleve un marcador."
          },
          {
            type: "step",
            id: "pickup-route",
            photo: "la ruta en la aplicación",
            text: "El sistema asigna las rutas y la cantidad de paquetes según su asistencia y su tasa de entregas exitosas, y traza las zonas de entrega. Los conductores de fin de semana eligen ruta primero. La ruta del día no se puede cambiar. **Toque \"Aceptar ruta\" solo cuando llegue al almacén. No lo toque antes de llegar.**"
          },
          {
            type: "banner",
            tone: "fine",
            title: "Elegibilidad",
            text: "Si rechaza una ruta sin un motivo especial y sin avisarnos con anticipación, podría perder su derecho a repartir."
          },
          {
            type: "links",
            items: [
              { href: "schedule.html", title: "Programe su recolección", sub: "Formulario de la próxima semana" }
            ]
          },
          {
            type: "step",
            id: "pickup-optimize",
            photo: "Optimize en la aplicación",
            text: "Antes de escanear, toque Optimize en la aplicación para obtener su mejor ruta. Luego escanee y escriba su número de ruta en cada paquete, por ejemplo B-27."
          },
          {
            type: "step",
            id: "pickup-scan-own",
            photo: "escanear solo sus paquetes",
            text: "Escanee solo los paquetes de su propia ruta. Si escanea un paquete de otra persona, entrégueselo al encargado del almacén. Si su lugar de recogida está muy lleno, pida al personal del almacén que mueva sus paquetes a un área despejada."
          },
          {
            type: "step",
            id: "pickup-crowd",
            photo: "montacargas moviendo la carga a un área libre",
            text: "Si el área de escaneo o de recolección está muy llena, pida al encargado que use el montacargas o que le ayude a mover sus paquetes a un área libre."
          },
          {
            type: "step",
            id: "pickup-count",
            diagram: true,
            photo: "paquetes en columnas de 10",
            text: "Escriba un número de conteo en cada paquete mientras escanea (1, 2, 3…), y luego póngalos en el piso en ese orden: 10 por columna, de arriba hacia abajo."
          },
          {
            type: "banner",
            tone: "important",
            text: "⚠️ **Importante: Antes de salir del almacén, cuente sus paquetes y firme en el momento.** El código de salida se entrega solo después de firmar, y lo necesita antes de que empiece la ruta. Una vez que los paquetes están cargados, escaneados y su ruta ha comenzado, el almacén no se hace responsable de ninguna pérdida, y cada paquete perdido puede tener una multa de hasta $65."
          },
          {
            type: "list",
            tone: "safety",
            title: "Seguridad",
            items: [
              "No se permite la entrada de niños al almacén.",
              "Durante la recolección no se permite comida ni bebidas.",
              "Durante la recolección y la entrega, no maneje bajo los efectos del alcohol o de drogas.",
              "Estacione antes de usar el teléfono o la aplicación. No use el teléfono mientras maneja."
            ]
          }
        ]
      },
      returns: {
        title: "Devolución de paquetes",
        lede: "Cómo devolver paquetes",
        blocks: [
          {
            type: "step",
            id: "returns-app",
            photo: "Undelivered y No Access en la aplicación",
            text: "En la aplicación, marque el paquete como Undelivered (no entregado) y elija la razón No Access (sin acceso)."
          },
          {
            type: "step",
            id: "returns-cross",
            photo: "número de ruta tachado",
            text: "Tache el número de ruta que escribió en el paquete."
          },
          {
            type: "step",
            id: "returns-bring",
            photo: "área de devolución",
            text: "Llévelo al área de devolución del almacén. El almacén escanea cada devolución."
          },
          {
            type: "banner",
            tone: "fine",
            text: "Dentro de las 24 horas después de salir del almacén (escaneo de salida), todo paquete no entregado o sin terminar debe volver. Después de eso, la multa es de **$65** por paquete. Si lo entrega dentro de 48 horas, puede apelar."
          },
          {
            type: "banner",
            tone: "info",
            text: "Siga los pasos y devuelva a tiempo, y no le multarán por un paquete que no tenga actualización de estado."
          },
          {
            type: "links",
            items: [
              { href: "pod.html", title: "Entrega y POD", sub: "Requisitos de las fotos" },
              { href: "unable-to-finish.html", title: "No puede terminar la ruta", sub: "Qué hacer antes de las 10 p. m." }
            ]
          }
        ]
      },
      pod: {
        title: "Entrega y POD",
        lede: "Tres fotos en cada parada",
        blocks: [
          {
            type: "step",
            id: "pod-label",
            mark: "good",
            badge: "Foto 1",
            heading: "Foto 1: Etiqueta",
            photo: "una foto clara de la etiqueta",
            text: "Tome una foto clara de toda la etiqueta."
          },
          {
            type: "step",
            id: "pod-address",
            mark: "good",
            badge: "Foto 2",
            heading: "Foto 2: Dirección",
            photo: "una foto clara del número de la casa",
            text: "Tome una foto donde se vea bien el número de la casa o la dirección."
          },
          {
            type: "step",
            id: "pod-place",
            mark: "good",
            badge: "Foto 3",
            heading: "Foto 3: Dónde quedó",
            photo: "el lugar donde dejó el paquete",
            text: "Tome una foto que muestre dónde dejó el paquete."
          },
          {
            type: "gallery",
            title: "No se acepta",
            note: "No envíe fotos como estas.",
            items: [
              { src: "assets/pod/no-blurry.jpg", text: "Borrosa" },
              { src: "assets/pod/no-dark.jpg", text: "Demasiado oscura" },
              { src: "assets/pod/no-face.jpg", text: "Hay una persona o una cara" },
              { src: "assets/pod/no-mailbox.jpg", text: "Dejado en un buzón" },
              { src: "assets/pod/no-nonumber.jpg", text: "No se ve el número de la casa" },
              { src: "assets/pod/no-public.jpg", text: "Dejado en un lugar público" }
            ]
          },
          {
            type: "links",
            items: [
              { href: "returns.html", title: "Devolución de paquetes", sub: "Cuando no puede entregar" }
            ]
          }
        ]
      },
      missing: {
        title: "Falta un paquete o es el equivocado",
        lede: "Excepciones",
        blocks: [
          {
            type: "step",
            id: "missing-report",
            photo: "avisar al encargado de inmediato",
            text: "Reporte de inmediato al encargado un caso DNR, un caso Suspect Stolen o un plazo SLA."
          },
          {
            type: "list",
            tone: "info",
            title: "Qué significan estas palabras",
            items: [
              "DNR: el cliente dice que no recibió el paquete.",
              "Suspect Stolen: SpeedX sospecha que el paquete fue robado.",
              "SLA: el plazo para responder, casi siempre dentro de 24 horas."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "Diga al encargado su nombre, su número de ruta, la dirección, qué pasó y a qué hora. Responda lo antes posible."
          },
          {
            type: "step",
            id: "missing-damaged",
            photo: "un paquete dañado",
            text: "Si un paquete está dañado, en el almacén o en la ruta, avise al encargado el mismo día."
          },
          {
            type: "step",
            id: "missing-wrong",
            photo: "un paquete que no es suyo",
            text: "Un paquete que no es suyo se entrega al encargado. No se lo pase a otro conductor."
          },
          { type: "contact" },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Soporte para conductores (Driver Support)", sub: "Teléfono, WhatsApp y mensaje" },
              { href: "pickup.html", title: "Recoger paquetes", sub: "Reporte la cantidad que falta antes de cargar" }
            ]
          }
        ]
      },
      "unable-to-finish": {
        title: "No puede terminar la ruta",
        lede: "Qué hacer antes de las 10 p. m.",
        blocks: [
          {
            type: "banner",
            tone: "call",
            title: "Antes de las 10 p. m.",
            text: "Si no puede terminar antes de las 10:00 p. m., haga estas tres cosas."
          },
          {
            type: "step",
            id: "unable-mark",
            photo: "Undelivered y No Access en la aplicación",
            text: "En la aplicación, marque cada paquete que no entregó como Undelivered (no entregado), razón No Access (sin acceso)."
          },
          {
            type: "step",
            id: "unable-complete",
            photo: "Complete Route en la aplicación",
            text: "Luego toque Complete o Finish Route."
          },
          {
            type: "step",
            id: "unable-return",
            photo: "paquetes devueltos al día siguiente",
            text: "Al día siguiente, lleve esos paquetes de vuelta al almacén."
          },
          { type: "contact" }
        ]
      },
      payment: {
        title: "Pago e información bancaria",
        lede: "Consulta tu pago semanal y envía o actualiza tus datos bancarios",
        blocks: [
          {
            type: "pay",
            text: "Para recibir su pago, cada conductor debe llenar el formulario de depósito directo de DEL.",
            note: "El formulario está en inglés y en español. Este botón abre el formulario en español cuando la página está en español."
          },
          {
            type: "list",
            tone: "info",
            title: "Cómo le pagamos: NET 7",
            items: [
              "El pago se envía por depósito directo. Aquí le mostramos cuándo esperar su dinero.",
              "Paso 1. Semana de trabajo. sáb. – vie. Entregas durante esta semana de facturación. ej. sáb. 28/11 – vie. 4/12",
              "Paso 2. Se inicia el pago. El viernes siguiente. Finanzas de DEL envía su pago. ej. vie. 11/12",
              "Paso 3. El dinero llega a su banco. lun. – mié. de la semana siguiente. El depósito directo llega a su cuenta. ej. lun. 14/12 – mié. 16/12",
              "Ejemplo: usted trabaja sáb. 28/11 – vie. 4/12 → el pago se envía el vie. 11/12 → llega aprox. lun. 14/12 – mié. 16/12.",
              "¿Cuándo me pagan? (NET 7) Le pagamos por cada semana de trabajo de sábado a viernes. Finanzas de DEL inicia el pago el viernes siguiente, y el dinero suele llegar de lunes a miércoles de la semana posterior, por depósito directo."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "Revise el formulario otra vez antes de enviarlo."
          },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Soporte para conductores (Driver Support)", sub: "Si no encuentra al encargado" }
            ]
          }
        ]
      },
      support: {
        title: "Soporte para conductores (Driver Support)",
        lede: "WhatsApp",
        blocks: [
          {
            type: "prose",
            text: "Escriba a Soporte para conductores (Driver Support) por WhatsApp."
          },
          { type: "contact" },
          {
            type: "list",
            tone: "info",
            title: "Cuándo llamar",
            items: [
              "No puede terminar antes de las 10:00 p. m.: marque los paquetes que quedan como No Access, toque Finish Route y tráigalos al día siguiente.",
              "Paquete dañado, DNR, Suspect Stolen o un accidente: avise al encargado de inmediato.",
              "La aplicación no abre: avise al encargado. No adivine una entrega."
            ]
          },
          {
            type: "links",
            items: [
              { href: "unable-to-finish.html", title: "No puede terminar la ruta", sub: "Antes de las 10 p. m." },
              { href: "missing.html", title: "Falta un paquete o es el equivocado", sub: "Reporte las excepciones el mismo día" }
            ]
          }
        ]
      },
      finish: {
        title: "Fin de la ruta",
        lede: "Lista cuando terminan las entregas",
        blocks: [
          {
            type: "checks",
            tone: "info",
            title: "Lista al terminar el día",
            items: [
              "Cada parada está marcada como entregada, con foto POD, o como Undelivered (no entregado), razón No Access (sin acceso).",
              "Dentro de las 24 horas después del escaneo de salida, todo paquete no entregado ya volvió, el número de ruta está tachado y el almacén lo escaneó.",
              "No quedó ningún paquete en la caja, en los asientos ni en el piso.",
              "Ya reportó al encargado los daños, un DNR o cualquier otro problema.",
              "Ya respondió al encargado sobre las entregas de hoy.",
              "El teléfono está cargando, y usted sabe la hora de recolección de mañana."
            ]
          }
        ]
      },
      onboarding: {
        title: "Conductor nuevo",
        lede: "Reglas antes de su primera ruta",
        blocks: [
          {
            type: "step",
            id: "onboarding-welcome",
            photo: "escritorio de capacitación",
            text: "Bienvenido a Desert Express Logistics (DEL). Usted entrega para SpeedX en el almacén de Fayetteville (FAY), rutas FAY001 a FAY017."
          },
          {
            type: "hours",
            items: [
              {
                kind: "morning",
                label: "Recogida en la mañana",
                time: "6:30 – 8:00 a. m.",
                text: "Abre a las 6:30. Si no recoge antes de las 8:00, hoy no reparte. Si tiene un motivo especial, avise al Soporte de WhatsApp antes de las 8:00."
              },
              {
                kind: "evening",
                label: "Recogida en la tarde",
                time: "Antes de las 7:00 p. m.",
                text: "Después de las 7:00 p. m., la recolección pasa a la mañana siguiente."
              }
            ]
          },
          {
            type: "ol",
            tone: "info",
            title: "Su primer día, en orden",
            items: [
              "El almacén deja de entregar paquetes a las 8:00 a. m. todos los días. Si tiene una ruta en la app y no ha recogido antes de las 8:00 a. m., se considerará que no va a repartir hoy y su ruta se asignará a otro conductor. Si tiene un motivo especial, avise al Soporte de WhatsApp antes de las 8:00 a. m. Los conductores sin ruta que quieran repartir pueden contactar al Soporte de WhatsApp o venir al almacén después de las 8:00 a. m. para ver si quedan rutas disponibles (por orden de llegada).",
              "Pida al encargado del almacén la Driver Assignment Sheet (hoja de asignación).",
              "Toque Optimize y luego escanee solo sus paquetes. Escriba su número de ruta en cada uno, por ejemplo B-27.",
              "Ponga los paquetes en columnas de 10, de arriba hacia abajo.",
              "Si la cantidad de la lista TO-DO no coincide, anote los paquetes que faltan en la Driver Assignment Sheet y firme antes de cargar. Los paquetes que reporte no llevan multa.",
              "Entregue con tres fotos POD: la etiqueta, el número de la casa o la dirección, y dónde dejó el paquete.",
              "Devuelva todo paquete no entregado dentro de las 24 horas después de salir del almacén. Después de 24 horas, la multa es de $65 por paquete.",
              "Envíe sus datos bancarios para que le paguen."
            ]
          },
          { type: "bank" },
          { type: "contact" },
          {
            type: "links",
            title: "Abrir una guía",
            items: [
              { href: "pickup.html", title: "Recoger paquetes", sub: "Horarios, escaneo, conteo, código de salida" },
              { href: "pod.html", title: "Entrega y POD", sub: "Requisitos de las fotos" },
              { href: "finish.html", title: "Fin de la ruta", sub: "Lista cuando terminan las entregas" },
              { href: "returns.html", title: "Devolución de paquetes", sub: "24 horas y la multa de $65" },
              { href: "missing.html", title: "Falta un paquete o es el equivocado", sub: "Avise al encargado el mismo día" },
              { href: "payment.html", title: "Pago e información bancaria", sub: "Formulario de depósito directo" },
              { href: "support.html", title: "Soporte para conductores (Driver Support)", sub: "Teléfono, WhatsApp y mensaje" }
            ]
          }
        ]
      }
    }
  },
zh: {
    brandName: "DEL × SpeedX",
    center: "FAY 司机中心",
    tagline: "司机说明与帮助",
    footer: "Desert Express Logistics Inc. | FAY Operations",
    langLabel: "语言",
    back: "首页",
    backBtn: "返回",
    nextBtn: "下一步",
    stepLabel: "第 {i} 步 / 共 {n} 步",
    pagerLabel: "翻页",
    photoSoon: "照片即将补上",
    playVideo: "播放短视频",
    videoBad: "这个视频无法播放。",
    mostImportant: "最重要",
    fineLabel: "罚款",
    safetyLabel: "安全",
    alsoSee: "还可以看",
    openForm: "提交或更新银行信息",
    bankStep: "提交银行信息，才能领到工资。",
    waFooter: "WhatsApp 司机支持",
    thisWeek: "本周",
    nextWeek: "下周",
    weekClosed: "还没开放。有问题？请联系 WhatsApp 客服",
    navGuide: "指南",
    navSchedule: "排班",
    navSupport: "客服",
    hoursTitle: "取货时间",
    quickTitle: "快速入口",
    reminderTitle: "重要提醒",
    reminder: "晚上 10 点前做完路线。所有未送达的包裹在 24 小时内退回。",
    stepShort: {
      "pickup-ready": "准备好",
      "pickup-route": "您的路线",
      "pickup-optimize": "先点优化",
      "pickup-scan-own": "只扫自己的包裹",
      "pickup-crowd": "如果太挤",
      "pickup-count": "按每列 10 个清点",
      "returns-app": "标成未送达",
      "returns-cross": "划掉路线编号",
      "returns-bring": "送到退货区",
      "pod-label": "第一张：标签",
      "pod-address": "第二张：地址",
      "pod-place": "第三张：放置位置",
      "missing-report": "马上报告",
      "missing-damaged": "包裹破损",
      "missing-wrong": "不是您的包裹",
      "unable-mark": "标成未送达",
      "unable-complete": "结束路线",
      "unable-return": "第二天带回",
      "onboarding-welcome": "欢迎"
    },
    call: "打电话",
    whatsapp: "WhatsApp",
    textMsg: "发短信",
    paydayHeading: "发薪日和排班",
    newDriver: "新司机？从这里开始",
    diagramTitle: "示例：100 个包裹",
    diagramNote: "从上往下数，然后是右边下一列。",
    diagramAria: "100 个包裹的示例，每列 10 个。从上往下：第 1 列是 1、2、3，直到 10。第 2 列是 11 到 20。第 3 列是 21 到 30。后面的列照这样排。最后一列是 91 到 100。",
    home: {
      prompt: "您需要哪方面的帮助？",
      support: "联系司机支持",
      cards: [
        { href: "onboarding.html", icon: "start", prominent: true, title: "新司机？从这里开始", sub: "第一天按这个顺序做" },
        { href: "schedule.html", icon: "schedule", title: "预约取货", sub: "下周排班表" },
        { href: "pickup.html", icon: "pickup", title: "取货", sub: "取货、清点并签字" },
        { href: "pod.html", icon: "pod", title: "派送和 POD", sub: "每个投递点拍三张照片" },
        { href: "finish.html", icon: "signoff", title: "收工", sub: "派送结束后核对" },
        { href: "unable-to-finish.html", icon: "unable", title: "路线做不完", sub: "晚上 10 点前怎么做" },
        { href: "returns.html", icon: "returns", title: "退货", sub: "出库后 24 小时内退回" },
        { href: "missing.html", icon: "missing", title: "少件或拿错包裹", sub: "异常情况" },
        { href: "payment.html", icon: "payment", title: "工资和银行信息", sub: "怎么发工资" },
        { href: "support.html", icon: "support", title: "联系司机支持", sub: "WhatsApp" }
      ]
    },
    pages: {
      schedule: {
        title: "预约取货",
        lede: "下周排班表",
        blocks: [
          {
            type: "ol",
            tone: "info",
            items: [
              "每周周中，我们会发送下周排班表。如果没有收到，请联系 WhatsApp 客服。",
              "请按自己的实际情况填写能出勤的日子。",
              "路线和货量由系统根据您的出勤和妥投率安排。",
              "周末出勤的司机优先选最好的路线，出勤越稳定，优先级越高。",
              "拒绝线路的司机，如果没有特殊理由、也没有提前通知，可能失去配送资格。"
            ]
          },
          { type: "contact" }
        ]
      },
      pickup: {
        title: "取货",
        lede: "怎么取包裹",
        blocks: [
          {
            type: "banner",
            tone: "important",
            title: "早上 8:00 停止取货",
            text: "仓库每天早上 8:00 停止取货。如果您在 App 里有线路，但 8:00 前没有取货，将默认您今天不派送，该线路会安排给其他司机。如有特殊原因，请在 8:00 前告知 WhatsApp 客服。没有线路但想派送的司机，可以联系 WhatsApp 客服，或 8:00 后到仓库看是否还有剩余线路（先到先得）。"
          },
          {
            type: "hours",
            items: [
              {
                kind: "morning",
                label: "早上取货",
                time: "6:30 – 8:00",
                text: "6:30 开门。8:00 前没取货，就视为今天不派送。有特殊原因，请在 8:00 前告诉 WhatsApp 客服。"
              },
              {
                kind: "evening",
                label: "晚上取货",
                time: "晚上 7:00 前",
                text: "晚上 7:00 以后，取货改到第二天早上。"
              }
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "待办清单（TO-DO list）就是应用里您的包裹清单。司机分配表（Driver Assignment Sheet）是向经理领取的纸质表，用来记下缺少的包裹并签字。"
          },
          {
            type: "banner",
            tone: "important",
            text: "如果待办清单（TO-DO list）上的数量和实际包裹对不上，先记下来。**在打包或装车之前**，把缺少的包裹写在司机分配表（Driver Assignment Sheet）上并签字。您报告的每一个包裹都**不会**计入丢失包裹罚款。"
          },
          {
            type: "step",
            id: "pickup-ready",
            photo: "手机、应用、车辆和记号笔",
            text: "开始之前：把手机充满电，打开 SpeedX 司机应用，把车准备好，并带一支记号笔。"
          },
          {
            type: "step",
            id: "pickup-route",
            photo: "司机应用里的路线",
            text: "路线和货量由系统根据您的出勤和妥投率安排，区域由系统画线分配。周末出勤的司机优先选路线。当天路线不能更改。**到了仓库再点「接受路线」，没到仓库前不要点。**"
          },
          {
            type: "banner",
            tone: "fine",
            title: "配送资格",
            text: "拒绝线路的司机，如果没有特殊理由、也没有提前通知，可能失去配送资格。"
          },
          {
            type: "links",
            items: [
              { href: "schedule.html", title: "预约取货", sub: "下周排班表" }
            ]
          },
          {
            type: "step",
            id: "pickup-optimize",
            photo: "在司机应用里点 Optimize",
            text: "扫描之前，先在应用里点优化（Optimize），得到最适合您的路线。然后扫描，并在每个包裹上写下您的路线编号，例如 B-27。"
          },
          {
            type: "step",
            id: "pickup-scan-own",
            photo: "只扫描自己的包裹",
            text: "只扫您自己路线上的包裹。扫到别人的包裹，交给仓库管理人员。取货位置太挤的话，可以找仓库工作人员把您的货挪到宽敞的地方。"
          },
          {
            type: "step",
            id: "pickup-crowd",
            photo: "叉车把货移到空地",
            text: "如果扫描区或取货区太挤，请经理用叉车，或帮忙把您的包裹移到空旷的地方。"
          },
          {
            type: "step",
            id: "pickup-count",
            diagram: true,
            photo: "按每列 10 个摆在地上的包裹",
            text: "扫描时按顺序在每个包裹上写计数（1、2、3……），再按这个顺序摆在地上：每列 10 个，从上往下。"
          },
          {
            type: "banner",
            tone: "important",
            text: "⚠️ **重要：离开仓库前，必须当场清点包裹数量并签字。** 签字之后才能拿到出门码，开始路线之前必须有这个码。一旦包裹装车、扫描出库、路线开始后，再有丢失仓库不负责，每个丢失包裹最高罚款 $65。"
          },
          {
            type: "list",
            tone: "safety",
            title: "安全",
            items: [
              "仓库内禁止儿童进入。",
              "取货时禁止把食物和饮料带进仓库。",
              "取货和派送期间，禁止酒后或药后驾驶。",
              "先把车停稳，再用手机或应用。开车时不要使用手机。"
            ]
          }
        ]
      },
      returns: {
        title: "退货",
        lede: "怎么退包裹",
        blocks: [
          {
            type: "step",
            id: "returns-app",
            photo: "应用里的 Undelivered 和 No Access",
            text: "在应用里把包裹标成未送达（Undelivered），原因选择无法进入（No Access）。"
          },
          {
            type: "step",
            id: "returns-cross",
            photo: "划掉的路线编号",
            text: "把您写在包裹上的路线编号划掉。"
          },
          {
            type: "step",
            id: "returns-bring",
            photo: "退货区",
            text: "带回仓库退货区。仓库会逐件扫描退货。"
          },
          {
            type: "banner",
            tone: "fine",
            text: "离开仓库（扫出库）后的 24 小时内，所有未送达和未完成的包裹都必须退回。超过这个时间，每件罚款 **$65**。如果在 48 小时内交回，可以申诉。"
          },
          {
            type: "banner",
            tone: "info",
            text: "按步骤做并按时退回，就不会因为包裹没有状态更新而被罚款。"
          },
          {
            type: "links",
            items: [
              { href: "pod.html", title: "派送和 POD", sub: "拍照要求" },
              { href: "unable-to-finish.html", title: "路线做不完", sub: "晚上 10 点前怎么做" }
            ]
          }
        ]
      },
      pod: {
        title: "派送和 POD",
        lede: "每个投递点拍三张照片",
        blocks: [
          {
            type: "step",
            id: "pod-label",
            mark: "good",
            badge: "第一张",
            heading: "第一张：标签",
            photo: "一张清楚的标签照片",
            text: "拍一张整张标签都清楚的照片。"
          },
          {
            type: "step",
            id: "pod-address",
            mark: "good",
            badge: "第二张",
            heading: "第二张：门牌号",
            photo: "一张清楚的门牌号照片",
            text: "拍一张能看清门牌号或地址的照片。"
          },
          {
            type: "step",
            id: "pod-place",
            mark: "good",
            badge: "第三张",
            heading: "第三张：放置位置",
            photo: "包裹放置的位置",
            text: "拍一张能看出包裹放在哪里的照片。"
          },
          {
            type: "gallery",
            title: "不合格",
            note: "不要发送这样的照片。",
            items: [
              { src: "assets/pod/no-blurry.jpg", text: "模糊" },
              { src: "assets/pod/no-dark.jpg", text: "太暗" },
              { src: "assets/pod/no-face.jpg", text: "照片里有人或脸" },
              { src: "assets/pod/no-mailbox.jpg", text: "放进信箱" },
              { src: "assets/pod/no-nonumber.jpg", text: "没有门牌号" },
              { src: "assets/pod/no-public.jpg", text: "放在公共区域" }
            ]
          },
          {
            type: "links",
            items: [
              { href: "returns.html", title: "退货", sub: "送不出去的时候" }
            ]
          }
        ]
      },
      missing: {
        title: "少件或拿错包裹",
        lede: "异常情况",
        blocks: [
          {
            type: "step",
            id: "missing-report",
            photo: "马上告诉经理",
            text: "遇到 DNR、Suspect Stolen（疑似被盗），或 SLA 时限，马上报告经理。"
          },
          {
            type: "list",
            tone: "info",
            title: "这些词是什么意思",
            items: [
              "DNR：客户说没有收到包裹。",
              "Suspect Stolen：SpeedX 认为包裹可能被偷了。",
              "SLA：必须回复的时限，通常在 24 小时以内。"
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "告诉经理您的姓名、路线编号、地址、发生了什么，以及发生的时间。请尽快回复。"
          },
          {
            type: "step",
            id: "missing-damaged",
            photo: "破损的包裹",
            text: "包裹破损，无论是在仓库里还是在路线上，当天告诉经理。"
          },
          {
            type: "step",
            id: "missing-wrong",
            photo: "不是您的包裹",
            text: "不是您的包裹交给经理。不要转给其他司机。"
          },
          { type: "contact" },
          {
            type: "links",
            items: [
              { href: "support.html", title: "联系司机支持", sub: "电话、WhatsApp 和短信" },
              { href: "pickup.html", title: "取货", sub: "装车前先报告少了的数量" }
            ]
          }
        ]
      },
      "unable-to-finish": {
        title: "路线做不完",
        lede: "晚上 10 点前怎么做",
        blocks: [
          {
            type: "banner",
            tone: "call",
            title: "晚上 10 点前",
            text: "如果晚上 10:00 前做不完，请做这三件事。"
          },
          {
            type: "step",
            id: "unable-mark",
            photo: "应用里的未送达和 No Access",
            text: "在应用里，把所有还没送达的包裹标成未送达（Undelivered），原因选无法进入（No Access）。"
          },
          {
            type: "step",
            id: "unable-complete",
            photo: "应用里的完成路线",
            text: "然后点 Complete（完成）或 Finish Route（结束路线）。"
          },
          {
            type: "step",
            id: "unable-return",
            photo: "第二天带回仓库的包裹",
            text: "第二天，把这些包裹带回仓库。"
          },
          { type: "contact" }
        ]
      },
      payment: {
        title: "工资和银行信息",
        lede: "查看每周工资，提交或更新收款银行信息",
        blocks: [
          {
            type: "pay",
            text: "要领工资，每位司机都必须填写 DEL 银行直接转账表。",
            note: "这个表格只有英文和西班牙文。页面是中文时，按钮打开的是英文表格。"
          },
          {
            type: "list",
            tone: "info",
            title: "发薪方式：NET 7",
            items: [
              "工资通过直接存款发放。下面是到账时间。",
              "第 1 步。工作周。周六至周五。您在这个结算周内派送。例如：11/28 周六至 12/4 周五",
              "第 2 步。开始打款。下一个周五。DEL 财务发出您的工资。例如：12/11 周五",
              "第 3 步。钱到银行。下一周周一至周三。直接存款到账。例如：12/14 周一至 12/16 周三",
              "例如：11/28 周六至 12/4 周五工作 → 12/11 周五打款 → 大约 12/14 周一至 12/16 周三到账。",
              "什么时候发工资？（NET 7）按每个周六到周五的工作周计薪。DEL 财务在接下来的周五发起付款，钱通常在再下一周的周一到周三通过直接存款到账。"
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "提交前再检查一遍表格。"
          },
          {
            type: "links",
            items: [
              { href: "support.html", title: "联系司机支持", sub: "如果联系不到经理" }
            ]
          }
        ]
      },
      support: {
        title: "联系司机支持",
        lede: "WhatsApp",
        blocks: [
          {
            type: "prose",
            text: "用 WhatsApp 联系司机支持。"
          },
          { type: "contact" },
          {
            type: "list",
            tone: "info",
            title: "什么时候联系",
            items: [
              "晚上 10:00 前做不完：把剩下的包裹标成 No Access，点 Finish Route，第二天带回仓库。",
              "包裹破损、DNR、Suspect Stolen，或发生事故：马上告诉经理。",
              "司机应用打不开：告诉经理。不要自己猜一票怎么送。"
            ]
          },
          {
            type: "links",
            items: [
              { href: "unable-to-finish.html", title: "路线做不完", sub: "晚上 10 点前" },
              { href: "missing.html", title: "少件或拿错包裹", sub: "当天报告异常" }
            ]
          }
        ]
      },
      finish: {
        title: "收工",
        lede: "派送结束后核对",
        blocks: [
          {
            type: "checks",
            tone: "info",
            title: "收工核对",
            items: [
              "每个投递点都已标成已送达并附有 POD 照片，或标成未送达（Undelivered），原因是无法进入（No Access）。",
              "扫出库后 24 小时内，未送达的包裹都已退回，路线编号已划掉，并且仓库已经扫描。",
              "货箱、座位和地板上没有留下任何包裹。",
              "破损、DNR 或其他问题已经报告经理。",
              "经理问起今天的派送，您已经回复。",
              "手机正在充电，并且您知道明天的取货时间。"
            ]
          }
        ]
      },
      onboarding: {
        title: "新司机",
        lede: "第一条路线之前的规矩",
        blocks: [
          {
            type: "step",
            id: "onboarding-welcome",
            photo: "新人培训台",
            text: "欢迎加入 Desert Express Logistics（DEL）。您在费耶特维尔（FAY）仓库为 SpeedX 派送，路线是 FAY001 到 FAY017。"
          },
          {
            type: "hours",
            items: [
              {
                kind: "morning",
                label: "早上取货",
                time: "6:30 – 8:00",
                text: "6:30 开门。8:00 前没取货，就视为今天不派送。有特殊原因，请在 8:00 前告诉 WhatsApp 客服。"
              },
              {
                kind: "evening",
                label: "晚上取货",
                time: "晚上 7:00 前",
                text: "晚上 7:00 以后，取货改到第二天早上。"
              }
            ]
          },
          {
            type: "ol",
            tone: "info",
            title: "第一天按这个顺序做",
            items: [
              "仓库每天早上 8:00 停止取货。如果您在 App 里有线路，但 8:00 前没有取货，将默认您今天不派送，该线路会安排给其他司机。如有特殊原因，请在 8:00 前告知 WhatsApp 客服。没有线路但想派送的司机，可以联系 WhatsApp 客服，或 8:00 后到仓库看是否还有剩余线路（先到先得）。",
              "向仓库经理领取司机分配表（Driver Assignment Sheet）。",
              "先点优化（Optimize），再只扫描自己的包裹，并在每个包裹上写下路线编号，例如 B-27。",
              "把包裹按每列 10 个、从上往下摆放。",
              "如果待办清单（TO-DO list）数量对不上，把缺少的包裹写在司机分配表上，装车前签字。报告过的包裹不罚款。",
              "派送时拍三张 POD 照片：标签、门牌号或地址、包裹放置的位置。",
              "离开仓库后 24 小时内，退回每一个未送达的包裹。超过 24 小时，每件罚款 $65。",
              "提交银行信息，才能领到工资。"
            ]
          },
          { type: "bank" },
          { type: "contact" },
          {
            type: "links",
            title: "打开具体说明",
            items: [
              { href: "pickup.html", title: "取货", sub: "时间、扫描、清点、出门码" },
              { href: "pod.html", title: "派送和 POD", sub: "拍照要求" },
              { href: "finish.html", title: "收工", sub: "派送结束后核对" },
              { href: "returns.html", title: "退货", sub: "24 小时和每件 $65" },
              { href: "missing.html", title: "少件或拿错包裹", sub: "当天告诉经理" },
              { href: "payment.html", title: "工资和银行信息", sub: "直接转账表" },
              { href: "support.html", title: "联系司机支持", sub: "电话、WhatsApp 和短信" }
            ]
          }
        ]
      }
    }
  }
};

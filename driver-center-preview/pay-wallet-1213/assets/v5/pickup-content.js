/* Package Pickup — new layout text only.
   Every business rule shown on the page is read word for word from
   assets/content.js (the live Package Pickup page). This file only holds
   the new step titles, one-line summaries, labels, and the explanations Caker
   gave in chat (TO-DO 147/155, the Start Route approve_code alert, and the
   Assignment Sheet columns). App button and screen names stay in English. */
window.DEL_PICKUP = {
  address: "100 Ivan Dr, Fayetteville, NC",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=100+Ivan+Dr+Fayetteville+NC",
  imgBase: "assets/v5/pickup/",
  shotBase: "assets/v5/pickup/",
  en: {
    title: "Package Pickup",
    lede: "Follow these steps before leaving the warehouse.",
    morning: "Morning Pickup",
    evening: "Evening",
    warehouse: "FAY Warehouse",
    directions: "Directions",
    safetyMore: "Other warehouse rules",
    stepsTitle: "6 Pickup Steps",
    stepsHint: "Tap any step to view instructions.",
    open: "Show details",
    photoSlot: "Real photo to be added",
    zoom: "Zoom",
    close: "Close",
    prev: "Previous",
    next: "Next",
    shotSlot: "Real app screenshot to be added",
    shots: {
          "s1": {
                "photo": "route-card-accept.webp?v=20261206",
                "photoW": 1000,
                "photoH": 439,
                "photoAlt": "Route card in the driver app, with the route number and the blue Accept button outlined in red",
                "caption": "Red boxes: your route number (for example 1204-FAY008-batch15221:B) and the blue Accept button."
          },
          "s3": {
                "photo": "loading-scan-tabs.webp?v=20261206",
                "photoW": 1000,
                "photoH": 308,
                "photoAlt": "Loading Scan screen in the driver app, with the Not scanned and Scanned tabs outlined in red",
                "caption": "Red boxes: the Not scanned and Scanned tabs on the Loading Scan screen."
          },
          "s5": {
                "photo": "scanned-tab-todo.webp?v=20261206",
                "photoW": 1000,
                "photoH": 307,
                "photoAlt": "Loading Scan screen with the Scanned (147/155) tab outlined in red",
                "caption": "Red box: Scanned (147/155). The first number, 147, is your TO-DO number."
          },
          "s6": {
                "photo": "start-route-alert.webp?v=20261206",
                "photoW": 1000,
                "photoH": 609,
                "photoAlt": "Start Route alert in the driver app, with the approve_code box and the Submit button outlined in red",
                "caption": "Red boxes: the approve_code box and the Submit button."
          }
    },
    sheetSlot: "Real Driver Assignment Sheet photo to be added",
    diagram: "Diagram (not a real screenshot)",
    fromSite: "Rule from the current site",
    steps: [
      { title: "Accept Your Route", short: "Tap Accept only after you arrive at the warehouse." },
      { title: "Find Your Packages", short: "Find your route's bin, then scan one package to confirm the number series." },
      { title: "Scan & Mark", short: "Scan only your own packages and write your route number on each one." },
      { title: "Count Your Packages", short: "Number each package as you scan. Lay them out 10 per column." },
      { title: "Report Missing Packages", short: "Fewer packages than your TO-DO number? Report it before you load." },
      { title: "Sign & Get Exit Code", short: "Sign the sheet, get the code from the dispatcher, then tap Start Route." }
    ],
    s1: {
      dont: "Do not accept your route before you arrive at the warehouse.",
      screen: "In the app, your route card shows **DELIVERY** and your route number (for example 1204-FAY008-batch15221:B), plus **STOPS**, **PARCELS**, and **EST. TIME**. Under it are two buttons: **DECLINE** and the blue **Accept**. **Map View** shows the route on a map.",
      fixed: "Today's route cannot be changed.",
      why: "How routes are assigned"
    },
    s2: {
      how: "The warehouse has fixed areas for each route. Find the bin for your route first, then scan one package to confirm it is your number series. For example, in bin **4-E** every package should be marked **E-** plus a number.",
      photo: "route-box-4e.webp?v=20261206",
      photoW: 1200,
      photoH: 900,
      photoAlt: "Wire bin labeled 4-E with packages inside",
      caption: "Each route has a fixed bin, with the route number on it (for example 4-E)."
    },
    s3: {
      screen: "You scan on the **Loading Scan** screen. Look at the **Not scanned** and **Scanned** tabs.",
      ask: "Not sure what number to write today? Ask the warehouse manager."
    },
    s4: {
      then: "When you finish, count how many packages you have.",
      photo: "sorting-floor.webp?v=20261206",
      photoW: 1200,
      photoH: 900,
      photoAlt: "Drivers scanning and laying out packages on the warehouse floor",
      caption: "Lay out your packages on the warehouse floor to count them."
    },
    s5: {
      read: "Open **Loading Scan** and look at the **Scanned** tab. In **Scanned (147/155)**, the first number, **147**, is your TO-DO number: how many packages you should have today.",
      rule: "Count the packages you actually have. If you have fewer than your TO-DO number, packages are missing. Before you leave, report them in **Miss packages#** on the Assignment Sheet.",
      exH: "Example",
      exTodo: "TO-DO number",
      exCount: "You counted",
      exMiss: "Missing",
      exDo: "Report the 2 missing packages on the Assignment Sheet before you leave. In **Miss packages#**, write the handwritten numbers (for example, 29/64).",
      toSheet: "In **Miss packages#**, write the handwritten number from each missing package. If your route is B and a package is marked **B-29**, write **29**. For example, 29/64.",
      callout: "147 = your TO-DO number"
    },
    s6: {
      sheetH: "How to fill in the sheet",
      sheetName: "This is the Driver Assignment Sheet. Its title is **SpeedX Driver Route Assignment Summary – batch#**. Each row is one route.",
      rows: [
        "Find the row with your **route** and **SUB** (for example 15 and C).",
        "**NAME**: write your name.",
        "**SCAN-VOLUME**: write your TO-DO number. This is the **Scanned** number in Loading Scan, for example 147.",
        "**Miss packages#**: write the handwritten number from each missing package. If your route is B and a package is marked **B-29**, write **29**. For example, 29/64. No missing packages? Leave it blank.",
        "**SIGN**: sign your name."
      ],
      codeH: "Get your exit code",
      code: [
        "After you sign, ask the local dispatcher for your exit code (the **approve_code**).",
        "In the app, tap **Start Route**. An **Alert** opens: \"you need to contact the local dispatcher to get the approve_code before starting route\".",
        "Type the code in the box and tap **Submit**."
      ],
      fill: "You fill in",
      missHow: "In **Miss packages#**, write the handwritten number from each missing package. If your route is B and a package is marked **B-29**, write **29**. For example, 29/64. If nothing is missing, leave it blank.",
      must: "You cannot start delivery without the exit code.",
      sample: "Alex Sample"
    },
    missingBtn: "Missing or Wrong Packages",
    leaveTitle: "Before You Leave",
    leave: [
      ["All packages counted", "Step 4"],
      ["Missing packages reported", "Step 5 · Miss packages#: handwritten numbers, e.g. 29/64"],
      ["Assignment Sheet signed", "Step 6 · NAME, SCAN-VOLUME, SIGN"],
      ["Exit code received", "Step 6 · approve_code from the dispatcher"]
    ],
    probTitle: "Having a Problem?",
    probHint: "Tap your problem to see what to do.",
    probs: {
      late: "I'm running late",
      noroute: "I don't have a route",
      notfound: "I can't find my packages",
      missing: "Packages are missing",
      wrong: "Wrong or damaged package",
      crowded: "The pickup area is too crowded",
      exitcode: "Exit code problem"
    },
    noroute: "Drivers without a route who want to deliver can contact WhatsApp Support or come to the warehouse after 8:00 AM to check for remaining routes (first come, first served).",
    notfound: "Write down the packages you cannot find. When you check out, report them in **Miss packages#** on the Assignment Sheet.",
    notfoundStep: "In **Miss packages#**, write the handwritten number from each missing package. If your route is B and a package is marked **B-29**, write **29**. For example, 29/64.",
    exitcode: "You get the exit code (**approve_code**) only after you sign the Assignment Sheet. Ask the local dispatcher for it, type it in the **Start Route** alert, and tap **Submit**. **You cannot start delivery without the exit code.**",
    goStep: "Go to Step {n}",
    morePages: "More",
    policiesLink: ["Policies & Safety", "Route assignment, attendance, fines"],
    missingLink: ["Missing / Wrong Package", "Package exceptions"],
    routePolicy: "Route assignment & priority"
  },
  es: {
    title: "Recoger paquetes",
    lede: "Siga estos pasos antes de salir del almacén.",
    morning: "Recogida en la mañana",
    evening: "Recogida en la tarde",
    warehouse: "Almacén FAY",
    directions: "Cómo llegar",
    safetyMore: "Otras reglas del almacén",
    stepsTitle: "6 pasos de recogida",
    stepsHint: "Toque un paso para ver las instrucciones.",
    open: "Ver detalles",
    photoSlot: "Foto real pendiente",
    zoom: "Ampliar",
    close: "Cerrar",
    prev: "Anterior",
    next: "Siguiente",
    shotSlot: "Captura real de la app pendiente",
    shots: {
          "s1": {
                "photo": "route-card-accept.webp?v=20261206",
                "photoW": 1000,
                "photoH": 439,
                "photoAlt": "Tarjeta de ruta en la app, con el número de ruta y el botón azul Accept marcados con cuadros rojos",
                "caption": "Cuadros rojos: el número de su ruta (por ejemplo 1204-FAY008-batch15221:B) y el botón azul Accept."
          },
          "s3": {
                "photo": "loading-scan-tabs.webp?v=20261206",
                "photoW": 1000,
                "photoH": 308,
                "photoAlt": "Pantalla Loading Scan de la app, con las pestañas Not scanned y Scanned marcadas con cuadros rojos",
                "caption": "Cuadros rojos: las pestañas Not scanned y Scanned en la pantalla Loading Scan."
          },
          "s5": {
                "photo": "scanned-tab-todo.webp?v=20261206",
                "photoW": 1000,
                "photoH": 307,
                "photoAlt": "Pantalla Loading Scan con la pestaña Scanned (147/155) marcada con un cuadro rojo",
                "caption": "Cuadro rojo: Scanned (147/155). El primer número, 147, es su número TO-DO."
          },
          "s6": {
                "photo": "start-route-alert.webp?v=20261206",
                "photoW": 1000,
                "photoH": 609,
                "photoAlt": "Alerta de Start Route en la app, con el campo approve_code y el botón Submit marcados con cuadros rojos",
                "caption": "Cuadros rojos: el campo approve_code y el botón Submit."
          }
    },
    sheetSlot: "Foto real de la hoja de asignación pendiente",
    diagram: "Diagrama (no es una captura real)",
    fromSite: "Regla del sitio actual",
    steps: [
      { title: "Acepte su ruta", short: "Toque Accept solo cuando llegue al almacén." },
      { title: "Encuentre sus paquetes", short: "Encuentre la zona de su ruta y escanee un paquete para confirmar la serie." },
      { title: "Escanee y marque", short: "Escanee solo sus paquetes y escriba su número de ruta en cada uno." },
      { title: "Cuente sus paquetes", short: "Numere cada paquete al escanearlo. Póngalos en columnas de 10." },
      { title: "Reporte los paquetes que faltan", short: "¿Tiene menos paquetes que su número TO-DO? Repórtelo antes de cargar." },
      { title: "Firme y pida el código de salida", short: "Firme la hoja, pida el código al despachador y toque Start Route." }
    ],
    s1: {
      dont: "No acepte su ruta antes de llegar al almacén.",
      screen: "En la app, la tarjeta de su ruta muestra **DELIVERY** y su número de ruta (por ejemplo 1204-FAY008-batch15221:B), además de **STOPS**, **PARCELS** y **EST. TIME**. Debajo hay dos botones: **DECLINE** y el botón azul **Accept**. **Map View** muestra la ruta en un mapa.",
      fixed: "La ruta del día no se puede cambiar.",
      why: "Cómo se asignan las rutas"
    },
    s2: {
      how: "El almacén tiene zonas fijas para cada ruta. Primero encuentre la zona de su ruta, luego escanee un paquete para confirmar que es su serie de números. Por ejemplo, en la zona **4-E** todos los paquetes deben estar marcados **E-** más un número.",
      photo: "route-box-4e.webp?v=20261206",
      photoW: 1200,
      photoH: 900,
      photoAlt: "Contenedor de alambre etiquetado 4-E, con paquetes adentro",
      caption: "Cada ruta tiene un contenedor fijo, con el número de ruta escrito en él (por ejemplo 4-E)."
    },
    s3: {
      screen: "Se escanea en la pantalla **Loading Scan**. Mire las pestañas **Not scanned** y **Scanned**.",
      ask: "¿No sabe qué número escribir hoy? Pregunte al encargado del almacén."
    },
    s4: {
      then: "Al terminar, cuente cuántos paquetes tiene.",
      photo: "sorting-floor.webp?v=20261206",
      photoW: 1200,
      photoH: 900,
      photoAlt: "Conductores escaneando y acomodando paquetes en el piso del almacén",
      caption: "Extienda sus paquetes en el piso del almacén para contarlos."
    },
    s5: {
      read: "Abra **Loading Scan** y mire la pestaña **Scanned**. En **Scanned (147/155)**, el primer número, **147**, es su número TO-DO: los paquetes que debe tener hoy.",
      rule: "Cuente los paquetes que tiene de verdad. Si tiene menos que su número TO-DO, faltan paquetes. Antes de salir, repórtelos en **Miss packages#** de la Assignment Sheet.",
      exH: "Ejemplo",
      exTodo: "Número TO-DO",
      exCount: "Usted contó",
      exMiss: "Faltan",
      exDo: "Antes de salir, reporte los 2 paquetes que faltan en la Assignment Sheet. En **Miss packages#**, escriba los números escritos a mano (por ejemplo, 29/64).",
      toSheet: "En **Miss packages#**, escriba el número escrito a mano en cada paquete que falta. Si su ruta es B y el paquete tiene escrito **B-29**, escriba **29**. Por ejemplo, 29/64.",
      callout: "147 = su número TO-DO"
    },
    s6: {
      sheetH: "Cómo llenar la hoja",
      sheetName: "Es la Driver Assignment Sheet (hoja de asignación). Se titula **SpeedX Driver Route Assignment Summary – batch#**. Cada fila es una ruta.",
      rows: [
        "Busque la fila de su **route** y **SUB** (por ejemplo 15 y C).",
        "**NAME**: escriba su nombre.",
        "**SCAN-VOLUME**: escriba su número TO-DO. Es el número de **Scanned** en Loading Scan, por ejemplo 147.",
        "**Miss packages#**: escriba el número escrito a mano en cada paquete que falta. Si su ruta es B y el paquete tiene escrito **B-29**, escriba **29**. Por ejemplo, 29/64. ¿No falta ninguno? Déjelo en blanco.",
        "**SIGN**: firme."
      ],
      codeH: "Pida su código de salida",
      code: [
        "Después de firmar, pida al despachador local (dispatcher) su código de salida (el **approve_code**).",
        "En la app, toque **Start Route**. Se abre un **Alert**: \"you need to contact the local dispatcher to get the approve_code before starting route\".",
        "Escriba el código en la casilla y toque **Submit**."
      ],
      fill: "Lo llena usted",
      missHow: "En **Miss packages#**, escriba el número escrito a mano en cada paquete que falta. Si su ruta es B y el paquete tiene escrito **B-29**, escriba **29**. Por ejemplo, 29/64. Si no falta ninguno, déjelo en blanco.",
      must: "Sin el código de salida no puede empezar a repartir.",
      sample: "Alex Sample"
    },
    missingBtn: "Paquetes que faltan o equivocados",
    leaveTitle: "Antes de salir",
    leave: [
      ["Todos los paquetes contados", "Paso 4"],
      ["Paquetes que faltan reportados", "Paso 5 · Miss packages#: números escritos a mano, p. ej. 29/64"],
      ["Hoja de asignación firmada", "Paso 6 · NAME, SCAN-VOLUME, SIGN"],
      ["Código de salida recibido", "Paso 6 · approve_code del despachador"]
    ],
    probTitle: "¿Tiene un problema?",
    probHint: "Toque su problema para ver qué hacer.",
    probs: {
      late: "Voy a llegar tarde",
      noroute: "No tengo ruta",
      notfound: "No encuentro mis paquetes",
      missing: "Faltan paquetes",
      wrong: "Paquete equivocado o dañado",
      crowded: "El área de recogida está muy llena",
      exitcode: "Problema con el código de salida"
    },
    noroute: "Los conductores sin ruta que quieran repartir pueden contactar al Soporte de WhatsApp o venir al almacén después de las 8:00 AM para ver si quedan rutas disponibles (por orden de llegada).",
    notfound: "Anote los paquetes que no encuentre. Al salir, repórtelos en **Miss packages#** de la Assignment Sheet.",
    notfoundStep: "En **Miss packages#**, escriba el número escrito a mano en cada paquete que falta. Si su ruta es B y el paquete tiene escrito **B-29**, escriba **29**. Por ejemplo, 29/64.",
    exitcode: "El código de salida (**approve_code**) se entrega solo después de firmar la Assignment Sheet. Pídalo al despachador local, escríbalo en el aviso de **Start Route** y toque **Submit**. **Sin el código de salida no puede empezar a repartir.**",
    goStep: "Ir al paso {n}",
    morePages: "Más",
    policiesLink: ["Políticas y seguridad", "Asignación de rutas, asistencia, multas"],
    missingLink: ["Falta un paquete o es el equivocado", "Excepciones"],
    routePolicy: "Asignación y prioridad de rutas"
  },
  zh: {
    title: "取货",
    lede: "离开仓库前，请按以下步骤完成取货。",
    morning: "早上取货",
    evening: "晚上取货",
    warehouse: "FAY 仓库",
    directions: "导航",
    safetyMore: "仓库里的其他规定",
    stepsTitle: "取货 6 步",
    stepsHint: "点任意一步查看说明。",
    open: "展开说明",
    photoSlot: "真实照片待放入",
    zoom: "放大",
    close: "关闭",
    prev: "上一张",
    next: "下一张",
    shotSlot: "真实 App 截图待放入",
    shots: {
          "s1": {
                "photo": "route-card-accept.webp?v=20261206",
                "photoW": 1000,
                "photoH": 439,
                "photoAlt": "司机 App 里的线路卡片，线路号和蓝色 Accept 按钮用红框标出",
                "caption": "红框：您的线路号（例如 1204-FAY008-batch15221:B）和蓝色的 Accept 按钮。"
          },
          "s3": {
                "photo": "loading-scan-tabs.webp?v=20261206",
                "photoW": 1000,
                "photoH": 308,
                "photoAlt": "司机 App 的 Loading Scan 页面，Not scanned 和 Scanned 标签用红框标出",
                "caption": "红框：Loading Scan 页面里的 Not scanned 和 Scanned 两个标签。"
          },
          "s5": {
                "photo": "scanned-tab-todo.webp?v=20261206",
                "photoW": 1000,
                "photoH": 307,
                "photoAlt": "Loading Scan 页面，Scanned (147/155) 标签用红框标出",
                "caption": "红框：Scanned (147/155)。第一个数字 147 就是您的 TO-DO 数。"
          },
          "s6": {
                "photo": "start-route-alert.webp?v=20261206",
                "photoW": 1000,
                "photoH": 609,
                "photoAlt": "Start Route 弹窗，approve_code 输入框和 Submit 按钮用红框标出",
                "caption": "红框：approve_code 输入框和 Submit 按钮。"
          }
    },
    sheetSlot: "真实签字表照片待放入",
    diagram: "示意图（不是真实截图）",
    fromSite: "现有网站规定",
    steps: [
      { title: "接受线路", short: "到了仓库再点 Accept。" },
      { title: "找到您的包裹", short: "先找到自己线路的框，再扫一个包裹确认号段。" },
      { title: "扫描并写编号", short: "只扫自己的包裹，每个包裹写上线路编号。" },
      { title: "清点包裹", short: "边扫边给包裹编号，每列 10 个摆好。" },
      { title: "报告缺件", short: "包裹比 TO-DO 数少？装车前就要报告。" },
      { title: "签字并领取出门码", short: "在表上签字，找调度员拿码，再点 Start Route。" }
    ],
    s1: {
      dont: "不要在到达仓库之前接受线路。",
      screen: "App 里的线路卡片上写着 **DELIVERY** 和线路号（例如 1204-FAY008-batch15221:B），还有 **STOPS**（站数）、**PARCELS**（件数）和 **EST. TIME**（预计用时）。下面有两个按钮：**DECLINE** 和蓝色的 **Accept**。点 **Map View** 可以在地图上看线路。",
      fixed: "当天路线不能更改。",
      why: "线路是怎么分配的"
    },
    s2: {
      how: "仓库按线路分好了固定区域。先找到自己线路的框，再扫一个包裹确认是自己的号段。例如 **4-E** 这个框里，应该都是 **E-** 加数字。",
      photo: "route-box-4e.webp?v=20261206",
      photoW: 1200,
      photoH: 900,
      photoAlt: "标着 4-E 的铁框，里面装着包裹",
      caption: "每条线路有固定的框，框上写着线路号（例如 4-E）。"
    },
    s3: {
      screen: "扫描在 **Loading Scan** 页面进行。看 **Not scanned**（未扫）和 **Scanned**（已扫）这两个标签。",
      ask: "不确定今天写什么编号？问仓库经理。"
    },
    s4: {
      then: "摆完以后，数一下您一共有多少件。",
      photo: "sorting-floor.webp?v=20261206",
      photoW: 1200,
      photoH: 900,
      photoAlt: "司机在仓库地上摆开包裹并扫描",
      caption: "在仓库地上把自己的包裹摆开清点。"
    },
    s5: {
      read: "打开 **Loading Scan**，看 **Scanned** 那个标签。比如 **Scanned (147/155)**，前面的 **147** 就是您的 TO-DO 数，也就是您今天应该拿到的包裹数。",
      rule: "数一下您手上实际有多少件。比 TO-DO 数少，就是缺件。出发前要在 Assignment Sheet 的 **Miss packages#** 里报备。",
      exH: "举例",
      exTodo: "TO-DO 数",
      exCount: "您数出来",
      exMiss: "缺件",
      exDo: "出发前在 Assignment Sheet 上报备缺的 2 件。**Miss packages#** 里写包裹上手写的号（例如 29/64）。",
      toSheet: "**Miss packages#** 里写缺件包裹上手写的号。比如您的线路是 B，包裹上手写 **B-29**，就填 **29**。例如 29/64。",
      callout: "147 = 您的 TO-DO 数"
    },
    s6: {
      sheetH: "签字表怎么填",
      sheetName: "签字表就是司机分配表（Driver Assignment Sheet），表头是 **SpeedX Driver Route Assignment Summary – batch#**，每一行是一条线路。",
      rows: [
        "找到您的 **route** 和 **SUB** 那一行（例如 15 和 C）。",
        "**NAME**：写您的名字。",
        "**SCAN-VOLUME**：写您的 TO-DO 数，也就是 Loading Scan 里 **Scanned** 的数字，例如 147。",
        "**Miss packages#**：写缺件包裹上手写的号。比如您的线路是 B，包裹上手写 **B-29**，就填 **29**。例如 29/64。没有缺件就留空。",
        "**SIGN**：签名。"
      ],
      codeH: "领取出门码",
      code: [
        "签完字，找当地调度员（dispatcher）要出门码，也就是 **approve_code**。",
        "在 App 里点 **Start Route**，会弹出 **Alert**：「you need to contact the local dispatcher to get the approve_code before starting route」。",
        "把码填进输入框，点 **Submit**。"
      ],
      fill: "司机填写",
      missHow: "**Miss packages#** 里写缺件包裹上手写的号。比如您的线路是 B，包裹上手写 **B-29**，就填 **29**。例如 29/64。没有缺件就留空。",
      must: "没有出门码就不能出发配送。",
      sample: "Alex Sample"
    },
    missingBtn: "缺件或错件",
    leaveTitle: "离开前核对",
    leave: [
      ["所有包裹已清点", "第 4 步"],
      ["缺件已报告", "第 5 步 · Miss packages#：包裹上手写的号，例如 29/64"],
      ["签字表已签字", "第 6 步 · NAME、SCAN-VOLUME、SIGN"],
      ["已拿到出门码", "第 6 步 · 向调度员要 approve_code"]
    ],
    probTitle: "遇到问题？",
    probHint: "点您遇到的问题，查看怎么处理。",
    probs: {
      late: "我要迟到了",
      noroute: "我没有线路",
      notfound: "找不到我的包裹",
      missing: "缺件",
      wrong: "错件或包裹破损",
      crowded: "取货区太挤",
      exitcode: "出门码问题"
    },
    noroute: "没有线路但想派送的司机，可以联系 WhatsApp 客服，或 8:00 后到仓库看是否还有剩余线路（先到先得）。",
    notfound: "先把找不到的包裹记下来。出库时，在 Assignment Sheet 的 **Miss packages#** 写上报备。",
    notfoundStep: "**Miss packages#** 里写缺件包裹上手写的号。比如您的线路是 B，包裹上手写 **B-29**，就填 **29**。例如 29/64。",
    exitcode: "签完字才能拿到出门码（**approve_code**）。找当地调度员要码，在 **Start Route** 弹框里填进去，再点 **Submit**。**没有出门码就不能出发配送。**",
    goStep: "去第 {n} 步",
    morePages: "更多",
    policiesLink: ["规章与安全", "线路分配、出勤、罚款"],
    missingLink: ["缺件 / 错件", "包裹异常"],
    routePolicy: "线路分配与优先级"
  }
};

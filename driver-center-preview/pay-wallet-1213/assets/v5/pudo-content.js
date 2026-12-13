/* One shared content source for the Business & PUDO Delivery module.
   Every entry point (Home, Delivery & POD, New driver, FAQ, Policies) and the
   PUDO page read from this file. Rule text comes from the on-screen text of the
   SpeedX PUDO training video (EN / ES / ZH). Nothing here is a new rule.
   App button and screen names stay in English in every language. */

/* $50 penalty switch. Caker confirmed the $50 fine. It appears once, in Full
   Training only, under the correct vs wrong examples. Set to false to hide it
   everywhere on the PUDO page. */
var SHOW_PENALTY = true;

window.DEL_PUDO = {
  "href": "pudo.html",
  "media": {
    "videos": {
      "en": "assets/pudo/pudo-training-en.mp4",
      "es": "assets/pudo/pudo-training-es.mp4",
      "zh": "assets/pudo/pudo-training-zh.mp4"
    },
    "posters": {
      "en": "assets/pudo/poster-en.jpg",
      "es": "assets/pudo/poster-es.jpg",
      "zh": "assets/pudo/poster-zh.jpg"
    },
    "sizeMb": {
      "en": "2.1",
      "es": "2.2",
      "zh": "1.9"
    },
    "duration": "2:43"
  },
  "en": {
    "sectionTitle": "Special Delivery Instructions",
    "entryTitle": "Business & PUDO Delivery",
    "entrySub": "PUDO store QR scan, store POD photos, closed store",
    "entryCta": "Open",
    "faqQ": "How do I deliver to a PUDO store?",
    "faqA": "Every PUDO stop: 1 Scan the store (their QR, today's date). 2 Scan the parcels (Delivery Scan, as usual). 3 Hand it over (to a person, inside the store).",
    "policyNote": "PUDO stores have their own steps from the SpeedX training video: store QR scan, hand-over inside the store, closed store = Undeliverable.",
    "fine": "Leaving a PUDO package outside the store: $50 penalty",
    "fineNote": "As shown in the SpeedX training video.",
    "videoTitle": "Training video",
    "stepsTitle": "Six steps",
    "legend": "Red ring = where to tap.",
    "steps": [
      {
        "title": "Identify PUDO Code",
        "text": [
          "The PUDO Code is shown on the parcel in the route list."
        ],
        "img": [
          [
            "step1-route-list.jpg",
            "Route list: the PUDO Code chip on the parcel (circled)"
          ]
        ]
      },
      {
        "title": "Tap Arrived",
        "text": [
          "At the store, tap **Arrived** at the bottom of **Stop Information**."
        ],
        "img": [
          [
            "step2-arrived.jpg",
            "Stop Information: tap Arrived"
          ]
        ]
      },
      {
        "title": "Verify the Store",
        "text": [
          "**Verify the store first** appears, with this stop's PUDO code and today's date.",
          "Check it: the code is for this stop. The date is today. A store QR from yesterday will not pass."
        ],
        "img": [
          [
            "step3-verify.jpg",
            "Verify the store first pop-up: PUDO code and date (yellow box). Cancel is circled for when there is no QR code."
          ]
        ]
      },
      {
        "title": "Scan Store QR Code",
        "text": [
          "On their device: ask staff to open **Driver QR code** in their app.",
          "On their device: they tap **Show QR code**. The code appears on their screen.",
          "On your phone: scan their screen with the window in the pop-up."
        ],
        "img": [
          [
            "step4a-store-menu.jpg",
            "Store device: Driver QR code, tap Show QR code"
          ],
          [
            "step4b-store-qr.jpg",
            "Store device shows the QR code"
          ],
          [
            "step4c-scan.jpg",
            "Your phone: scan the store screen inside the pop-up window"
          ]
        ]
      },
      {
        "title": "Delivery Scan",
        "text": [
          "Verification passes. The app moves to **Delivery Scan** on its own."
        ],
        "img": [
          [
            "step5-delivery-scan.jpg",
            "Delivery Scan opens on its own"
          ]
        ]
      },
      {
        "title": "Complete Stop",
        "text": [
          "Then **Complete Stop**: three photos, then **Save**."
        ],
        "img": [
          [
            "step6-complete-stop.jpg",
            "Complete Stop: three photos, then tap Save"
          ]
        ]
      }
    ],
    "podTitle": "A correct store POD",
    "pods": [
      [
        "pod1-label.jpg",
        "Photo 1 is the parcel label, the same as any other stop."
      ],
      [
        "pod2-storefront.jpg",
        "Photo 2 is the storefront with its number."
      ],
      [
        "pod3-handed.jpg",
        "Photo 3 is the parcel inside, with staff."
      ]
    ],
    "cwTitle": "Correct vs wrong",
    "right": {
      "tag": "Correct",
      "img": "pod3-handed.jpg",
      "text": "Hand it over: to a person, inside the store."
    },
    "wrong": {
      "tag": "Wrong · Outside the store",
      "img": "wrong-outside.jpg",
      "text": "Left outside the door. Nobody signed for it, and the store never took it."
    },
    "exTitle": "If something is wrong",
    "ex": [
      {
        "title": "No QR code?",
        "lines": [
          "Do not hand over the parcel.",
          "Cancel the pop-up.",
          "Mark the stop **Undeliverable**.",
          "Take the parcel back to the station."
        ]
      },
      {
        "title": "Code not for this stop, or not today's date?",
        "lines": [
          "The code must be for this stop and the date must be today. A store QR from yesterday will not pass.",
          "Do not hand over the parcel without a passing store scan."
        ]
      },
      {
        "title": "Store closed?",
        "lines": [
          "Closed means **Undeliverable**.",
          "Never leave it at the door, beside the door, or with a neighbour."
        ]
      }
    ],
    "returnsCta": "Package Returns",
    "source": "Source: the SpeedX PUDO training video (on-screen text).",
    "title": "PUDO Delivery",
    "subtitle": "Store QR Verification",
    "checkQ": "Does your stop have a PUDO Code?",
    "checkSub": "Check your SpeedX route list. The PUDO Code is shown on the parcel.",
    "noPudo": "No — Regular Delivery",
    "modeQuick": "Quick Guide",
    "modeFull": "Full Training",
    "modeLabel": "Guide mode",
    "mustTitle": "3 Things You Must Do",
    "must": [
      [
        "qr",
        "Step 1",
        "Scan the Store QR",
        "Verify the store and today's date."
      ],
      [
        "scan",
        "Step 2",
        "Scan the Packages",
        "Use Delivery Scan in the app, as usual."
      ],
      [
        "hand",
        "Step 3",
        "Hand to Store Staff",
        "Hand it over inside the store and take 3 POD photos."
      ]
    ],
    "stopTitle": "STOP — DO NOT DELIVER",
    "stops": [
      "No valid store QR code",
      "Store is closed",
      "Leaving packages outside"
    ],
    "exBtn": "Store Closed / No QR Code",
    "podBtn": "View Required POD Photos",
    "fullBtn": "Watch Full Training",
    "close": "Close",
    "podSub": "Complete Stop: three photos, then Save.",
    "videoCard": "Watch Training Video",
    "videoMeta": "2:43 · EN / ES / 中文",
    "videoNote": "No sound. The steps are written on screen.",
    "videoLangLabel": "Video language",
    "play": "Play video",
    "tapZoom": "Tap a picture to enlarge it.",
    "swipe": "Swipe for more",
    "prev": "Previous",
    "next": "Next",
    "zoom": "Enlarge picture"
  },
  "es": {
    "sectionTitle": "Instrucciones de entregas especiales",
    "entryTitle": "Entregas a negocios y PUDO",
    "entrySub": "Escaneo QR de la tienda PUDO, fotos POD, tienda cerrada",
    "entryCta": "Abrir",
    "faqQ": "¿Cómo entrego en una tienda PUDO?",
    "faqA": "Cada parada PUDO: 1 Escanee la tienda (su QR, con la fecha de hoy). 2 Escanee los paquetes (Delivery Scan, como siempre). 3 Entréguelo (a una persona, dentro de la tienda).",
    "policyNote": "Las tiendas PUDO tienen sus propios pasos del video de capacitación de SpeedX: escaneo QR de la tienda, entrega dentro de la tienda, tienda cerrada = Undeliverable.",
    "fine": "Dejar un paquete PUDO fuera de la tienda: multa de $50",
    "fineNote": "Según el video de capacitación de SpeedX.",
    "videoTitle": "Video de capacitación",
    "stepsTitle": "Seis pasos",
    "legend": "Círculo rojo = dónde tocar.",
    "steps": [
      {
        "title": "Identifique el PUDO Code",
        "text": [
          "El PUDO Code aparece en el paquete, en la lista de la ruta."
        ],
        "img": [
          [
            "step1-route-list.jpg",
            "Lista de la ruta: el PUDO Code en el paquete (en círculo)"
          ]
        ]
      },
      {
        "title": "Toque Arrived",
        "text": [
          "En la tienda, toque **Arrived** al final de **Stop Information**."
        ],
        "img": [
          [
            "step2-arrived.jpg",
            "Stop Information: toque Arrived"
          ]
        ]
      },
      {
        "title": "Verifique la tienda",
        "text": [
          "Aparece **Verify the store first**, con el código PUDO de esta parada y la fecha de hoy.",
          "Compruébelo: el código es de esta parada. La fecha es la de hoy. Un código QR de la tienda de ayer no sirve."
        ],
        "img": [
          [
            "step3-verify.jpg",
            "Ventana Verify the store first: código PUDO y fecha (recuadro amarillo). Cancel en círculo, para cuando no hay código QR."
          ]
        ]
      },
      {
        "title": "Escanee el QR de la tienda",
        "text": [
          "En su terminal: pida al personal que abra **Driver QR code** en su aplicación.",
          "En su terminal: tocan **Show QR code** y el código aparece en su pantalla.",
          "En su teléfono: escanee su pantalla con el recuadro de la ventana emergente."
        ],
        "img": [
          [
            "step4a-store-menu.jpg",
            "Terminal de la tienda: Driver QR code, toque Show QR code"
          ],
          [
            "step4b-store-qr.jpg",
            "La terminal muestra el código QR"
          ],
          [
            "step4c-scan.jpg",
            "Su teléfono: escanee la pantalla de la tienda dentro de la ventana"
          ]
        ]
      },
      {
        "title": "Delivery Scan",
        "text": [
          "La verificación pasa. La app va sola a **Delivery Scan**."
        ],
        "img": [
          [
            "step5-delivery-scan.jpg",
            "Delivery Scan se abre solo"
          ]
        ]
      },
      {
        "title": "Complete Stop",
        "text": [
          "Después **Complete Stop**: tres fotos y guardar (**Save**)."
        ],
        "img": [
          [
            "step6-complete-stop.jpg",
            "Complete Stop: tres fotos y luego toque Save"
          ]
        ]
      }
    ],
    "podTitle": "Un POD correcto en tienda",
    "pods": [
      [
        "pod1-label.jpg",
        "La foto 1 es la etiqueta del paquete, igual que en cualquier otra parada."
      ],
      [
        "pod2-storefront.jpg",
        "La foto 2 es la fachada con su número."
      ],
      [
        "pod3-handed.jpg",
        "La foto 3 es el paquete dentro, con el personal."
      ]
    ],
    "cwTitle": "Correcto e incorrecto",
    "right": {
      "tag": "Correcto",
      "img": "pod3-handed.jpg",
      "text": "Entréguelo: a una persona, dentro de la tienda."
    },
    "wrong": {
      "tag": "Incorrecto · Fuera de la tienda",
      "img": "wrong-outside.jpg",
      "text": "Dejado fuera de la puerta. Nadie lo recibió y la tienda nunca lo aceptó."
    },
    "exTitle": "Si algo no está bien",
    "ex": [
      {
        "title": "¿No hay código QR?",
        "lines": [
          "No entregue el paquete.",
          "Cancele la ventana.",
          "Marque la parada **Undeliverable**.",
          "Devuelva el paquete a la estación."
        ]
      },
      {
        "title": "¿El código no es de esta parada o no es de hoy?",
        "lines": [
          "El código debe ser de esta parada y la fecha debe ser la de hoy. Un código QR de la tienda de ayer no sirve.",
          "No entregue el paquete sin un escaneo de tienda que pase."
        ]
      },
      {
        "title": "¿Tienda cerrada?",
        "lines": [
          "Cerrada significa **Undeliverable**.",
          "Nunca lo deje en la puerta, al lado de la puerta ni con un vecino."
        ]
      }
    ],
    "returnsCta": "Devolución de paquetes",
    "source": "Fuente: el video de capacitación PUDO de SpeedX (texto en pantalla).",
    "title": "Entregas PUDO",
    "subtitle": "Verificación QR de la tienda",
    "checkQ": "¿Su parada tiene PUDO Code?",
    "checkSub": "Revise su lista de ruta de SpeedX. El PUDO Code aparece en el paquete.",
    "noPudo": "No — Entrega normal",
    "modeQuick": "Guía rápida",
    "modeFull": "Capacitación completa",
    "modeLabel": "Modo de guía",
    "mustTitle": "3 cosas que debe hacer",
    "must": [
      [
        "qr",
        "Paso 1",
        "Escanee el QR de la tienda",
        "Su QR, con la fecha de hoy."
      ],
      [
        "scan",
        "Paso 2",
        "Escanee los paquetes",
        "Delivery Scan, como siempre."
      ],
      [
        "hand",
        "Paso 3",
        "Entréguelo al personal",
        "A una persona, dentro de la tienda, y tome 3 fotos POD."
      ]
    ],
    "stopTitle": "ALTO — NO ENTREGUE",
    "stops": [
      "No hay código QR válido de la tienda",
      "La tienda está cerrada",
      "Dejar paquetes fuera de la tienda"
    ],
    "exBtn": "Tienda cerrada / Sin código QR",
    "podBtn": "Ver las fotos POD requeridas",
    "fullBtn": "Ver la capacitación completa",
    "close": "Cerrar",
    "podSub": "Complete Stop: tres fotos y guardar (Save).",
    "videoCard": "Ver el video de capacitación",
    "videoMeta": "2:43 · EN / ES / 中文",
    "videoNote": "Sin sonido. Los pasos están escritos en pantalla.",
    "videoLangLabel": "Idioma del video",
    "play": "Reproducir video",
    "tapZoom": "Toque una imagen para ampliarla.",
    "swipe": "Desliza para ver más",
    "prev": "Anterior",
    "next": "Siguiente",
    "zoom": "Ampliar imagen"
  },
  "zh": {
    "sectionTitle": "特殊派送说明",
    "entryTitle": "商业地址与 PUDO 派送",
    "entrySub": "PUDO 门店扫码、门店 POD 照片、门店关门怎么办",
    "entryCta": "打开",
    "faqQ": "PUDO 门店怎么派送？",
    "faqA": "每一个 PUDO 站点：1 扫门店码（门店二维码，当天日期）。2 扫包裹（在 Delivery Scan 照常扫描）。3 交到人手上（交给店内的工作人员）。",
    "policyNote": "PUDO 门店有 SpeedX 培训视频里的专门步骤：先扫门店二维码、在店内交给店员、门店关门就标记 Undeliverable。",
    "fine": "把 PUDO 包裹留在店外：罚款 50 美元",
    "fineNote": "按 SpeedX 培训视频的内容展示。",
    "videoTitle": "培训视频",
    "stepsTitle": "六个步骤",
    "legend": "红圈 = 要点的位置。",
    "steps": [
      {
        "title": "识别 PUDO Code",
        "text": [
          "路线列表的包裹上会显示 PUDO Code。"
        ],
        "img": [
          [
            "step1-route-list.jpg",
            "路线列表：包裹上的 PUDO Code（红圈处）"
          ]
        ]
      },
      {
        "title": "点击 Arrived",
        "text": [
          "到店后，在 **Stop Information** 页面底部点击 **Arrived**。"
        ],
        "img": [
          [
            "step2-arrived.jpg",
            "Stop Information：点击 Arrived"
          ]
        ]
      },
      {
        "title": "验证门店",
        "text": [
          "弹出 **Verify the store first**，显示本单的 PUDO 码和当天日期。",
          "请核对：这个码对应本单，日期是当天。门店昨天的二维码无法通过校验。"
        ],
        "img": [
          [
            "step3-verify.jpg",
            "Verify the store first 提示框：PUDO 码和日期（黄框）。没有二维码时点红圈处的 Cancel。"
          ]
        ]
      },
      {
        "title": "扫描门店二维码",
        "text": [
          "门店设备：请店员在自己的 App 中打开 **Driver QR code**。",
          "门店设备：店员点击 **Show QR code**，二维码会显示在屏幕上。",
          "您的手机：用提示框里的扫描窗口对准门店屏幕扫描。"
        ],
        "img": [
          [
            "step4a-store-menu.jpg",
            "门店设备：Driver QR code，点击 Show QR code"
          ],
          [
            "step4b-store-qr.jpg",
            "门店设备显示二维码"
          ],
          [
            "step4c-scan.jpg",
            "您的手机：用提示框里的窗口扫门店屏幕"
          ]
        ]
      },
      {
        "title": "Delivery Scan",
        "text": [
          "校验通过后，App 自动进入 **Delivery Scan**。"
        ],
        "img": [
          [
            "step5-delivery-scan.jpg",
            "Delivery Scan 自动打开"
          ]
        ]
      },
      {
        "title": "Complete Stop",
        "text": [
          "然后进入 **Complete Stop**：拍三张照片，再保存（**Save**）。"
        ],
        "img": [
          [
            "step6-complete-stop.jpg",
            "Complete Stop：拍三张照片，再点 Save"
          ]
        ]
      }
    ],
    "podTitle": "合格的门店 POD",
    "pods": [
      [
        "pod1-label.jpg",
        "第一张是包裹面单，和其他站点一样。"
      ],
      [
        "pod2-storefront.jpg",
        "第二张是带门牌号的店面。"
      ],
      [
        "pod3-handed.jpg",
        "第三张是店内交给店员的包裹。"
      ]
    ],
    "cwTitle": "正确与错误示例",
    "right": {
      "tag": "正确",
      "img": "pod3-handed.jpg",
      "text": "交到人手上：交给店内的工作人员。"
    },
    "wrong": {
      "tag": "错误 · 放在店外",
      "img": "wrong-outside.jpg",
      "text": "放在门外。没有人签收，门店也从未接收。"
    },
    "exTitle": "遇到问题怎么办",
    "ex": [
      {
        "title": "没有二维码？",
        "lines": [
          "不要交付包裹。",
          "取消提示框。",
          "将站点标记为 **Undeliverable**。",
          "把包裹带回站点。"
        ]
      },
      {
        "title": "码不是本单的，或日期不是当天？",
        "lines": [
          "这个码必须对应本单，日期必须是当天。门店昨天的二维码无法通过校验。",
          "门店扫码没通过，就不要交付包裹。"
        ]
      },
      {
        "title": "门店关门？",
        "lines": [
          "关门就标记 **Undeliverable**。",
          "不要放在门口、门边，也不要交给隔壁。"
        ]
      }
    ],
    "returnsCta": "包裹退回",
    "source": "来源：SpeedX PUDO 培训视频（画面文字）。",
    "title": "PUDO 派送",
    "subtitle": "门店二维码验证",
    "checkQ": "您的站点有 PUDO Code 吗？",
    "checkSub": "看 SpeedX 路线列表，PUDO Code 会显示在包裹上。",
    "noPudo": "没有 — 按普通派送",
    "modeQuick": "快速指南",
    "modeFull": "完整培训",
    "modeLabel": "指南模式",
    "mustTitle": "必须做的 3 件事",
    "must": [
      [
        "qr",
        "步骤 1",
        "扫门店码",
        "门店二维码，核对当天日期。"
      ],
      [
        "scan",
        "步骤 2",
        "扫包裹",
        "在 Delivery Scan 照常扫描。"
      ],
      [
        "hand",
        "步骤 3",
        "交给店员",
        "在店内交给工作人员，拍三张 POD 照片。"
      ]
    ],
    "stopTitle": "停 — 不要交付",
    "stops": [
      "没有有效的门店二维码",
      "门店关门",
      "不要把包裹留在店外"
    ],
    "exBtn": "门店关门 / 没有二维码",
    "podBtn": "查看三张必拍 POD 照片",
    "fullBtn": "观看完整培训",
    "close": "关闭",
    "podSub": "Complete Stop：拍三张照片，再保存（Save）。",
    "videoCard": "观看培训视频",
    "videoMeta": "2:43 · EN / ES / 中文",
    "videoNote": "视频没有声音，步骤都写在画面上。",
    "videoLangLabel": "视频语言",
    "play": "播放视频",
    "tapZoom": "点图片可以放大。",
    "swipe": "左右滑动查看更多",
    "prev": "上一张",
    "next": "下一张",
    "zoom": "放大图片"
  }
};
window.DEL_PUDO.SHOW_PENALTY = SHOW_PENALTY;

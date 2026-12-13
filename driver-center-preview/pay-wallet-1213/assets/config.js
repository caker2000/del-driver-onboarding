/* DEL × SpeedX FAY Driver Center — settings a non-coder can edit.
   Change the values between quotes. Leave a value as "" to hide it.
   Do not invent phone numbers. Leave support and payday blank until DEL confirms them.

   中文：只改引号里的内容。电话和发薪日先留空，等公司确认后再填。不要编造号码。
*/
window.DEL_CONFIG = {
  /* Official direct-deposit form. Spanish opens the same form with ?lang=es. */
  paymentFormUrl: "https://del-express.github.io/del-driver-payment-info/",
  paymentFormUrlEs: "https://del-express.github.io/del-driver-payment-info/?lang=es",

  /* WhatsApp is the link already used on DEL's payment / onboarding page:
     del-express/del-driver-payment-info index.html
     Phone and SMS stay blank until DEL provides them. Blank fields are hidden. */
  support: {
    phone: "",
    whatsapp: "https://wa.me/15558754974?text=SpeedX-FAY%20driver%0AMy%20full%20name%20is%20%3A",
    sms: ""
  },

  /* Optional override. Leave blank to use the pay schedule written on the Payment page,
     copied from del-express/del-driver-payment-info index.html. */
  payday: {
    en: "",
    es: "",
    zh: ""
  },

  /* One entry per step. photo: path from the site root, e.g. "assets/photos/pickup-arrive.jpg".
     video: an unlisted YouTube link, or "" to hide the player.
     Empty photo shows the "Photo coming soon" placeholder. */
  steps: {
    "pickup-ready": { photo: "", video: "" },
    "pickup-route": { photo: "", video: "" },
    "pickup-optimize": { photo: "", video: "" },
    "pickup-scan-own": { photo: "", video: "" },
    "pickup-crowd": { photo: "", video: "" },
    "pickup-count": { photo: "", video: "" },
    "returns-app": { photo: "", video: "" },
    "returns-cross": { photo: "", video: "" },
    "returns-bring": { photo: "", video: "" },
    "unable-mark": { photo: "", video: "" },
    "unable-complete": { photo: "", video: "" },
    "unable-return": { photo: "", video: "" },
    "pod-label": { photo: "assets/pod/yes-label.jpg", video: "" },
    "pod-address": { photo: "assets/pod/yes-address.jpg", video: "" },
    "pod-place": { photo: "assets/pod/yes-location.jpg", video: "" },
    "missing-report": { photo: "", video: "" },
    "missing-damaged": { photo: "", video: "" },
    "missing-wrong": { photo: "", video: "" },
    "onboarding-welcome": { photo: "", video: "" }
  }
};

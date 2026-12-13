/* Preview-only settings. Live pages do not load this file.
   Leave a string empty when the value is not known. The preview hides
   an empty schedule deadline and shows "Not set" for an empty policy date.
   Do not invent a date.

   scheduleDeadline
     Per-language sentence for when the weekly form must be submitted.
     Hidden on Weekly Schedule while every language is empty.

   policyMeta
     version and effective are shown on Policies & Safety.
     Use "" until Caker provides the real version and effective date.
*/
window.DEL_V3 = {
  scheduleDeadline: { en: "", es: "", zh: "" },
  policyMeta: {
    warehouse: { version: "", effective: "" },
    attendance: { version: "", effective: "" },
    delivery: { version: "", effective: "" },
    returns: { version: "", effective: "" },
    penalties: { version: "", effective: "" },
    payment: { version: "", effective: "" }
  }
};

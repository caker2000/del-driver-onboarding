/* Weekly Availability backend.
   execUrl is the public Apps Script web-app address, not a secret.

   EXTERNAL_WEEKS
     Optional map of weekId → Google Form URL.
     Tapping that week on schedule.html opens the form instead of the in-site form.
     The override is ignored once the week has ended (its last day is before today,
     America/New_York), so you can leave an old entry in place.

     weekId is the Monday date, for example "2026-12-07" for Dec 7 – Dec 13.

     To use the in-site form for every week, set EXTERNAL_WEEKS to {}.
     To change the form or add another week, edit this object and push.
*/
window.DEL_AVAILABILITY_CONFIG = {
  execUrl: "https://script.google.com/macros/s/AKfycbyQ0LZOgiZRf8jhmstG-127Jcsltoo2VDUvKS5oyVkrk3gQrF0Cvdcx6BSHEcrM8InzeQ/exec",
  EXTERNAL_WEEKS: {
    "2026-12-07": "https://forms.gle/YYy21yLoNy1YFLpXA"
  }
};

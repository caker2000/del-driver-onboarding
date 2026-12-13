/* Weekly Google Forms for "Schedule Your Pickup" (schedule.html).
   Change only the url and label inside thisWeek and nextWeek.
   One commit that edits this file is enough for the new week.

   Format:
     window.DEL_SCHEDULE_LINKS = {
       thisWeek: { url: "", label: "" },
       nextWeek: { url: "", label: "" }
     };

   url
     Full https link to that week's Google Form.
     Leave "" when the form is not open yet. The button then turns grey and
     says "Not open yet", with a link to WhatsApp Support.
     Only https links are treated as open.

   label
     Optional date range shown under the button title, for example "12/7–12/13".
     Leave "" to show the button title alone.
     The same label is used in English, Spanish, and Chinese.

   Example, once Caker sends the links:
     thisWeek: { url: "https://docs.google.com/forms/d/e/XXXX/viewform", label: "12/7–12/13" },
     nextWeek: { url: "https://docs.google.com/forms/d/e/YYYY/viewform", label: "12/14–12/20" }
*/
window.DEL_SCHEDULE_LINKS = {
  thisWeek: { url: "", label: "" },
  nextWeek: { url: "", label: "" }
};

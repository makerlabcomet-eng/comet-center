/* =====================================================================
   COMET CENTER · LAB SETTINGS
   ---------------------------------------------------------------------
   General settings for the website: who the admins are, how students
   pay, desk hours and booking rules.

   HOW TO EDIT (no coding needed)
   • Only change the text between "double quotes", numbers, or true/false.
   • Keep every comma, colon, bracket [ ] and brace { } where it is.
   • Lines starting with // are notes. The website ignores them.
   • See config/README.md for step-by-step help.
===================================================================== */

window.COMET_SETTINGS = {

  /* -------------------------------------------------------------------
     ADMINS are not set here. Sign in to the website as
     makerlab.comet@coe.iith.ac.in (always an admin), open Admin, and use
     "Staff access" to add or remove TAs. The database enforces it.
     ------------------------------------------------------------------- */

  /* -------------------------------------------------------------------
     IITH ACCOUNTS
     Emails ending in this domain, or any part of it (coe.iith.ac.in,
     cse.iith.ac.in …), count as IITH and get the IITH price.
     If you ever change this, firestore.rules must change too (ask a
     developer), or IITH users will be blocked from saving jobs.
     ------------------------------------------------------------------- */
  iithDomain: "iith.ac.in",

  /* -------------------------------------------------------------------
     PAYMENT
     The UPI QR code on every job sheet pays this account.
       upiId:       the lab's UPI ID, e.g. "cometcenter@sbi"
       payeeName:   the name the student's UPI app shows
       placeholder: keep true until the real UPI ID is in. While true,
                    the job sheet stamps "SAMPLE QR · DO NOT PAY" on
                    the QR. Set it to false once upiId is real.
     ------------------------------------------------------------------- */
  payment: {
    upiId: "comet-center-placeholder@invalid",
    payeeName: "Comet Center IITH",
    placeholder: true,
  },

  /* -------------------------------------------------------------------
     JOB DESK
     When students bring their job sheet to pay. Shown on the home page,
     the job sheet PDF, My jobs and the Admin page.
     ------------------------------------------------------------------- */
  jobDesk: {
    hours: "9–10 AM",
  },

  /* -------------------------------------------------------------------
     WHERE AND WHEN
     Shown in the footer of every page and on the FAQ page.
       address: where the lab is, as people should read it
       hours:   when the lab is open
       map:     what Google Maps searches for to place the pin. Either
                a place name, or exact coordinates like "17.5931,78.1236"
                (in Google Maps, right-click the building and click the
                numbers at the top to copy them).
     ------------------------------------------------------------------- */
  lab: {
    address: "Comet Center, 2nd Floor, TIP Building, IIT Hyderabad, Kandi, Sangareddy, Telangana 502285",
    hours: "Mon – Sat, 9 AM – 5 PM",
    map: "Technology Innovation Park (TIP), IIT Hyderabad",
  },

  /* -------------------------------------------------------------------
     FILE UPLOADS
     When a student generates a job, their file is uploaded to the lab
     Google Drive through the "Upload test" Apps Script (see
     docs/file-uploads.md).
       url:   the web app link from Apps Script, ending in /exec.
              Set it to "" to switch uploads off (students then
              paste a Drive link instead).
       maxMB: the biggest upload, in MB after compression. STL files
              shrink 3–5×, so 30 means roughly a 100 MB STL. Keep it
              at 35 or less (the script's limit).
     ------------------------------------------------------------------- */
  uploads: {
    url: "https://script.google.com/macros/s/AKfycbxngT5_nz8XIkXGftnDqtgE5r6c-sJfCT_PY7iODF4WkI1FSbcoUqI-n_ZwkWX_Fb0l/exec",
    maxMB: 30,
  },

  /* -------------------------------------------------------------------
     BOOKING
     firstHour / lastHour: the first and last one-hour slots, 24-hour clock.
                           9 and 20 mean slots from 9:00 to 21:00.
     daysAhead:            how many days students can see and book,
                           counting today.
     ------------------------------------------------------------------- */
  booking: {
    firstHour: 9,
    lastHour: 20,
    daysAhead: 7,
  },
};

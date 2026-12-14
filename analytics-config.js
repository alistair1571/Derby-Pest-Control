/* ------------------------------------------------------------------
   Derby Pest Control — GA4 configuration
   ------------------------------------------------------------------
   This site shares a single GA4 property with Luton Pest Control.
   Each site is told apart in reporting by the `site_id` parameter
   below, not by a separate GA4 property.

   SETUP STEP (not yet done): insert the shared GA4 Measurement ID
   between the quotes below (format "G-XXXXXXXXXX").

   Until a real ID is inserted here, this file intentionally does
   nothing — no request is sent to Google, no script is loaded, and
   no placeholder/test ID is substituted. This is deliberate: per the
   implementation brief, no Measurement ID should be hardcoded into
   the live site until the real shared ID is provided.

   Once the ID is inserted, every page already includes this file
   (in <head>, before </head>) and nothing else needs to change —
   GA4 page views and all custom lead-tracking events (phone_click,
   email_click, lead_form_submit, callback_request — see script.js)
   will start reporting automatically, all carrying site_id so they
   can be filtered/segmented in the shared property.
   ------------------------------------------------------------------ */
window.GA4_MEASUREMENT_ID = ""; // <-- insert shared GA4 Measurement ID here, e.g. "G-XXXXXXXXXX"
window.GA4_SITE_ID = "derby_pest_control";

(function () {
  if (!window.GA4_MEASUREMENT_ID) return;      // nothing configured yet — stay inert
  if (window.__ga4Initialized) return;         // never install twice on one page
  window.__ga4Initialized = true;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('js', new Date());

  // Register site_id as a default parameter so it is attached to
  // every event sent from this page, automatic page_views included,
  // without having to repeat it in every gtag('event', ...) call.
  gtag('set', { site_id: window.GA4_SITE_ID });

  gtag('config', window.GA4_MEASUREMENT_ID, {
    send_page_view: true
  });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + window.GA4_MEASUREMENT_ID;
  document.head.appendChild(s);
})();

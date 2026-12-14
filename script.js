/* ------------------------------------------------------------------
   GA4 lead-tracking helper
   ------------------------------------------------------------------
   Fires a GA4 event only if analytics-config.js has loaded gtag
   (i.e. a real Measurement ID has been set). No-ops silently
   otherwise, so this file behaves identically whether or not GA4 is
   configured yet. Never pass names, emails, phone numbers or message
   content in `extraParams` — only page/link identifiers.
   ------------------------------------------------------------------ */
function gaEvent(name, extraParams) {
  if (typeof window.gtag !== 'function') return;
  var params = {
    site_id: window.GA4_SITE_ID || 'derby_pest_control',
    page_location: window.location.href,
    page_title: document.title
  };
  for (var k in extraParams) { params[k] = extraParams[k]; }
  window.gtag('event', name, params);
}

function currentFormId() {
  var p = window.location.pathname.replace(/^\/|\/$/g, '');
  return p === '' ? 'home' : p;
}

document.querySelectorAll('.leadForm').forEach(function(f){
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var form = this;
    var btn = form.querySelector('.form-submit');
    var originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending...';
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function(response){
      if (response.ok) {
        btn.textContent = "Thanks, we'll call you shortly!";
        btn.style.background = 'var(--green-deep)';
        form.reset();
        // Fire only on confirmed success, never on click alone, and
        // never with the submitted name/phone/postcode/message.
        var formId = currentFormId();
        gaEvent('lead_form_submit', { form_id: formId });
        // This site's only form is the "request a callback" form, so
        // a successful submission is also a callback request.
        gaEvent('callback_request', { form_id: formId });
      } else {
        btn.textContent = 'Something went wrong, please call us instead';
        btn.disabled = false;
      }
    }).catch(function(){
      btn.textContent = 'Something went wrong, please call us instead';
      btn.disabled = false;
    });
  });
});

/* Telephone click tracking — delegated, so it covers every tel: link
   on the page (header, footer, sticky buttons, contact sections,
   mobile nav, hero CTAs) without needing each one tagged by hand. */
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a[href^="tel:"]');
  if (!a) return;
  gaEvent('phone_click', { link_url: a.getAttribute('href') });
});

/* Email click tracking — delegated the same way. No email address is
   sent as an event parameter, only the fact that a mailto: link was
   clicked. */
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
  if (!a) return;
  gaEvent('email_click', {});
});

var mobileToggle = document.getElementById('mobileToggle');
var navLinks = document.getElementById('navLinks');
if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', function(){
    var isOpen = navLinks.classList.toggle('nav-open');
    mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  document.addEventListener('click', function(e){
    if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
      navLinks.classList.remove('nav-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
  });
}
/* ==========================================================================
   CONTACT.JS
   Client-side only contact form: validates fields, then opens WhatsApp
   with a pre-filled message. No backend, no page reload, nothing stored.
   ========================================================================== */

(function () {
  "use strict";

  var WHATSAPP_NUMBER = "2349048212027";

  var form = document.getElementById("quote-form");
  if (!form) return;

  var fields = {
    name: form.querySelector("#full-name"),
    phone: form.querySelector("#phone"),
    email: form.querySelector("#email"),
    service: form.querySelector("#service"),
    message: form.querySelector("#message")
  };

  function setError(fieldWrap, show) {
    fieldWrap.closest(".form-group").classList.toggle("invalid", show);
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isValidPhone(value) {
    return /^[0-9+()\-\s]{7,20}$/.test(value);
  }

  function validate() {
    var valid = true;

    if (!fields.name.value.trim()) { setError(fields.name, true); valid = false; }
    else { setError(fields.name, false); }

    if (!isValidPhone(fields.phone.value.trim())) { setError(fields.phone, true); valid = false; }
    else { setError(fields.phone, false); }

    if (!isValidEmail(fields.email.value.trim())) { setError(fields.email, true); valid = false; }
    else { setError(fields.email, false); }

    if (!fields.service.value) { setError(fields.service, true); valid = false; }
    else { setError(fields.service, false); }

    if (!fields.message.value.trim()) { setError(fields.message, true); valid = false; }
    else { setError(fields.message, false); }

    return valid;
  }

  function buildWhatsAppMessage() {
    var lines = [
      "Hello Cinta Prints Nigeria Ltd,",
      "",
      "I would like to request a quotation.",
      "",
      "Name: " + fields.name.value.trim(),
      "Phone: " + fields.phone.value.trim(),
      "Email: " + fields.email.value.trim(),
      "Service Needed: " + fields.service.value,
      "Message: " + fields.message.value.trim(),
      "",
      "Sent from the Cinta Prints website."
    ];
    return lines.join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validate()) {
      var firstInvalid = form.querySelector(".form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var message = buildWhatsAppMessage();
    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

    /* Behaves like a mailto: link — opens WhatsApp (app on mobile, Web on desktop) */
    window.open(url, "_blank", "noopener");
  });

  /* Clear error state as the user types/selects */
  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener("input", function () {
      setError(fields[key], false);
    });
    fields[key].addEventListener("change", function () {
      setError(fields[key], false);
    });
  });
})();

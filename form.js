(function () {
  // every form[data-w3f] on the page (the /guides/ page has one per free guide; other pages have one)
  Array.prototype.forEach.call(document.querySelectorAll("form[data-w3f]"), setup);
  function setup(form) {
  var btn = form.querySelector("button[type=submit]");
  var err = form.querySelector(".fp-error");
  var label = btn.textContent;
  var fields = form.elements;
  if (fields.source_page && fields.source_page.value === "contact" && fields.phone && fields.sms_consent) {
    if (!fields.reply_method) {
      var group = fields.phone.closest(".fp-field");
      group.dataset.hali = "Email is fine. Add a number for a call or text.";
      group.querySelector("label").textContent = "Phone (optional)";
      group.insertAdjacentHTML("beforebegin", [
        '<input type="hidden" name="request_id"><input type="hidden" name="offer" value="assessment">',
        '<div class="fp-field"><label for="county">Business location</label><select id="county" name="county" required><option value="">Choose a county</option><option>Brunswick, NC</option><option>Horry, SC</option><option>Other</option><option>Existing service request</option></select></div>',
        '<div class="fp-field"><label for="town">Town</label><input id="town" name="town" autocomplete="address-level2" required></div>',
        '<div class="fp-field"><label for="reply_method">How should we reply?</label><select id="reply_method" name="reply_method"><option value="email">Email</option><option value="call">Call me</option></select></div>'
      ].join(""));
    }
    if (window.crypto && window.crypto.randomUUID) fields.request_id.value = window.crypto.randomUUID();
    if (new URLSearchParams(window.location.search).get("offer") === "ai-visibility") {
      fields.offer.value = "ai-visibility";
      fields.subject.value = "AI Visibility check request";
      label = btn.textContent = "Request my free visibility check";
    }
    function syncPhone() { fields.phone.required = fields.reply_method.value === "call" || fields.sms_consent.checked; }
    form.addEventListener("change", syncPhone);
    syncPhone();
  }

  function fail() {
    err.hidden = false;
    err.focus();
    btn.disabled = false;
    btn.textContent = label;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (btn.disabled || !form.reportValidity()) return;
    err.hidden = true;
    btn.disabled = true;
    btn.textContent = "Sending...";
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; }); })
      .then(function (res) {
        if (res.ok && res.body.success === true) { window.location.href = form.getAttribute("data-thanks"); }
        else { fail(); }
      })
      .catch(fail);
  });
  }
})();

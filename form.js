/* Harmony AI request forms: sends the form to Web3Forms (which emails harmony@harmonyaiconsulting.com), then goes to the thank-you page.
   If JavaScript is off, the form still posts to Web3Forms normally. The access key is public by design: it can only email this inbox. */
(function () {
  // every form[data-w3f] on the page (the /guides/ page has one per free guide; other pages have one)
  Array.prototype.forEach.call(document.querySelectorAll("form[data-w3f]"), setup);
  function setup(form) {
  var btn = form.querySelector("button[type=submit]");
  var err = form.querySelector(".fp-error");
  var label = btn.textContent;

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

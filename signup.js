/* Email list signup (Dec 15, 2026). Adds one small gold "local AI tips" box above the footer on pages that
   load this file. Sends to the same Web3Forms inbox as the other site forms, subject "Email list signup",
   so Hali can add the address to the marketing list. Email only, explicit opt-in, no phone asked. */
(function () {
  var footer = document.querySelector("footer");
  if (!footer || document.getElementById("hai-signup")) return;
  var box = document.createElement("section");
  box.id = "hai-signup";
  box.setAttribute("aria-labelledby", "hai-signup-h");
  box.innerHTML =
    '<style>#hai-signup{max-width:1100px;margin:40px auto 0;padding:0 24px}#hai-signup .in{border:1px solid rgba(255,209,102,.45);border-radius:20px;padding:22px 24px;background:linear-gradient(180deg,rgba(255,209,102,.08),rgba(255,255,255,.02))}' +
    '#hai-signup h2{margin:0 0 6px;font:700 clamp(22px,3vw,28px)/1.15 "Space Grotesk","Segoe UI",system-ui,sans-serif;color:#f5f4fa}#hai-signup p{margin:0 0 12px;color:#c9c5dc;font-size:17px}' +
    '#hai-signup form{display:flex;flex-wrap:wrap;gap:10px}#hai-signup input[type=email]{flex:1 1 240px;min-height:50px;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.06);color:#f5f4fa;font:inherit}' +
    '#hai-signup button{min-height:50px;padding:0 24px;border:0;border-radius:999px;background:linear-gradient(180deg,#ffd166,#d4af37);color:#1a1405;font:700 17px/1 inherit;cursor:pointer}' +
    '#hai-signup .fine{font-size:15px;margin:10px 0 0}#hai-signup .done{color:#ffd166;font-weight:700;margin:0}</style>' +
    '<div class="in"><h2 id="hai-signup-h">Local AI tips, now and then</h2>' +
    '<p>What I see working for Brunswick County and Horry County businesses: AI search, missed calls, reviews. Short and useful.</p>' +
    '<form action="https://api.web3forms.com/submit" method="POST">' +
    '<input type="hidden" name="access_key" value="36f72423-3c07-497b-bf8d-ca6165550dc8">' +
    '<input type="hidden" name="subject" value="Email list signup"><input type="hidden" name="from_name" value="Harmony AI website">' +
    '<input type="hidden" name="source_page" value="signup"><input type="hidden" name="page" value="">' +
    '<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">' +
    '<label for="hai-signup-email" style="position:absolute;left:-9999px">Email address</label>' +
    '<input id="hai-signup-email" name="email" type="email" autocomplete="email" placeholder="you@yourbusiness.com" required>' +
    '<button type="submit">Send me tips</button></form>' +
    '<p class="fine">By signing up you agree to get emails from Harmony AI. Unsubscribe any time.</p></div>';
  footer.parentNode.insertBefore(box, footer);
  var form = box.querySelector("form"), btn = form.querySelector("button");
  form.elements.page.value = location.pathname;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (btn.disabled || !form.reportValidity()) return;
    btn.disabled = true; btn.textContent = "Sending...";
    var data = {}; new FormData(form).forEach(function (v, k) { data[k] = v; });
    fetch(form.action, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success === true; }); })
      .then(function (ok) {
        if (ok) { form.outerHTML = '<p class="done">You\'re on the list. Thank you.</p>'; }
        else { btn.disabled = false; btn.textContent = "Try again"; }
      })
      .catch(function () { btn.disabled = false; btn.textContent = "Try again"; });
  });
})();

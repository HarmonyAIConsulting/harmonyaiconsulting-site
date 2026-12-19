(function () {
  var footer = document.querySelector("footer.foot") || document.querySelector("body > footer") || Array.from(document.querySelectorAll("footer")).pop();
  if (!footer || document.getElementById("hai-signup")) return;
  var box = document.createElement("section");
  box.id = "hai-signup";
  box.setAttribute("aria-labelledby", "hai-signup-h");
  box.innerHTML =
    '<style>#hai-signup{max-width:1100px;margin:40px auto 0;padding:0 24px}#hai-signup .hai-panel{border:1px solid rgba(255,209,102,.45);border-radius:20px;padding:22px 24px;background:linear-gradient(180deg,rgba(255,209,102,.08),rgba(255,255,255,.02))}' +
    '#hai-signup h2{margin:0 0 6px;font:700 clamp(22px,3vw,28px)/1.15 "Space Grotesk","Segoe UI",system-ui,sans-serif;color:#f5f4fa}#hai-signup p{margin:0 0 12px;color:#c9c5dc;font-size:17px}' +
    '#hai-signup form{display:flex;flex-wrap:wrap;gap:10px}#hai-signup input[type=email],#hai-signup input[type=text],#hai-signup input[type=tel]{min-width:0;box-sizing:border-box;flex:1 1 240px;min-height:50px;padding:10px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.06);color:#f5f4fa;font:inherit}' +
    '#hai-signup button{min-height:50px;padding:0 24px;border:0;border-radius:999px;background:linear-gradient(180deg,#ffd166,#d4af37);color:#1a1405;font:700 17px/1.2 system-ui;cursor:pointer}' +
    '#hai-signup .fine{font-size:15px;margin:10px 0 0}#hai-signup .done{color:#ffd166;font-weight:700;margin:0}</style>' +
    '<div class="hai-panel"><h2 id="hai-signup-h">Local AI tips for your business</h2>' +
    '<p>Get occasional emails from Harmony AI on how to show up in local searches, follow up on missed calls and earn more reviews in Brunswick and Horry counties.</p>' +
    '<form action="https://api.web3forms.com/submit" method="POST">' +
    '<input type="hidden" name="access_key" value="36f72423-3c07-497b-bf8d-ca6165550dc8">' +
    '<input type="hidden" name="subject" value="Email list signup"><input type="hidden" name="from_name" value="Harmony AI website">' +
    '<input type="hidden" name="newsletter_consent" value="Yes, Harmony AI email tips"><input type="hidden" name="source_page" value="signup"><input type="hidden" name="page" value="">' +
    '<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">' +
    '<label for="hai-signup-email" style="position:absolute;left:-9999px">Email address</label>' +
    '<label for="hai-signup-name" style="position:absolute;left:-9999px">First name</label>' +
    '<input id="hai-signup-name" name="name" type="text" autocomplete="given-name" placeholder="First name" required>' +
    '<input id="hai-signup-email" name="email" type="email" autocomplete="email" placeholder="you@yourbusiness.com" required>' +
    '<label for="hai-signup-phone" style="position:absolute;left:-9999px">Phone number</label>' +
    '<input id="hai-signup-phone" name="phone" type="tel" autocomplete="tel" placeholder="Phone (555) 555-5555" required>' +
    '<button type="submit">Send me tips</button></form>' +
    '<p class="fine">By selecting Send me tips, you agree to receive marketing emails from Harmony AI. I only call or text if you ask. Unsubscribe anytime. <a href="/privacy-policy/" style="color:#ffd166;text-decoration:underline">Privacy policy</a></p></div>';
  footer.parentNode.insertBefore(box, footer);
  var form = box.querySelector("form"), btn = form.querySelector("button");
  form.elements.page.value = location.pathname;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (btn.disabled || !form.reportValidity()) return;
    btn.disabled = true; btn.textContent = "Sending...";
    var data = {}; new FormData(form).forEach(function (v, k) { data[k] = v; });
    fetch(form.action, { referrerPolicy: "strict-origin", method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success === true; }); })
      .then(function (ok) {
        if (ok) { box.querySelector(".fine").hidden = true; form.outerHTML = '<p class="done" role="status">Thank you. Your signup request is in.</p>'; }
        else { btn.disabled = false; btn.textContent = "Try again"; }
      })
      .catch(function () { btn.disabled = false; btn.textContent = "Try again"; });
  });
})();

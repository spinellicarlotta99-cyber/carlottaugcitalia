/* Banner cookie condiviso da tutte le pagine: <script src="/cookie-consent.js"></script> prima di </body>.
   Sta fuori da /assets perché lì la cache è "immutable" per un anno.
   Categorie: tecnici (sempre attivi: preferenze, dati del form salvati nel browser) e marketing (Meta Pixel).
   La scelta si salva nel browser per 6 mesi, poi il banner ricompare.
   API per le pagine:
     uluConsent.marketing()     -> true solo se la persona ha accettato i cookie di marketing
     uluConsent.onMarketing(fn) -> esegue fn subito se c'è il consenso, altrimenti appena lo dà
     uluConsent.open()          -> riapre le preferenze (lo fa anche ogni link con data-cookie-prefs o href="#cookie-preferenze") */
(function () {
  if (window.uluConsent) return;
  var KEY = "ulu_consent", MAX_AGE = 1000 * 60 * 60 * 24 * 182, VERSION = 1;
  var en = /^en/i.test(document.documentElement.lang || "");
  var T = en ? {
    title: "Cookies on this site",
    text: "We use technical cookies to make the site work. With your consent we also use marketing cookies (Meta Pixel) to measure our ads and show you relevant content. Closing this banner keeps only the technical cookies.",
    policy: "Privacy and cookie policy", accept: "Accept all", reject: "Reject", custom: "Customize", save: "Save choices",
    tech: "Technical", techD: "Needed for the site to work. Always active.", mkt: "Marketing", mktD: "Meta Pixel: measures visits from our ads and enables retargeting.",
    close: "Close: technical cookies only", on: "Always on"
  } : {
    title: "Questo sito usa i cookie",
    text: "Usiamo cookie tecnici per far funzionare il sito. Solo con il tuo consenso usiamo anche cookie di marketing (Meta Pixel) per misurare le nostre pubblicità e mostrarti contenuti in linea con i tuoi interessi. Chiudendo il banner restano attivi solo i cookie tecnici.",
    policy: "Informativa privacy e cookie", accept: "Accetta tutti", reject: "Rifiuta", custom: "Personalizza", save: "Salva le scelte",
    tech: "Tecnici", techD: "Servono al funzionamento del sito. Sempre attivi.", mkt: "Marketing", mktD: "Meta Pixel: misura le visite che arrivano dalle pubblicità e permette il retargeting.",
    close: "Chiudi: solo cookie tecnici", on: "Sempre attivi"
  };

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || "null");
      if (c && c.v === VERSION && Date.now() - c.t < MAX_AGE) return c;
    } catch (e) {}
    return null;
  }
  var state = read(), waiting = [];

  function dropMarketing() {
    // revoca: via i cookie del Pixel e il click id salvato da /corso
    var host = location.hostname.replace(/^www\./, "");
    ["_fbp", "_fbc"].forEach(function (n) {
      ["", ";domain=" + host, ";domain=." + host].forEach(function (d) {
        document.cookie = n + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/" + d;
      });
    });
    try { localStorage.removeItem("ulu_fbc"); } catch (e) {}
  }

  function save(marketing) {
    var had = !!(state && state.m);
    state = { v: VERSION, m: !!marketing, t: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    hide();
    if (state.m) { var q = waiting; waiting = []; q.forEach(run); }
    else if (had) { dropMarketing(); location.reload(); } // il Pixel era già caricato: si ricarica senza
  }
  function run(fn) { try { fn(); } catch (e) {} }

  var css =
    ".ulc{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin:0 auto;background:#fff;color:#0b0b0b;" +
    "border:2px solid #0b0b0b;border-radius:18px;box-shadow:6px 6px 0 #0b0b0b;padding:20px 20px 18px;font:500 14px/1.5 Montserrat,'Helvetica Neue',Arial,sans-serif;text-align:left}" +
    ".ulc[hidden]{display:none}.ulc *{box-sizing:border-box;font-family:inherit}" +
    ".ulc h2{margin:0 36px 6px 0;font-size:16px;font-weight:800;letter-spacing:-.01em;line-height:1.3;color:#0b0b0b}" +
    ".ulc p{margin:0 0 10px;color:#3a3a3a}.ulc a{color:#0b0b0b;font-weight:700;text-decoration:underline;text-underline-offset:2px}" +
    ".ulc-x{position:absolute;top:12px;right:12px;width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:#0b0b0b;font-size:22px;line-height:1;cursor:pointer}" +
    ".ulc-x:hover{background:#fff4fa}" +
    ".ulc-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}" +
    ".ulc-b{flex:1 1 140px;min-height:44px;padding:10px 16px;border:2px solid #0b0b0b;border-radius:999px;background:#fff;color:#0b0b0b;font-size:14px;font-weight:800;cursor:pointer}" +
    ".ulc-b.pri{background:#0b0b0b;color:#fff}.ulc-b:hover{background:#fcbce1;color:#0b0b0b}" +
    ".ulc-b:focus-visible,.ulc-x:focus-visible,.ulc input:focus-visible+span{outline:3px solid #f58ec3;outline-offset:2px}" +
    ".ulc-lnk{background:none;border:0;padding:0;font-size:13px;font-weight:700;text-decoration:underline;text-underline-offset:2px;color:#0b0b0b;cursor:pointer;margin-left:12px}" +
    ".ulc-opts{margin-top:12px;border-top:2px dashed rgba(11,11,11,.16)}.ulc-opts[hidden]{display:none}" +
    ".ulc-o{display:flex;align-items:center;gap:14px;padding:12px 0;border-bottom:2px dashed rgba(11,11,11,.16)}" +
    ".ulc-o div{flex:1}.ulc-o b{display:block;font-size:14px}.ulc-o small{display:block;font-size:12.5px;color:#4a4a4a;line-height:1.4}" +
    ".ulc-on{font-size:12px;font-weight:700;color:#4a4a4a;white-space:nowrap}" +
    ".ulc-t{position:relative;display:inline-block;flex:0 0 auto}.ulc-t input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}" +
    ".ulc-t span{display:block;width:46px;height:26px;border:2px solid #0b0b0b;border-radius:999px;background:#fff;transition:background .15s}" +
    ".ulc-t span:after{content:'';position:absolute;top:5px;left:5px;width:16px;height:16px;border-radius:50%;background:#0b0b0b;transition:transform .15s}" +
    ".ulc-t input:checked+span{background:#f58ec3}.ulc-t input:checked+span:after{transform:translateX(20px)}" +
    "@media (max-width:480px){.ulc{left:10px;right:10px;bottom:10px;padding:18px 16px 16px;box-shadow:4px 4px 0 #0b0b0b}}" +
    "@media (prefers-reduced-motion:reduce){.ulc-t span,.ulc-t span:after{transition:none}}";

  var box, opts, mkt;
  function build() {
    if (box) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    box = document.createElement("div");
    box.className = "ulc"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "false"); box.setAttribute("aria-labelledby", "ulc-h");
    box.innerHTML =
      '<button type="button" class="ulc-x" aria-label="' + T.close + '">&times;</button>' +
      '<h2 id="ulc-h">' + T.title + '</h2>' +
      '<p>' + T.text + ' <a href="/privacy/#cookie">' + T.policy + '</a></p>' +
      '<div class="ulc-opts" hidden>' +
        '<div class="ulc-o"><div><b>' + T.tech + '</b><small>' + T.techD + '</small></div><span class="ulc-on">' + T.on + '</span></div>' +
        '<label class="ulc-o"><div><b>' + T.mkt + '</b><small>' + T.mktD + '</small></div><span class="ulc-t"><input type="checkbox" role="switch" aria-label="' + T.mkt + '"><span></span></span></label>' +
      '</div>' +
      '<div class="ulc-row"><button type="button" class="ulc-b" data-a="reject">' + T.reject + '</button>' +
      '<button type="button" class="ulc-b pri" data-a="accept">' + T.accept + '</button></div>' +
      '<div style="margin-top:10px;text-align:center"><button type="button" class="ulc-lnk" data-a="custom" style="margin:0">' + T.custom + '</button></div>';
    document.body.appendChild(box);
    opts = box.querySelector(".ulc-opts"); mkt = box.querySelector(".ulc-opts input");
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("ulc-x")) return save(false);
      var a = b.getAttribute("data-a");
      if (a === "accept") save(true);
      else if (a === "reject") save(false);
      else if (a === "custom") {
        if (opts.hidden) { opts.hidden = false; b.textContent = T.save; b.setAttribute("data-a", "save"); mkt.focus(); }
      } else if (a === "save") save(mkt.checked);
    });
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") save(false); });
  }
  function show(custom) {
    build();
    mkt.checked = !!(state && state.m);
    var c = box.querySelector('[data-a="custom"],[data-a="save"]');
    opts.hidden = !custom;
    c.textContent = custom ? T.save : T.custom; c.setAttribute("data-a", custom ? "save" : "custom");
    box.hidden = false;
    var f = box.querySelector(custom ? ".ulc-opts input" : '[data-a="accept"]'); if (f && custom) f.focus();
  }
  function hide() { if (box) box.hidden = true; }

  window.uluConsent = {
    marketing: function () { return !!(state && state.m); },
    onMarketing: function (fn) { if (state && state.m) run(fn); else waiting.push(fn); },
    open: function () { show(true); }
  };

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('[data-cookie-prefs],a[href="#cookie-preferenze"]');
    if (a) { e.preventDefault(); show(true); }
  });
  function init() { if (!state) show(false); }
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
})();

/* ============================================================================
   GATI LABOUR MARKET INTELLIGENCE TOOLS - page behaviour
   Builds the pathway strip, tool rows and footer links from tools.js, runs
   the splash loader, the mobile menu, scroll reveals and back-to-top.
   ============================================================================ */
(function () {
  var TOOLS = window.GATI_TOOLS || [];

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function num(i) { return (i + 1 < 10 ? "0" : "") + (i + 1); }
  function isSoon(t) { return t.status === "soon" || !t.url; }

  var ICONS = {
    bars:   '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.1c2.7.3 4.5 2.4 4.5 5.4"/>',
    globe:  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9M12 3c-2.6 2.6-3.8 5.6-3.8 9s1.2 6.4 3.8 9"/>',
    pin:    '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
    news:   '<path d="M4 5h13v14H6a2 2 0 0 1-2-2V5z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M7.5 9h6M7.5 12.5h6M7.5 16h4"/>'
  };
  var STATUS = {
    live:     ["status-live", "Updated every weekday"],
    snapshot: ["status-snapshot", "Dated snapshot"],
    official: ["status-official", "Official and published sources"],
    beta:     ["status-beta", "Beta, in testing"],
    soon:     ["status-soon", "In development"]
  };
  var EXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';

  /* sub-rows for a tool that comes in several versions (for example by data source) */
  function versionsHtml(t) {
    if (!t.versions || !t.versions.length) return "";
    return '<div class="versions"><span class="ver-head">Versions</span><ol>' +
      t.versions.map(function (v) {
        var vs = !v.url || v.status === "soon";
        var vst = STATUS[vs ? "soon" : v.status] || STATUS.official;
        var go = vs
          ? '<span class="ver-go ver-soon" aria-disabled="true">Coming soon</span>'
          : '<a class="ver-go" href="' + esc(v.url) + '" target="_blank" rel="noopener" ' +
              'aria-label="Open the ' + esc(v.name) + ' version of the ' + esc(t.title) + ' in a new tab">Open ' + EXT + '</a>';
        return '<li class="ver' + (vs ? " is-soon" : "") + '">' +
          '<div class="ver-main"><b>' + esc(v.name) + '</b><span>' + esc(v.note) + '</span></div>' +
          '<span class="status ' + vst[0] + '">' + vst[1] + '</span>' + go + '</li>';
      }).join("") + '</ol></div>';
  }

  /* ---- pathway strip ---- */
  var pw = document.getElementById("pathway");
  if (pw) {
    pw.style.setProperty("--n", TOOLS.length || 1);
    pw.innerHTML = TOOLS.map(function (t, i) {
      return '<a href="#tool-' + esc(t.id) + '"' + (isSoon(t) ? ' class="is-soon"' : "") + '>' +
        '<span class="pw-n">' + num(i) + (isSoon(t) ? ' <span class="pw-tag">Coming soon</span>' : "") + '</span>' +
        '<span class="pw-l">' + esc(t.lens) + '</span>' +
        '<span class="pw-q">' + esc(t.question) + '</span></a>';
    }).join("");
  }

  /* ---- tool rows ---- */
  var list = document.getElementById("tool-list");
  if (list) list.innerHTML = TOOLS.map(function (t, i) {
    var soon = isSoon(t);
    var st = STATUS[soon ? "soon" : t.status] || STATUS.official;
    var facts = (t.facts || []).map(function (f) {
      return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
    }).join("");
    var title = soon ? esc(t.title)
      : '<a href="' + esc(t.url) + '" target="_blank" rel="noopener">' + esc(t.title) + '</a>';
    var multi = t.versions && t.versions.length;
    var action = multi ? "" : soon
      ? '<span class="btn btn-soon tool-go" aria-disabled="true">' + CLOCK + 'Coming soon</span>'
      : '<a class="btn btn-teal tool-go" href="' + esc(t.url) + '" target="_blank" rel="noopener" ' +
          'aria-label="Open ' + esc(t.title) + ' in a new tab">Open tool ' + EXT + '</a>';
    return '<li class="tool reveal' + (soon ? " is-soon" : "") + '" id="tool-' + esc(t.id) + '">' +
      '<div class="tool-ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[t.icon] || ICONS.bars) + '</svg></div>' +
      '<div>' +
        '<div class="tool-lens">' + num(i) + ' ' + esc(t.lens) + ' <span>' + esc(t.question) + '</span></div>' +
        '<h3>' + title + '</h3>' +
        '<p>' + esc(t.summary) + '</p>' +
      '</div>' +
      '<dl class="facts">' + facts +
        (multi ? "" : '<div><dt>Status</dt><dd><span class="status ' + st[0] + '">' + st[1] + '</span></dd></div>') +
      '</dl>' +
      action +
      versionsHtml(t) +
    '</li>';
  }).join("");

  /* ---- footer tool links ---- */
  var ft = document.getElementById("foot-tools");
  if (ft) ft.innerHTML = TOOLS.map(function (t) {
    return isSoon(t)
      ? '<li><span class="foot-soon">' + esc(t.title) + ' <em>Coming soon</em></span></li>'
      : '<li><a href="' + esc(t.url) + '" target="_blank" rel="noopener">' + esc(t.title) + '</a>' + footVersions(t) + '</li>';
  }).join("");
  function footVersions(t) {
    if (!t.versions || !t.versions.length) return "";
    return '<ul class="foot-sub">' + t.versions.map(function (v) {
      return (!v.url || v.status === "soon")
        ? '<li><span class="foot-soon">' + esc(v.name) + ' <em>Coming soon</em></span></li>'
        : '<li><a href="' + esc(v.url) + '" target="_blank" rel="noopener">' + esc(v.name) + '</a></li>';
    }).join("") + '</ul>';
  }

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---- splash loader ---- */
  var splash = document.getElementById("splash");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seen = document.documentElement.classList.contains("no-splash");
  if (splash && !seen) {
    var LINES = [
      "Mapping where the world needs skilled workers.",
      "Finding the talent ready to go from Indian states.",
      "Tracking where Indian talent already works.",
      "Locating the training infrastructure at home.",
      "Following the policy signals that shape mobility."
    ];
    var DURATION = reduce ? 600 : 3000;
    var STEP = Math.round(DURATION / LINES.length);
    splash.style.setProperty("--splash-ms", DURATION + "ms");
    var lineEl = document.getElementById("sp-line"), li = 0;
    var rot = reduce ? null : setInterval(function () {
      if (li >= LINES.length - 1) return;
      li += 1;
      lineEl.classList.add("fade");
      setTimeout(function () { lineEl.textContent = LINES[li]; lineEl.classList.remove("fade"); }, 300);
    }, STEP);
    var done = false, timer;
    function onKey(e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); hide(); }
    }
    function hide() {
      if (done) return; done = true;
      clearTimeout(timer);
      if (rot) clearInterval(rot);
      document.removeEventListener("keydown", onKey);
      splash.classList.add("gone");
      try { sessionStorage.setItem("gati-hub-splash", "1"); } catch (e) {}
      setTimeout(function () { splash.remove(); }, 700);
    }
    timer = setTimeout(hide, DURATION);
    splash.addEventListener("click", hide);
    document.addEventListener("keydown", onKey);
  } else if (splash) {
    splash.remove();
  }

  /* ---- mobile menu ---- */
  var toggle = document.querySelector(".nav-toggle"), nav = document.getElementById("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !e.target.closest(".site-head")) setMenu(false);
    });
  }

  /* ---- reveal on scroll ---- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- back to top ---- */
  var top = document.getElementById("to-top");
  if (top) {
    window.addEventListener("scroll", function () { top.classList.toggle("show", window.scrollY > 600); }, { passive: true });
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  }
})();

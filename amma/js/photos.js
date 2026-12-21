// Small object photos (no people, no faces) on menu rows (not on Home). Files: img/ui/<name>.webp,
// about 2–10 KB each, loaded lazily and kept by the service worker after the first view.
// Danger and symptom rows keep their red icons on purpose: safety must stand out, not look pretty.
// Sources: Pixabay (free licence), see img/ui/CREDITS.md.
window.MACARE_PHOTOS = (function () {
  var MAP = [["#week/", "week"], ["#journey", "week"], ["#kicks", "kicks"], ["#quick", "quick"], ["#learn/scans", "scans"], ["#learn/tablets", "tabs"],
    ["#bag", "bag"], ["#plan", "plan"], ["#card", "card"], ["#diet", "food"], ["#reminders", "rem"], ["#link", "link"], ["#born", "born"],
    ["#learn/postpartum", "after"], ["#pphelp", "after"], ["#learn/prepregnancy", "before"], ["#learn/complications", "cx"], ["#fp", "fp"], ["#contractions", "clock"], ["#learn/exercises", "ex"]];
  function pick(href) {
    if (!href || href.indexOf("#card/") === 0 || href.indexOf("#plan/") === 0) return "";
    for (var i = 0; i < MAP.length; i++) { var k = MAP[i][0]; if (k.slice(-1) === "/" ? href.indexOf(k) === 0 : href === k) return MAP[i][1]; }
    return "";
  }
  function img(name) { var i = document.createElement("img"); i.src = "img/ui/" + name + ".webp"; i.alt = ""; i.loading = "lazy"; i.decoding = "async"; i.onerror = function () { i.remove(); }; return i; }
  function apply(root) {
    if (!root || root.querySelector(".home")) return; // Home keeps its icons (Mohamed, 2026-12-21)
    root.querySelectorAll("a.card.row, a.focusmain").forEach(function (a) {
      var n = pick(a.getAttribute("href")); if (!n || a.classList.contains("hasph")) return;
      var ic = a.querySelector(":scope > svg.ic, :scope > .toolic"); if (!ic || (ic.classList && ic.classList.contains("red"))) return;
      var s = document.createElement("span"); s.className = "rowph"; s.appendChild(img(n)); a.replaceChild(s, ic); a.classList.add("hasph");
    });
    root.querySelectorAll("a.qa").forEach(function (a) {
      var n = pick(a.getAttribute("href")); if (!n || a.classList.contains("danger") || a.classList.contains("hasph")) return;
      var q = a.querySelector(".qaic"); if (!q) return;
      q.innerHTML = ""; q.appendChild(img(n)); a.classList.add("hasph");
    });
  }
  return { apply: apply };
})();

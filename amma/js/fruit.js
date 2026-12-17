// Small drawings of the fruit or vegetable that matches the baby's size each week.
// Simple shapes only (no faces, no people). Each drawing is built from a few SVG paths, so it costs no data.
(function () {
  function round(c1, c2, leaf, extra) {
    return '<defs><radialGradient id="fg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></radialGradient></defs>' +
      '<circle cx="50" cy="56" r="34" fill="url(#fg)"/>' + (extra || "") +
      (leaf ? '<path d="M50 23c0-6 3-10 3-10" stroke="#6B4F2A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M53 20c8-8 18-6 20-4-6 7-15 8-20 4z" fill="#6DB35A"/>' : "") +
      '<ellipse cx="38" cy="42" rx="8" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 38 42)"/>';
  }
  function oval(c1, c2, rot, leaf) {
    return '<defs><radialGradient id="fg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></radialGradient></defs>' +
      '<g transform="rotate(' + rot + ' 50 54)"><ellipse cx="50" cy="56" rx="24" ry="36" fill="url(#fg)"/>' +
      (leaf ? '<path d="M50 21c0-5 2-8 2-8" stroke="#6B4F2A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M52 18c7-7 15-5 17-3-5 6-13 7-17 3z" fill="#6DB35A"/>' : "") +
      '<ellipse cx="41" cy="40" rx="5" ry="9" fill="#fff" opacity=".35"/></g>';
  }
  function long(c1, c2, curve, top) {
    return '<defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c1 + '"/></linearGradient></defs>' +
      (curve ? '<path d="M20 30c10 40 40 58 66 50 4-1 4-6 0-7-24 4-46-14-56-46-2-5-11-3-10 3z" fill="url(#fg)"/><path d="M18 30l-4-8 8-2 2 7z" fill="#6B5A2A"/>'
             : '<g transform="rotate(-35 50 50)"><path d="M50 10c12 0 16 16 16 40s-6 42-16 42-16-18-16-42 4-40 16-40z" fill="url(#fg)"/>' +
               (top === "carrot" ? '<path d="M50 12c-4-8-10-10-14-8M50 12c0-8 2-12 6-12M50 12c4-6 10-8 14-6" stroke="#4E9A3A" stroke-width="4" fill="none" stroke-linecap="round"/>' :
                top === "brinjal" ? '<path d="M38 18c4-8 20-8 24 0l-6 4-6-4-6 4z" fill="#4E8A3A"/>' : "") +
               '<ellipse cx="44" cy="34" rx="4" ry="12" fill="#fff" opacity=".3"/></g>');
  }
  function papaya() {
    return '<g transform="rotate(-24 50 52)"><path d="M50 8c-17 0-25 18-25 42s10 46 25 46 25-22 25-46S67 8 50 8z" fill="#8DBF4A"/>' +
      '<path d="M50 12c-14 0-21 16-21 38s9 42 21 42 21-20 21-42S64 12 50 12z" fill="#FF8A4C"/><path d="M50 32c-6 0-9 8-9 19s4 22 9 22 9-11 9-22-3-19-9-19z" fill="#FFD3A3"/>' +
      '<g fill="#2A1A14"><circle cx="47" cy="42" r="2"/><circle cx="53" cy="40" r="2"/><circle cx="48" cy="50" r="2"/><circle cx="54" cy="48" r="2"/><circle cx="47" cy="58" r="2"/><circle cx="53" cy="57" r="2"/><circle cx="50" cy="65" r="2"/></g></g>';
  }
  function corn() {
    var k = ""; for (var y = 24; y < 80; y += 7) for (var x = 42; x < 60; x += 6) k += '<circle cx="' + x + '" cy="' + y + '" r="2.8" fill="#FFD54A"/>';
    return '<g transform="rotate(-20 50 50)"><path d="M50 14c10 0 14 20 14 38s-4 34-14 34-14-16-14-34 4-38 14-38z" fill="#F7C531"/>' + k +
      '<path d="M50 90C30 84 24 60 30 40c6 20 12 34 20 50zM50 90c20-6 26-30 20-50-6 20-12 34-20 50z" fill="#7CB342"/></g>';
  }
  function leafy(c1, c2, cream) {
    return '<circle cx="50" cy="56" r="32" fill="' + c1 + '"/>' + (cream ? '<g fill="#FFF6DD"><circle cx="40" cy="48" r="10"/><circle cx="56" cy="44" r="11"/><circle cx="50" cy="58" r="11"/><circle cx="62" cy="58" r="8"/><circle cx="38" cy="62" r="8"/></g>' :
      '<path d="M50 26c-16 6-20 26-12 40M50 26c16 6 20 26 12 40M50 26v52" stroke="' + c2 + '" stroke-width="3" fill="none"/>') +
      '<path d="M20 62c4-16 16-22 30-20-12 6-20 14-30 20zM80 62c-4-16-16-22-30-20 12 6 20 14 30 20z" fill="' + c2 + '"/>';
  }
  function striped(c1, c2, ribs) {
    var s = ""; for (var i = -2; i <= 2; i++) s += '<path d="M' + (50 + i * 12) + ' 24q' + (i * 8) + ' 32 0 64" stroke="' + c2 + '" stroke-width="' + (ribs ? 2 : 5) + '" fill="none" opacity=".8"/>';
    return '<ellipse cx="50" cy="56" rx="38" ry="32" fill="' + c1 + '"/>' + s + (ribs ? '<path d="M50 24c0-6 4-10 4-10" stroke="#6B4F2A" stroke-width="4" fill="none" stroke-linecap="round"/>' : "") +
      '<ellipse cx="34" cy="44" rx="9" ry="5" fill="#fff" opacity=".3" transform="rotate(-25 34 44)"/>';
  }
  function pineapple() {
    var d = ""; for (var y = 46; y < 88; y += 9) for (var x = 36; x < 66; x += 9) d += '<path d="M' + x + " " + y + 'l4 4 4-4" stroke="#B8860B" stroke-width="1.6" fill="none"/>';
    return '<ellipse cx="50" cy="66" rx="22" ry="27" fill="#F2B632"/>' + d + '<path d="M50 40l-10-24 8 10 2-16 3 16 8-10z" fill="#4E9A3A"/>';
  }
  function seed(c) { return '<ellipse cx="50" cy="55" rx="20" ry="16" fill="' + c + '"/><ellipse cx="44" cy="50" rx="6" ry="3" fill="#fff" opacity=".35"/>'; }

  var W = {
    4: seed("#9C7B4B"), 5: seed("#E9D8A6"), 6: seed("#E8A33D"), 7: round("#3949AB", "#7986CB"), 8: seed("#9C3B3B"),
    9: round("#6A1B9A", "#AB47BC"), 10: oval("#6D3B1F", "#A1662F", 20), 11: round("#7B3F61", "#B0718F", true), 12: round("#7CB342", "#C5E1A5", true),
    13: oval("#F9D423", "#FFF59D", 70, true), 14: round("#9CCC65", "#E6EE9C", true), 15: round("#E53935", "#FF8A80", true), 16: oval("#558B2F", "#9CCC65", 15),
    17: round("#C62828", "#EF5350", true), 18: oval("#8D4E85", "#C48BB8", 60), 19: oval("#FFA726", "#FFE082", 30, true), 20: long("#F9D423", "#FFF59D", true),
    21: long("#FB8C00", "#FFCC80", false, "carrot"), 22: papaya(), 23: round("#FF8A65", "#FFCCBC"), 24: corn(), 25: leafy("#9CCC65", "#7CB342", true),
    26: leafy("#AED581", "#7CB342"), 27: leafy("#81C784", "#4CAF50"), 28: long("#5E35B1", "#9575CD", false, "brinjal"), 29: oval("#E0A35B", "#F6D3A1", 10),
    30: long("#558B2F", "#9CCC65"), 31: round("#795548", "#A1887F"), 32: striped("#FB8C00", "#EF6C00", true), 33: pineapple(), 34: striped("#C5E1A5", "#AED581"),
    35: striped("#DCE775", "#C0CA33"), 36: papaya(), 37: striped("#7CB342", "#558B2F"), 38: striped("#FFA726", "#F57C00", true), 39: striped("#66BB6A", "#2E7D32"), 40: striped("#43A047", "#1B5E20")
  };
  // Drawing grows a little with the weeks, so the baby looks like it is growing.
  window.AMMA_FRUIT = function (week, size) {
    var w = Math.max(4, Math.min(40, week || 4)), body = W[w] || W[40], s = size || 120, k = 0.55 + 0.45 * (w - 4) / 36;
    return '<svg class="fruit" width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(50 54) scale(' + k.toFixed(2) + ') translate(-50 -54)">' + body + "</g></svg>";
  };
  window.AMMA_SPROUT = function (s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true"><path d="M24 78h52l-6 18H30z" fill="#E9A266"/><rect x="20" y="72" width="60" height="10" rx="4" fill="#F2B880"/>' +
      '<path d="M50 72V42" stroke="#4E8A3A" stroke-width="4" stroke-linecap="round"/><path d="M50 56C34 56 26 46 25 34c14 0 23 9 25 22z" fill="#6DB35A"/><path d="M50 46c14-1 22-10 23-22-14 1-22 10-23 22z" fill="#86C96F"/></svg>';
  };
  // Blue water lily (nil manel), used after birth.
  window.AMMA_LILY = function (s) {
    var p = "", b = "";
    [-70, -45, -22, 0, 22, 45, 70].forEach(function (a) { p += '<path d="M50 52C44 36 46 18 50 8c4 10 6 28 0 44z" transform="rotate(' + a + ' 50 52)" fill="url(#lg)"/>'; });
    [-58, -33, -11, 11, 33, 58].forEach(function (a) { b += '<path d="M50 54C42 40 44 24 50 14c6 10 8 26 0 40z" transform="rotate(' + a + ' 50 54)" fill="#7C8FE0" opacity=".7"/>'; });
    return '<svg width="' + s + '" height="' + Math.round(s * .8) + '" viewBox="0 0 100 80" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5B6FD6"/><stop offset="1" stop-color="#B9C6FF"/></linearGradient></defs>' +
      '<ellipse cx="50" cy="64" rx="44" ry="10" fill="#6FBF8F"/>' + b + p + '<circle cx="50" cy="50" r="6" fill="#FFD35A"/></svg>';
  };
})();

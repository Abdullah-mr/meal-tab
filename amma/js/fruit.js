// The fruit or vegetable that matches the baby's size each week, drawn to look real and 3D:
// soft light from the top left, a core shadow, light bouncing back at the lower edge, a glossy
// highlight, a soft shadow on the ground and a skin texture (citrus pores, wrinkles, net, fibres...).
// Everything is vector + SVG filters, so it costs no data and works offline. No faces, no people.
(function () {
  var N = 0;
  function E(cx, cy, rx, ry) { return "M" + (cx - rx) + " " + cy + "a" + rx + " " + ry + " 0 1 0 " + rx * 2 + " 0a" + rx + " " + ry + " 0 1 0 " + -rx * 2 + " 0z"; }
  // skin textures: [type, baseFrequency, octaves, surfaceScale, opacity]
  var TEX = {
    citrus: ["fractalNoise", ".9", 2, 2.2, .55], pore: ["fractalNoise", "2.2", 1, 1.2, .35], smooth: ["fractalNoise", "1.4", 1, .5, .25],
    wrinkle: ["turbulence", ".06 .22", 3, 5, .6], pebble: ["fractalNoise", ".55", 3, 3, .6], fiber: ["turbulence", ".015 .5", 3, 4, .65],
    net: ["turbulence", ".11", 3, 6, .65], bloom: ["fractalNoise", "1.8", 1, .8, .35], bumpy: ["fractalNoise", ".22", 3, 5, .7], leaf: ["turbulence", ".04 .5", 2, 2, .4]
  };
  // One shaded 3D body. d = outline path; c = [light, base, dark]; o = { tex, gloss (0–1), hx, hy (highlight spot), ground: [cx, cy, rx] }
  function body(d, c, o) {
    o = o || {}; var id = "f" + (++N), t = TEX[o.tex || "smooth"], g = o.gloss == null ? .6 : o.gloss;
    var s = '<defs><radialGradient id="' + id + 'b" cx="' + (o.lx || .36) + '" cy="' + (o.ly || .3) + '" r=".78"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".5" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient>' +
      '<radialGradient id="' + id + 'r" cx=".72" cy=".9" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="' + id + 'c"><path d="' + d + '"/></clipPath>' +
      '<filter id="' + id + 't" x="0" y="0" width="100%" height="100%"><feTurbulence type="' + t[0] + '" baseFrequency="' + t[1] + '" numOctaves="' + t[2] + '" seed="' + (N % 7 + 2) + '" result="n"/>' +
      '<feDiffuseLighting in="n" surfaceScale="' + t[3] + '" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="58"/></feDiffuseLighting>' +
      '<feBlend in="SourceGraphic" in2="l" mode="multiply" result="m"/><feComposite in="m" in2="SourceGraphic" operator="arithmetic" k2="' + t[4] + '" k3="' + (1 - t[4]).toFixed(2) + '" result="x"/>' +
      '<feComponentTransfer in="x" result="y"><feFuncR type="linear" slope="1.08"/><feFuncG type="linear" slope="1.08"/><feFuncB type="linear" slope="1.08"/></feComponentTransfer><feComposite in="y" in2="SourceAlpha" operator="in"/></filter>' +
      '<filter id="' + id + 's" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6"/></filter>' +
      '<filter id="' + id + 'h" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.8"/></filter></defs>';
    var gr = o.ground === null ? null : (o.ground || [50, 93, 30]);
    if (gr) s += '<ellipse cx="' + gr[0] + '" cy="' + gr[1] + '" rx="' + gr[2] + '" ry="' + Math.max(3, gr[2] * .16) + '" fill="#1C3A3E" opacity=".22" filter="url(#' + id + 's)"/>';
    s += '<g filter="url(#' + id + 't)"><path d="' + d + '" fill="url(#' + id + 'b)"/><g clip-path="url(#' + id + 'c)">' + (o.inner || "") + "</g></g>" + '<g clip-path="url(#' + id + 'c)">' +
      '<path d="' + d + '" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="7" filter="url(#' + id + 'h)" transform="translate(2.5 3)"/>' +
      '<rect x="0" y="0" width="100" height="100" fill="url(#' + id + 'r)"/></g>';
    if (g > 0) { var hx = o.hx || 38, hy = o.hy || 38; s += '<ellipse cx="' + hx + '" cy="' + hy + '" rx="' + (o.hr || 8) + '" ry="' + (o.hr || 8) * .6 + '" transform="rotate(-35 ' + hx + " " + hy + ')" fill="#fff" opacity="' + (.55 * g) + '" filter="url(#' + id + 'h)"/>' +
      '<ellipse cx="' + (hx - 1) + '" cy="' + (hy - 1) + '" rx="' + (o.hr || 8) * .32 + '" ry="' + (o.hr || 8) * .2 + '" transform="rotate(-35 ' + hx + " " + hy + ')" fill="#fff" opacity="' + (.85 * g) + '"/>'; }
    return s;
  }
  // stems and leaves with their own light
  function stem(x, y, len, bend) { return '<path d="M' + x + " " + y + "q" + (bend || 2) + " " + -len * .6 + " " + (bend || 2) * 1.6 + " " + -len + '" stroke="#5B3F22" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M' + (x + .8) + " " + (y - 1) + "q" + (bend || 2) + " " + -len * .5 + " " + (bend || 2) * 1.4 + " " + -len * .85 + '" stroke="#8A6A45" stroke-width="1" fill="none" stroke-linecap="round"/>'; }
  function leaf(x, y, w, rot, col) {
    var id = "l" + (++N); col = col || ["#9CD27C", "#5FA346", "#3E7A2E"];
    return '<g transform="translate(' + x + " " + y + ") rotate(" + (rot || 0) + ") scale(" + w / 20 + ')"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + col[0] + '"/><stop offset=".6" stop-color="' + col[1] + '"/><stop offset="1" stop-color="' + col[2] + '"/></linearGradient></defs>' +
      '<path d="M0 0c6-9 17-10 22-6-4 9-15 11-22 6z" fill="url(#' + id + ')"/><path d="M1 0c6-3 12-5 19-5.5" stroke="#E6F5D8" stroke-opacity=".7" stroke-width=".9" fill="none"/></g>';
  }
  function crown(x, y, r, col) { var p = ""; for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180; p += '<path d="M' + x + " " + y + "L" + (x + Math.cos(a) * r).toFixed(1) + " " + (y + Math.sin(a) * r * .5).toFixed(1) + '" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round"/>'; } return p + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r * .45 + '" ry="' + r * .25 + '" fill="#000" opacity=".25"/>'; }

  // ---------- shapes ----------
  var APPLE = "M50 30c-6-6-22-7-29 4-8 13-4 35 6 47 7 8 15 10 23 6 8 4 16 2 23-6 10-12 14-34 6-47-7-11-23-10-29-4z";
  var PEAR = "M50 16c-8 0-12 9-13 19-1 7-12 13-12 32 0 16 11 27 25 27s25-11 25-27c0-19-11-25-12-32-1-10-5-19-13-19z";
  var TEAR = "M50 18c-6 6-26 26-26 46 0 16 12 27 26 27s26-11 26-27c0-20-20-40-26-46z";
  var LEMON = "M17 56c4-3 6-12 16-19 12-8 26-8 38 0 10 7 12 16 16 19-4 3-6 12-16 19-12 8-26 8-38 0-10-7-12-16-16-19z";
  var KIDNEY = "M22 52c0-16 16-24 30-20 8 2 8 10 14 10 8 0 12-6 16 2 6 12-6 30-30 30-18 0-30-8-30-22z";
  var MANGO = "M30 30c14-14 42-12 50 10 8 22-6 48-30 50-20 2-32-14-30-30 1-10 6-16 10-30z";
  var BANANA = "M14 34c6 30 34 52 66 46 5-1 6-6 2-8-28 2-50-14-58-42-2-6-12-4-10 4z";
  var CARROT = "M58 14c10 4 12 14 8 22L34 92c-2 3-6 2-6-1l14-68c2-7 9-11 16-9z";
  var SWEETP = "M16 60c4-16 22-26 40-26 18 0 30 8 30 18 0 14-18 24-38 24-18 0-34-4-32-16z";
  var BRINJAL = "M58 26c16 2 24 18 20 38-4 22-20 32-34 28-14-4-18-20-12-36 4-12 8-18 10-22 4-6 9-9 16-8z";
  var BUTTERNUT = "M52 10c8 0 12 6 12 16 0 10-2 16 4 26 6 10 8 16 8 22 0 12-12 20-24 20s-24-8-24-20c0-6 2-12 8-22 6-10 4-16 4-26 0-10 4-16 12-16z";
  var CUCUMBER = "M18 72c-4-6 2-14 12-22 14-11 34-24 46-28 8-3 14 2 10 10-4 8-20 22-36 32-14 9-26 14-32 8z";
  var PAPAYA = "M50 12c-14 0-20 14-22 30-2 14-6 20-6 30 0 14 12 22 28 22s28-8 28-22c0-10-4-16-6-30-2-16-8-30-22-30z";
  var CORN = "M50 12c11 0 15 20 15 38s-4 36-15 36-15-18-15-36 4-38 15-38z";
  var WEDGE = "M14 70c10-30 30-50 70-56 4 0 6 4 4 8L26 84c-6 4-14-4-12-14z";
  function roundish(rx, ry, cy) { return E(50, cy || 56, rx, ry || rx); }

  function citrusNub(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="2.6" ry="1.8" fill="#000" opacity=".18"/>'; }
  function ribs(n, rx, cy, ry, col) { var s = ""; for (var i = 1; i < n; i++) { var x = 50 - rx + (2 * rx * i / n), q = (x - 50) * .45; s += '<path d="M' + (50 + q * .25).toFixed(1) + " " + (cy - ry + 2) + "Q" + (x + q * .3).toFixed(1) + " " + cy + " " + (50 + q * .25).toFixed(1) + " " + (cy + ry - 2) + '" stroke="' + col + '" stroke-width="2.4" fill="none" opacity=".55"/>'; } return s; }
  function stripes(n, rx, cy, ry, col, w) { var s = ""; for (var i = 0; i <= n; i++) { var x = 50 - rx + (2 * rx * i / n), q = (x - 50) * .5; s += '<path d="M' + (50 + q * .3).toFixed(1) + " " + (cy - ry) + "C" + (x + q * .35 - 3).toFixed(1) + " " + (cy - ry * .4) + " " + (x + q * .35 + 3).toFixed(1) + " " + (cy + ry * .4) + " " + (50 + q * .3).toFixed(1) + " " + (cy + ry) + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linejoin="round" opacity=".9"/>'; } return s; }

  var W = {
    4: function () { return body(roundish(9, 6, 60), ["#6E6A72", "#3E3A44", "#1E1B22"], { tex: "pore", hx: 46, hy: 57, hr: 3, ground: [50, 68, 10] }); },
    5: function () { return body("M50 46c7 0 11 6 11 13s-5 12-11 12-11-5-11-12 4-13 11-13z", ["#FFF6DE", "#EBD8A8", "#C2A66A"], { tex: "smooth", hx: 47, hy: 54, hr: 3, ground: [50, 74, 11] }); },
    6: function () { return body(roundish(16, 10, 60), ["#FFC37A", "#F08A2C", "#B5551A"], { tex: "smooth", gloss: .4, hx: 44, hy: 55, hr: 5, ground: [50, 73, 17] }); },
    7: function () { return body(roundish(22, 21, 58), ["#7E8FC8", "#3A4C94", "#1C2558"], { tex: "bloom", gloss: .35, hx: 42, hy: 48, hr: 6, ground: [50, 82, 22] }) + crown(50, 40, 6, "#1A2048"); },
    8: function () { return body(KIDNEY, ["#D46A5C", "#9C2B26", "#5A1210"], { tex: "smooth", gloss: .9, hx: 36, hy: 44, ground: [52, 86, 30] }); },
    9: function () { return body(roundish(24, 26, 58), ["#C892D6", "#7A2E8E", "#3E0E4C"], { tex: "bloom", gloss: .8, hx: 40, hy: 44, hr: 7, ground: [50, 87, 24] }) + stem(50, 33, 9, 1.5); },
    10: function () { return body("M30 50c0-12 9-20 20-20h2c13 0 22 9 22 22s-9 22-22 22h-2c-12 0-20-10-20-24z", ["#B9733C", "#7A3E1A", "#3E1A08"], { tex: "wrinkle", gloss: .5, ground: [52, 80, 24] }); },
    11: function () { return body(TEAR, ["#B97BA8", "#6E2F62", "#36102E"], { tex: "pore", gloss: .5, hx: 38, hy: 52 }) + stem(50, 19, 8, 1.5); },
    12: function () { return body(roundish(30, 28, 58), ["#C9E79A", "#6BAE33", "#33701A"], { tex: "citrus", gloss: .55, hx: 38, hy: 44, ground: [50, 90, 30] }) + citrusNub(50, 31) + leaf(52, 32, 18, -20); },
    13: function () { return body(LEMON, ["#FFF7B0", "#F7D52E", "#C29A0C"], { tex: "citrus", gloss: .6, hx: 38, hy: 44, ground: [52, 82, 34] }) + citrusNub(17, 56) + leaf(70, 40, 18, -30); },
    14: function () { return body(roundish(31, 30, 58), ["#E4F2B6", "#A6C95A", "#5F8A26"], { tex: "pore", gloss: .45, hx: 38, hy: 44, ground: [50, 91, 31] }) + crown(50, 88, 4, "#5A4020") + stem(50, 29, 7) + leaf(52, 26, 22, -25); },
    15: function () { return body(APPLE, ["#FF8A7A", "#D2261E", "#7A0E0E"], { tex: "smooth", gloss: .9, hx: 35, hy: 44, ground: [50, 92, 32] }) + stem(50, 31, 12, 2) + leaf(53, 24, 22, -25); },
    16: function () { return body(PEAR, ["#7FA55A", "#3E6328", "#1E3512"], { tex: "pebble", gloss: .35, hx: 40, hy: 54, ground: [50, 95, 26] }) + stem(50, 17, 5, 1); },
    17: function () { return body(roundish(32, 31, 59), ["#FF8C86", "#C3262C", "#6A0C12"], { tex: "smooth", gloss: .8, hx: 37, hy: 44, ground: [50, 93, 32] }) + '<path d="M42 30l2-8 3 5 3-6 3 6 3-5 2 8z" fill="#A11E24"/><ellipse cx="50" cy="30" rx="8" ry="2.6" fill="#5A0A10" opacity=".6"/>'; },
    18: function () { return body(SWEETP, ["#C27A86", "#8A3E50", "#4A1A26"], { tex: "pebble", gloss: .3, hx: 34, hy: 46, ground: [52, 80, 36] }) + '<path d="M86 52c4 0 8 2 10 0" stroke="#6A2E3A" stroke-width="2" fill="none" stroke-linecap="round"/>'; },
    19: function () { return body(MANGO, ["#FFE26A", "#F2A531", "#9E5A12"], { tex: "smooth", gloss: .7, hx: 40, hy: 42, ground: [54, 92, 30], inner: '<ellipse cx="70" cy="40" rx="20" ry="16" fill="#E0482E" opacity=".45" filter="blur(4px)"/><ellipse cx="34" cy="72" rx="16" ry="12" fill="#7BAA2E" opacity=".35" filter="blur(5px)"/>' }) + stem(66, 30, 6, 2) + leaf(68, 26, 22, -10); },
    20: function () { return body(BANANA, ["#FFF4A0", "#F3CE2E", "#B08A0E"], { tex: "smooth", gloss: .5, hx: 30, hy: 46, hr: 6, ground: [52, 90, 34] }) + '<path d="M14 34l-4-8 8-3 3 7z" fill="#5A4A1E"/><path d="M78 78c4 0 6 2 6 2" stroke="#4A3A16" stroke-width="3" stroke-linecap="round"/>'; },
    21: function () { return body(CARROT, ["#FFB46A", "#F07A1C", "#A8460A"], { tex: "smooth", gloss: .45, hx: 50, hy: 30, hr: 5, ground: [44, 94, 22], inner: '<path d="M44 40h10M42 52h9M40 64h8M38 76h6" stroke="#B5520E" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>' }) +
      '<path d="M60 16c-2-8-8-12-14-12M61 15c2-8 0-13-2-15M62 16c6-6 12-8 16-6" stroke="#3E8A2E" stroke-width="3.2" fill="none" stroke-linecap="round"/>'; },
    22: function () { return body(PAPAYA, ["#FFE08A", "#F2A83A", "#9E6A14"], { tex: "smooth", gloss: .6, hx: 40, hy: 40, ground: [50, 95, 28], inner: '<path d="M30 30c4 20 2 40 12 60" stroke="#8DBA4A" stroke-width="6" opacity=".45" fill="none" filter="blur(2px)"/>' }) + stem(50, 13, 5); },
    23: function () { return body(roundish(33, 32, 58), ["#FFD3A0", "#F2894E", "#A84A20"], { tex: "citrus", gloss: .55, hx: 37, hy: 42, ground: [50, 92, 33], inner: '<ellipse cx="64" cy="68" rx="22" ry="18" fill="#E2506A" opacity=".22" filter="blur(6px)"/>' }) + citrusNub(50, 27); },
    24: function () {
      var k = ""; for (var y = 18; y < 84; y += 6) for (var x = 38; x < 63; x += 5.5) { var w2 = 12 * Math.sin(Math.PI * (y - 12) / 76); if (Math.abs(x + 2.75 - 50) > w2) continue; k += '<ellipse cx="' + (x + 2.75).toFixed(1) + '" cy="' + (y + ((x / 5.5) % 2 ? 3 : 0)) + '" rx="2.6" ry="2.4" fill="#FFE27A"/><ellipse cx="' + (x + 2).toFixed(1) + '" cy="' + (y - .8 + ((x / 5.5) % 2 ? 3 : 0)) + '" rx="1" ry=".7" fill="#fff" opacity=".7"/>'; }
      return '<g transform="rotate(-18 50 52)">' + body(CORN, ["#FFE680", "#EAB421", "#9A6A08"], { tex: "smooth", gloss: 0, ground: [50, 92, 18], inner: k }) +
        '<path d="M50 92C28 86 22 60 28 36c6 22 12 38 22 56z" fill="#6FA83A"/><path d="M50 92c22-6 28-32 22-56-6 22-12 38-22 56z" fill="#4E8A2A"/><path d="M30 44c4 16 10 30 20 46" stroke="#A8D47A" stroke-width="1" fill="none" opacity=".7"/></g>';
    },
    25: function () {
      var f = ""; [[36, 50, 10], [50, 44, 11], [64, 50, 10], [42, 60, 9], [58, 60, 9], [50, 54, 8]].forEach(function (c) { f += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#FFF6DC" stroke="#D8C48E" stroke-width=".8" opacity=".55"/>'; });
      return body("M16 62c0-20 16-32 34-32s34 12 34 32c0 4-2 6-6 6H22c-4 0-6-2-6-6z", ["#FFFCEC", "#F0E0AE", "#B5A060"], { tex: "bumpy", gloss: .15, hx: 38, hy: 40, hr: 6, ground: [50, 92, 34], inner: f }) +
        body("M12 60c10 6 22 8 30 8 0 10-6 22-14 26-10-6-16-20-16-34z", ["#A6D88A", "#4E9A3A", "#245A18"], { tex: "leaf", gloss: .2, hx: 22, hy: 70, hr: 3, ground: null }) +
        body("M88 60c-10 6-22 8-30 8 0 10 6 22 14 26 10-6 16-20 16-34z", ["#A6D88A", "#4E9A3A", "#245A18"], { tex: "leaf", gloss: .2, hx: 74, hy: 70, hr: 3, ground: null }) +
        body("M34 68h32c0 12-6 22-16 26-10-4-16-14-16-26z", ["#B8E09C", "#5EA846", "#2E6A20"], { tex: "leaf", gloss: .2, hx: 44, hy: 74, hr: 3, ground: null });
    },
    26: function () { return body(roundish(34, 30, 60), ["#E2F5B8", "#8CC653", "#3E7A22"], { tex: "leaf", gloss: .2, ground: [50, 92, 34], inner: '<path d="M50 30c-14 10-20 26-16 46M50 30c14 10 20 26 16 46M28 48c8 2 14 8 18 18M72 48c-8 2-14 8-18 18" stroke="#3E7A22" stroke-width="2" fill="none" opacity=".5"/><path d="M50 30v56" stroke="#F2FBE0" stroke-width="2" opacity=".6"/>' }); },
    27: function () { return body(roundish(34, 32, 58), ["#D9EFC0", "#86B86A", "#3C6E2E"], { tex: "leaf", gloss: .3, ground: [50, 92, 34], inner: '<path d="M50 26c-4 20-2 40 8 62M50 26c-14 8-24 24-26 40M50 26c14 8 24 24 26 40M34 40c-4 10-4 22 0 34M66 40c4 10 4 22 0 34" stroke="#EAF7DA" stroke-width="2" fill="none" opacity=".7"/>' }) + '<path d="M16 64c2-16 10-26 22-30-8 10-14 20-14 34zM84 64c-2-16-10-26-22-30 8 10 14 20 14 34z" fill="#4E8A3A" opacity=".9"/>'; },
    28: function () { return body(BRINJAL, ["#A889D8", "#4E2A7E", "#1E0C3A"], { tex: "smooth", gloss: 1, hx: 52, hy: 46, ground: [52, 94, 28] }) + '<path d="M44 22c4-8 18-10 26-2l-6 2-4 6-4-5-5 5-2-6z" fill="#4E8A3A"/><path d="M58 14c0-6 3-8 6-10" stroke="#4E8A3A" stroke-width="4" stroke-linecap="round" fill="none"/>'; },
    29: function () { return body(BUTTERNUT, ["#FFE9BE", "#E8B46E", "#9E6A2E"], { tex: "smooth", gloss: .5, hx: 42, hy: 30, hr: 6, ground: [52, 95, 26] }) + stem(52, 11, 6, 1); },
    30: function () { return body(CUCUMBER, ["#A6D47A", "#3E7E2A", "#173E10"], { tex: "bumpy", gloss: .55, hx: 40, hy: 44, hr: 6, ground: [52, 84, 36], inner: '<path d="M24 66c16-8 36-24 56-40" stroke="#CFE8A8" stroke-width="3" opacity=".4" fill="none"/>' }); },
    31: function () { return body(roundish(32, 31, 58), ["#B48A62", "#6E4A2A", "#2E1A0C"], { tex: "fiber", gloss: .25, ground: [50, 92, 32] }) + '<path d="M50 28c-3-6-8-8-12-8M50 28c1-7 4-10 8-11M50 28c4-4 9-5 13-3" stroke="#5A3A1A" stroke-width="2" fill="none" stroke-linecap="round"/>'; },
    32: function () {
      var sd = ""; [[40, 54, 20], [47, 58, -10], [56, 55, 35]].forEach(function (p) { sd += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3" ry="1.6" transform="rotate(' + p[2] + " " + p[0] + " " + p[1] + ')" fill="#FFF3D6" stroke="#D9A860" stroke-width=".5"/>'; });
      return '<ellipse cx="50" cy="86" rx="30" ry="4.5" fill="#1C3A3E" opacity=".18" filter="blur(2.5px)"/><g transform="rotate(-32 50 62)">' + body("M12 46Q50 108 88 46Q50 56 12 46z", ["#FFC27A", "#F28A2A", "#A54E0E"], { tex: "smooth", gloss: .45, hx: 36, hy: 60, hr: 6, ground: null,
        inner: '<path d="M12 46Q50 108 88 46" stroke="#6E8A3A" stroke-width="5" fill="none"/><path d="M14 48Q50 102 86 48" stroke="#FFD49A" stroke-width="1.6" fill="none" opacity=".8"/><path d="M18 48Q50 60 82 48Q50 68 18 48z" fill="#E8781E" opacity=".7"/>' + sd }) + "</g>";
    },
    33: function () {
      var d = ""; for (var y = 44; y < 92; y += 8) for (var x = 26; x < 76; x += 8) d += '<path d="M' + (x + (y / 8 % 2) * 4) + " " + y + "l4 4 4-4-4-4z" + '" fill="#F2B640" fill-opacity=".5" stroke="#8A5A0A" stroke-opacity=".6" stroke-width=".9"/><circle cx="' + (x + 4 + (y / 8 % 2) * 4) + '" cy="' + y + '" r="1" fill="#5A3A08"/>';
      return body(E(50, 68, 24, 27), ["#FFD86A", "#E0A21E", "#8A5A0A"], { tex: "pebble", gloss: .35, hx: 40, hy: 56, ground: [50, 96, 24], inner: d }) +
        '<path d="M50 42l-16-30 12 14-2-22 7 20 5-20 2 22 10-14z" fill="#3E8A3A"/><path d="M50 42l-8-26 7 12 3-16 3 16 6-12z" fill="#6DB35A"/>';
    },
    34: function () { return body(roundish(34, 31, 58), ["#F6E2B0", "#D2B070", "#86642A"], { tex: "net", gloss: .2, ground: [50, 92, 34] }) + stem(50, 27, 5, 1); },
    35: function () { return body(roundish(35, 32, 58), ["#F4FAD8", "#CADF8E", "#7E9A3E"], { tex: "smooth", gloss: .8, hx: 36, hy: 42, ground: [50, 93, 35] }) + citrusNub(50, 26); },
    36: function () { return body(PAPAYA, ["#FFE08A", "#F2A040", "#9E5A14"], { tex: "smooth", gloss: .6, hx: 40, hy: 40, ground: [50, 95, 28], inner: '<path d="M64 28c-4 20 0 40-8 60" stroke="#7CAA3E" stroke-width="7" opacity=".4" fill="none" filter="blur(2px)"/>' }) + stem(50, 13, 5); },
    37: function () { return body(roundish(38, 28, 58), ["#E6F2DA", "#9CC08A", "#4E7A40"], { tex: "bloom", gloss: .3, ground: [50, 90, 38] }) + stem(50, 31, 5, 1); },
    38: function () { return body(roundish(38, 30, 60), ["#FFC27A", "#F08422", "#9A4A0A"], { tex: "smooth", gloss: .55, hx: 34, hy: 46, ground: [50, 93, 38], inner: ribs(6, 38, 60, 30, "#9A4A0A") }) + stem(50, 32, 9, 3); },
    39: function () { return body(roundish(36, 33, 58), ["#9CD87A", "#3E8A2E", "#123E0E"], { tex: "smooth", gloss: .7, hx: 36, hy: 42, ground: [50, 93, 36], inner: stripes(7, 36, 58, 33, "#163E12", 4) }); },
    40: function () { return body(roundish(40, 32, 58), ["#9CD87A", "#3A8A2C", "#0E3A0C"], { tex: "smooth", gloss: .7, hx: 34, hy: 42, ground: [50, 93, 40], inner: stripes(8, 40, 58, 32, "#123A10", 4.5) }); }
  };
  // The drawing grows a little with the weeks, so the baby looks like it is growing.
  window.AMMA_FRUIT = function (week, size) {
    var w = Math.max(4, Math.min(40, week || 4)), body2 = (W[w] || W[40])(), s = size || 120, k = 0.55 + 0.45 * (w - 4) / 36;
    if (w < 9) k = 1; // seeds and beans are drawn small already
    return '<svg class="fruit" width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(50 54) scale(' + k.toFixed(2) + ') translate(-50 -54)">' + body2 + "</g></svg>";
  };

  // ---------- baby in the womb ----------
  // A real 3D-rendered baby (curled, no facial detail) from img/baby-N.webp (about 3 KB each, rendered from a
  // sculpted 3D model), inside a soft 3D womb drawn here. Head turns down from about 32 weeks.
  var STAGES = [8, 10, 12, 14, 16, 20, 24, 28, 32, 36, 40];
  window.AMMA_BABY = function (week, size) {
    var w = Math.min(42, week || 0); if (w < 8) return "";
    var st = STAGES.reduce(function (a, x) { return Math.abs(x - w) < Math.abs(a - w) ? x : a; }, 8), k = Math.min(1, (w - 8) / 32);
    var s = size || 120, id = "wb" + (++N), im = 40 + 32 * k, rot = 0;
    return '<svg class="baby" width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true"><defs>' +
      '<radialGradient id="' + id + 'w" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#FFF3F4"/><stop offset=".72" stop-color="#F9D0D8"/><stop offset="1" stop-color="#E49AAB"/></radialGradient>' +
      '<radialGradient id="' + id + 'f" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#FFF9F8" stop-opacity=".8"/><stop offset="1" stop-color="#FFF9F8" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + id + 's" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>' +
      '<clipPath id="' + id + 'c"><circle cx="50" cy="51" r="42"/></clipPath></defs>' +
      '<ellipse cx="50" cy="96" rx="34" ry="4" fill="#1C3A3E" opacity=".16" filter="url(#' + id + 's)"/>' +
      '<circle cx="50" cy="51" r="45" fill="url(#' + id + 'w)"/><circle cx="50" cy="52" r="34" fill="url(#' + id + 'f)"/>' +
      '<path d="M66 12c11 3 20 11 23 21-7 1-15-3-20-9-3-4-5-8-3-12z" fill="#D9718A"/><path d="M68 14c8 3 15 9 18 16" stroke="#F3A8BA" stroke-width="1.2" fill="none"/>' +
      '<g clip-path="url(#' + id + 'c)"><image href="img/baby-' + st + '.webp" x="' + (50 - im / 2).toFixed(1) + '" y="' + (52 - im / 2).toFixed(1) + '" width="' + im.toFixed(1) + '" height="' + im.toFixed(1) + '" transform="rotate(' + rot + ' 50 52)"/></g>' +
      '<ellipse cx="32" cy="24" rx="13" ry="6" transform="rotate(-35 32 24)" fill="#fff" opacity=".4"/><circle cx="50" cy="51" r="45" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1"/></svg>';
  };
  window.AMMA_SPROUT = function (s) {
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 100 100" aria-hidden="true">' + body("M24 78h52l-6 18H30z", ["#F6BE88", "#E39A5A", "#A8602A"], { tex: "pore", gloss: 0, ground: [50, 97, 26] }) +
      body("M20 76a4 4 0 0 1 4-4h52a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4z", ["#FFD3A8", "#F2B880", "#B87A44"], { tex: "smooth", gloss: .3, hx: 30, hy: 74, hr: 4, ground: null }) +
      '<path d="M50 72V42" stroke="#4E8A3A" stroke-width="4" stroke-linecap="round"/>' + leaf(50, 56, 26, 200) + leaf(50, 46, 24, -38) + "</svg>";
  };
  // Blue water lily (nil manel), used after birth.
  window.AMMA_LILY = function (s) {
    var p = "", b = "", id = "lg" + (++N);
    [-70, -45, -22, 0, 22, 45, 70].forEach(function (a) { p += '<path d="M50 52C44 36 46 18 50 8c4 10 6 28 0 44z" transform="rotate(' + a + ' 50 52)" fill="url(#' + id + ')"/><path d="M50 50C48 36 49 22 50 12" transform="rotate(' + a + ' 50 52)" stroke="#fff" stroke-opacity=".35" stroke-width=".8" fill="none"/>'; });
    [-58, -33, -11, 11, 33, 58].forEach(function (a) { b += '<path d="M50 54C42 40 44 24 50 14c6 10 8 26 0 40z" transform="rotate(' + a + ' 50 54)" fill="#6276D0" opacity=".75"/>'; });
    return '<svg width="' + s + '" height="' + Math.round(s * .8) + '" viewBox="0 0 100 80" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4A5EC8"/><stop offset=".6" stop-color="#8E9EF0"/><stop offset="1" stop-color="#DCE3FF"/></linearGradient>' +
      '<radialGradient id="' + id + 'w" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#9FDDB6"/><stop offset="1" stop-color="#3E8A5E"/></radialGradient></defs>' +
      '<ellipse cx="50" cy="66" rx="46" ry="11" fill="#1C3A3E" opacity=".15"/><ellipse cx="50" cy="64" rx="44" ry="10" fill="url(#' + id + 'w)"/><path d="M50 64l30-6" stroke="#2E6E4A" stroke-width="1.2"/>' + b + p +
      '<circle cx="50" cy="50" r="6" fill="#FFC93A"/><circle cx="48.5" cy="48.5" r="2" fill="#FFF3B0"/></svg>';
  };
})();

// Small 3D-look object drawings for the Home cards (curved look). Vector only: no downloads, work offline.
// Soft light from the top left, a darker lower-right edge and a ground shadow. No people, no faces.
window.MACARE_OBJ = (function () {
  var N = 0;
  function kit() {
    var id = "o" + (++N) + "_", n = 0, defs = "";
    return {
      // gradient fill, light (top left) to dark (bottom right); v = straight down
      g: function (stops, v) {
        var k = id + (++n); stops = [].concat(stops);
        defs += '<linearGradient id="' + k + '" x1="0" y1="0" x2="' + (v ? 0 : 1) + '" y2="1">' + stops.map(function (c, i) { return '<stop offset="' + i / Math.max(1, stops.length - 1) + '" stop-color="' + c + '"/>'; }).join("") + "</linearGradient>";
        return "url(#" + k + ")";
      },
      clip: function (inner) { var k = id + (++n); defs += '<clipPath id="' + k + '">' + inner + "</clipPath>"; return "url(#" + k + ")"; },
      defs: function () { return "<defs>" + defs + "</defs>"; }
    };
  }
  function P(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || "") + "/>"; }
  function L(d, c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || "") + "/>"; }
  function R(x, y, w, h, r, f, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (e || "") + "/>"; }
  function C(x, y, r, f, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (e || "") + "/>"; }
  function EL(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (e || "") + "/>"; }
  function sh(x, y, a) { return EL(x, y, a, a * .13, "#0A2226", ' opacity=".2"'); }
  var W = ["#FFFFFF", "#F1F5F4", "#C9D6D5"], HEART = "c-2.6-3.6-9-2-9 3 0 4.600 5.500 7.600 9 10.500 3.500-2.900 9-5.900 9-10.500 0-5-6.400-6.600-9-3z";
  function heart(x, y, s, f) { return '<path transform="translate(' + x + " " + y + ") scale(" + s + ')" d="M0 0' + HEART + '" fill="' + f + '"/>'; }

  function bootie(k, x, y, s) {
    var a = k.g(["#FFE9DD", "#F6B79C", "#D9825F"]), b = k.g(W, 1), st = "";
    [48, 56, 64].forEach(function (yy, i) { st += L("M" + (25 + i) + " " + yy + "q14 5 " + (24 + i * 12) + " " + (2 + i * 2), "#C96F4C", 1.1, ' opacity=".45" stroke-dasharray="2.500 3"'); });
    return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + P("M22 36h30v14c4 6 26 4 30 18 3 11-4 16-14 16H34c-12 0-16-8-14-20z", a) + st +
      P("M22 78c12 5 44 5 58-1-2 6-6 8-12 8H34c-6 0-10-2-12-7z", b) + R(18, 24, 38, 16, 8, b) + L("M26 28v8M33 28v8M40 28v8M47 28v8", "#B9C9C7", 1.6) +
      P("M42 47c-6-7-14-4-12 1 1 4 8 3 12-1zM42 47c6-7 14-4 12 1-1 4-8 3-12-1z", "#fff") + C(42, 47, 2.600, "#F0D9CE") + "</g>";
  }
  var D = {
    kicks: function (k) { return sh(50, 90, 42) + bootie(k, 24, 4, .8) + bootie(k, -4, 16, .88); },
    quick: function (k) {
      var a = k.g(["#FFE3A6", "#F6B84E", "#D98A1E"]), b = k.g(["#FFF1D0", "#F9CB79", "#E09A35"]);
      var wing = P("M50 48C54 22 74 10 88 16c9 5 6 26-6 34-9 6-22 6-32 2z", a) + P("M50 52c12-2 28 2 30 14 1 12-10 20-18 15-8-4-12-17-12-29z", b) + C(80, 28, 4, "#fff", ' opacity=".8"') + C(73, 39, 2.600, "#fff", ' opacity=".8"') + C(68, 68, 4, "#fff", ' opacity=".75"') + L("M53 49c8-12 18-22 30-27M53 54c8 2 14 8 16 18", "#B8701A", 1.1, ' opacity=".5"');
      return sh(50, 93, 26) + '<g transform="rotate(12 50 50)">' + wing + '<g transform="matrix(-1 0 0 1 100 0)">' + wing + "</g>" + L("M50 36c-1-9-6-14-11-16M50 36c1-9 6-14 11-16", "#5B4030", 1.800) + R(46.800, 34, 6.400, 40, 3.200, k.g(["#8A6248", "#4A3022"])) + "</g>";
    },
    clock: function (k) {
      return sh(50, 95, 28) + R(44, 6, 12, 12, 3, k.g(["#E9EFEE", "#93A5A6"])) + R(39, 3, 22, 8, 4, k.g(["#F3B49B", "#D0704C"])) + '<g transform="rotate(42 50 56)">' + R(46, 12, 8, 10, 2.500, k.g(["#E9EFEE", "#93A5A6"])) + "</g>" +
        C(50, 56, 38, k.g(["#FFFFFF", "#D5DFDE", "#94A7A7"])) + C(50, 56, 31, k.g(["#F2F6F5", "#FFFFFF"])) + P("M50 56V30a26 26 0 0 1 24.700 18z", "#F6B79C", ' opacity=".75"') +
        L("M50 29v5M50 78v5M23 56h5M72 56h5M31 37l3 3M69 37l-3 3M31 75l3-3M69 75l-3-3", "#7F9496", 2.200) + L("M50 56 66 42", "#D0603C", 3.400) + C(50, 56, 4, "#2B4448") + L("M22 42c4-9 10-14 17-17", "#fff", 3.500, ' opacity=".9"');
    },
    scans: function (k) {
      var c = k.clip('<rect x="17" y="17" width="66" height="46" rx="4"/>');
      return sh(50, 95, 32) + P("M42 68h16l3 20H39z", k.g(["#E6ECEB", "#A9B9B8"])) + R(28, 85, 44, 8, 4, k.g(W, 1)) + R(10, 10, 80, 60, 10, k.g(W)) + R(17, 17, 66, 46, 4, k.g(["#24363B", "#0E1A1E"])) +
        '<g clip-path="' + c + '">' + P("M50 14 86 60c-20 12-52 12-72 0z", k.g(["#8FA6AB", "#3E5359"], 1), ' opacity=".75"') + EL(50, 45, 20, 13, "#101C20") + P("M38 47c0-7 6-9 10-7 5-4 13 0 12 7-1 5-8 6-12 4-4 2-10 1-10-4z", "#DCE8EA", ' opacity=".9"') + L("M24 57c14 7 38 7 52 0", "#C5D6D9", 1.500, ' opacity=".6"') + "</g>" +
        L("M22 22h9M22 26h6", "#8FE0D2", 1.500) + C(82, 66.500, 1.800, "#5EC4B6") + L("M15 20c0-4 2-6 6-6h20", "#fff", 2, ' opacity=".9"');
    },
    tabs: function (k) {
      var pill = function (x, y, r, a, b) { return '<g transform="rotate(' + r + " " + x + " " + y + ')">' + R(x - 13, y - 6, 26, 12, 6, k.g(a, 1)) + P("M" + x + " " + (y - 6) + "h7a6 6 0 0 1 0 12h-7z", k.g(b, 1)) + L("M" + (x - 7) + " " + (y - 3) + "h13", "#fff", 1.600, ' opacity=".7"') + "</g>"; };
      return sh(50, 94, 38) + R(24, 24, 44, 68, 11, k.g(W)) + R(24, 44, 44, 30, 0, k.g(["#FFE3D6", "#F2A98B"])) + heart(46, 53, 1, "#fff") + R(22, 8, 48, 19, 5, k.g(["#F9C1A8", "#E08A66", "#BE6340"])) + L("M29 12v11M36 12v11M43 12v11M50 12v11M57 12v11M64 12v11", "#A9522F", 1.300, ' opacity=".45"') + L("M30 32v8M30 78v6", "#fff", 3, ' opacity=".95"') +
        pill(76, 72, -28, ["#FFFFFF", "#DCE5E4"], ["#FFD98A", "#E9A93A"]) + pill(74, 88, 8, ["#FFFFFF", "#DCE5E4"], ["#F9B7A0", "#D9734E"]);
    },
    rem: function (k) {
      var bell = k.g(["#FFD9C8", "#EE9A79", "#C4623E"]);
      return sh(50, 95, 32) + L("M28 82l-7 10M72 82l7 10", "#A9552F", 6) + '<g transform="rotate(-34 28 22)">' + P("M14 25a14 13 0 0 1 28 0z", bell) + "</g>" + '<g transform="rotate(34 72 22)">' + P("M58 25a14 13 0 0 1 28 0z", bell) + "</g>" + L("M40 12c4-6 16-6 20 0", "#A9552F", 3.500) +
        C(50, 54, 36, bell) + C(50, 54, 29, k.g(["#F3F6F5", "#FFFFFF"])) + L("M50 30v3M50 75v3M26 54h3M71 54h3", "#8FA2A3", 2.500) + L("M50 54V38M50 54l12 7", "#2B4448", 3.600) + C(50, 54, 3.600, "#D0603C") + L("M21 44c3-8 8-14 15-18", "#fff", 3.200, ' opacity=".6"');
    },
    food: function (k) {
      var lf = function (x, y, r, c) { return '<g transform="translate(' + x + " " + y + ") rotate(" + r + ')">' + P("M0 0C-10-8-10-24 0-34 10-24 10-8 0 0z", k.g(c)) + L("M0-2v-26", "#DDF0C0", 1.200, ' opacity=".7"') + "</g>"; }, rice = "";
      [[38, 40], [44, 33], [51, 37], [57, 32], [47, 42], [35, 47], [55, 44], [62, 41], [42, 48], [50, 28]].forEach(function (p, i) { rice += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="3.200" ry="1.300" fill="#DCD6C2" transform="rotate(' + i * 47 + " " + p[0] + " " + p[1] + ')"/>'; });
      return sh(50, 95, 32) + lf(26, 54, -38, ["#A6D77C", "#4E9437", "#2F6A22"]) + lf(18, 56, -66, ["#8CC765", "#3F822C", "#285A1C"]) + lf(33, 48, -14, ["#B5E08C", "#5BA141", "#347226"]) +
        P("M24 56c0-22 14-32 27-32s26 10 26 32z", k.g(["#FFFFFF", "#F6F1E4", "#DAD0B8"])) + rice + '<g transform="rotate(18 76 46)">' + EL(76, 44, 12, 15, k.g(["#FFFFFF", "#EDEAE0"])) + C(76, 47, 7, k.g(["#FFD66B", "#EE9A1F"])) + "</g>" +
        P("M60 54c2-12 9-19 13-18 3 3-1 14-6 20z", k.g(["#FFB877", "#E2701E"])) + P("M10 53h80c0 24-14 40-40 40S10 77 10 53z", k.g(["#FFFFFF", "#EDF3F2", "#B7C8C6"])) + EL(50, 53, 40, 4.500, k.g(["#E3EBEA", "#FFFFFF"]), ' opacity=".9"') + L("M18 63c2 9 7 16 14 20", "#fff", 4, ' opacity=".9"');
    },
    ex: function (k) {
      var m = k.g(["#CDB9F0", "#9A7ED2", "#6A4DA8"], 1);
      return sh(48, 94, 42) + R(62, 26, 24, 64, 9, k.g(W)) + R(62, 48, 24, 22, 0, k.g(["#FFD7C6", "#EE9A79"])) + R(67, 14, 14, 13, 4, k.g(["#F3B49B", "#C96844"])) + L("M67 36v8M67 76v7", "#fff", 2.500) +
        P("M20 58h50c10 0 10 34 0 34H20z", m) + EL(22, 75, 16, 17, k.g(["#E4D8FA", "#A78BDB"])) + '<path d="M22 75c0-5 7-4 7 1 0 7-12 8-13-1-1-11 18-13 19 1" fill="none" stroke="#6A4DA8" stroke-width="2.200" stroke-linecap="round"/>' + R(46, 57, 6, 36, 3, k.g(["#FFFFFF", "#D8D0E8"], 1)) + L("M34 61h10M56 61h10", "#fff", 2.200, ' opacity=".5"');
    },
    card: function (k) {
      return sh(50, 95, 34) + '<g transform="rotate(-7 50 52)">' + P("M22 14h52a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H22z", "#fff") + L("M78 22v62M75.500 22v64", "#D3DAD9", 1) + P("M18 12h50a6 6 0 0 1 6 6v66a6 6 0 0 1-6 6H18z", k.g(["#FFD9DF", "#F4A3B2", "#D9778A"])) + R(18, 12, 8, 78, 2, "#C4627A", ' opacity=".55"') + R(33, 24, 33, 20, 4, "#fff", ' opacity=".95"') + L("M38 31h23M38 37h15", "#D9778A", 2.400) + heart(49, 60, 1.250, "#fff") + L("M30 16h30", "#fff", 2, ' opacity=".6"') + "</g>";
    },
    cx: function (k) {
      return sh(48, 94, 42) + L("M70 56c20-2 22 26 4 26", "#4E666B", 4) + R(8, 28, 64, 58, 13, k.g(W)) + R(15, 35, 50, 32, 5, k.g(["#D9ECE6", "#A9CFC5"])) + '<text x="20" y="50" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#21454A">120</text><text x="38" y="63" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#21454A">80</text>' + heart(24, 56, .5, "#D0603C") + C(28, 76, 5, k.g(["#F9B7A0", "#D0603C"])) + R(38, 72.500, 22, 7, 3.500, "#C3D1D0") +
        R(60, 10, 32, 42, 9, k.g(["#7F9FB5", "#4B6C85", "#2F4B62"])) + R(68, 10, 7, 42, 0, "#fff", ' opacity=".18"') + L("M65 18v26", "#fff", 2, ' opacity=".4"') + L("M14 38c0-4 3-6 7-6h16", "#fff", 2.200);
    },
    bag: function (k) {
      return sh(50, 94, 42) + P("M28 40c0-14 8-16 22-16s22 2 22 16l-10 4H38z", k.g(["#FFFFFF", "#FBE3DA", "#E9B7A3"])) + L("M34 34c8-4 24-4 32 0", "#E39B80", 1.500, ' stroke-dasharray="2 3"') + L("M33 46c0-30 34-30 34 0", "#8A5A3C", 5) +
        P("M16 40h68c6 0 9 5 9 12l-3 30c-1 7-5 10-11 10H21c-6 0-10-3-11-10L7 52c0-7 3-12 9-12z", k.g(["#FFD9A8", "#F0B062", "#C67F31"])) + L("M12 47h76", "#A8651F", 2, ' stroke-dasharray="3 3" opacity=".6"') + R(28, 58, 44, 27, 7, k.g(["#FFE6C4", "#EBAA58"])) + L("M31 64h38", "#A8651F", 1.500, ' stroke-dasharray="3 3" opacity=".6"') + heart(50, 70, .85, "#fff") + L("M15 53l2 22", "#fff", 3, ' opacity=".5"');
    },
    plan: function (k) {
      var row = function (y, on) { return C(35, y, 5.500, on ? k.g(["#7DD3C0", "#2F9B8B"]) : "#DDE6E5") + (on ? L("M32.500 " + y + "l2 2.200 3.600-4", "#fff", 1.800) : "") + L("M46 " + y + "h24", "#B9C8C7", 3.600); };
      return sh(50, 95, 34) + '<g transform="rotate(5 50 52)">' + R(18, 14, 64, 78, 8, k.g(["#D9A273", "#B87440", "#8A5228"])) + R(24, 22, 52, 65, 3, k.g(["#FFFFFF", "#EEF3F2"])) + R(36, 8, 28, 14, 5, k.g(["#EDF2F1", "#9FB0B0"])) + C(50, 12, 2.500, "#6F8283") + row(40, 1) + row(55, 1) + row(70, 0) + "</g>";
    },
    link: function (k) {
      return sh(46, 95, 28) + '<g transform="rotate(-8 44 52)">' + R(20, 12, 46, 80, 9, k.g(["#51666B", "#2A3D42", "#16252A"])) + R(24, 17, 38, 70, 5, k.g(["#FDF0EA", "#F6C9B6"])) + L("M31 28h22M31 35h14", "#DE9A7F", 3) + R(31, 64, 24, 9, 4.500, "#E08A66") + L("M26 20v24", "#fff", 2, ' opacity=".6"') + "</g>" +
        P("M58 22h28a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H72l-9 9v-9h-5a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z", k.g(W)) + heart(72, 31, 1.050, k.g(["#F9A58D", "#D0543A"]));
    },
    after: function (k) {
      var fold = function (y, c, w) { return P("M" + (50 - w) + " " + (y + 9) + "a9 9 0 0 1 9-9h" + (w * 2 - 14) + "a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H" + (59 - w) + "a9 9 0 0 1-9-9z", k.g(c, 1)) + L("M" + (54 - w) + " " + (y + 9) + "h" + (w * 2 - 10), "#fff", 1.800, ' opacity=".7"'); };
      return sh(50, 95, 40) + fold(75, ["#FFD9C8", "#EFA283"], 38) + fold(58, ["#FFFFFF", "#D9E3E2"], 36) + fold(41, ["#D7CCF2", "#A78FD6"], 34) + '<g transform="translate(20 -4) scale(.6)">' + bootie(k, 0, 0, 1) + "</g>";
    },
    born: function (k) {
      var w = ""; for (var i = 0; i < 9; i++) w += L("M" + (16 + i * 8.500) + " 60l" + (4 - i) + " 26", "#8A5A2C", 1.300, ' opacity=".45"');
      return sh(50, 94, 40) + P("M56 58C54 26 70 12 88 22c6 4 6 20 2 36z", k.g(["#F1C98F", "#CF9850", "#9A6528"])) + P("M62 58c-1-22 9-32 21-26 3 4 3 16 1 26z", k.g(["#FFF7EA", "#EBD7B6"])) + P("M8 58c6-14 20-18 32-14 12-8 30-6 46 14z", k.g(["#FFFFFF", "#FBE0D5", "#EBB29B"])) + EL(68, 50, 15, 8, k.g(["#FFFFFF", "#DDE7E6"])) +
        P("M6 56h88l-6 28c-1 5-5 8-10 8H22c-5 0-9-3-10-8z", k.g(["#F4CF97", "#D9A25A", "#A36C2C"])) + w + L("M11 68h78M13 78h74", "#8A5A2C", 1.500, ' opacity=".45"') + R(3, 53, 94, 8, 4, k.g(["#FBE0B5", "#D09A52"], 1));
    },
    fp: function (k) {
      var h = ""; for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) h += C(32 + c * 12, 30 + r * 14, 4.400, r * 4 + c < 6 ? "#B9C9C8" : k.g(["#FFF1EA", "#EE9A79"]));
      return sh(50, 95, 32) + '<g transform="rotate(9 50 52)">' + R(20, 10, 60, 80, 9, k.g(["#FFFFFF", "#DFE8E7", "#AEBFBE"])) + L("M30 18h40", "#8FA5A6", 2.500) + h + L("M24 20v40", "#fff", 2.500) + "</g>";
    },
    week: function (k) {
      var h = ""; for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) h += R(23 + c * 11.500, 44 + r * 14, 7.500, 8.500, 2.500, r === 1 && c === 2 ? k.g(["#F9A58D", "#D0543A"]) : "#DCE6E5");
      return sh(50, 95, 36) + R(14, 16, 72, 74, 10, k.g(W)) + P("M14 36V26a10 10 0 0 1 10-10h52a10 10 0 0 1 10 10v10z", k.g(["#F9C1A8", "#D9764F"])) + R(29, 8, 7, 17, 3.500, k.g(["#FFFFFF", "#A5B6B6"])) + R(64, 8, 7, 17, 3.500, k.g(["#FFFFFF", "#A5B6B6"])) + h;
    },
    baby: function (k) { return D.after(k); }
  };
  // which drawing belongs to which screen
  var MAP = { "#kicks": "kicks", "#quick": "quick", "#contractions": "clock", "#learn/scans": "scans", "#learn/tablets": "tabs", "#reminders": "rem", "#diet": "food", "#learn/exercises": "ex", "#card": "card", "#learn/complications": "cx", "#bag": "bag", "#plan": "plan", "#link": "link",
    "#learn/postpartum": "after", "#pphelp": "after", "#born": "born", "#fp": "fp", "#journey": "week", "#feeds": "rem" };
  function draw(name) { var k = kit(), body = (D[name] || D.week)(k); return '<svg class="obj" viewBox="0 0 100 100" aria-hidden="true">' + k.defs() + body + "</svg>"; }
  return { draw: draw, names: Object.keys(D), forHref: function (h) {
    if (h === "#learn/prepregnancy") return window.AMMA_SPROUT(100).replace("<svg ", '<svg class="obj" ');
    return draw(h.indexOf("#week/") === 0 ? "week" : MAP[h] || "week");
  } };
})();

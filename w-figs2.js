/* ══════════════════════════════════════════════════════════════
   공유압 마스터 — 필기 2과목 「기계제도(비절삭) 및 기계요소」 그림 (WFIG2) · 상자 G 2026-12-07
   · links/fig.js 로 직접 그렸다. 교재(Win-Q 공유압기능사) 그림을 따라 그리지 않았다.
     같은 사용자의 이웃 도구 figs.js(도면양식 척도 · 투상도 · 단면도 규칙 · 용접기호 · 기계요소설계 마스터)
     그리기 코드는 옮겨 와 고쳐 썼다.
   · 값은 함수 f(F) 에 f.cap · f.draw 를 붙인 꼴(written.html buildFigs 가 함수 · {cap, draw} 둘 다 받는다).
   · 전역 이름은 WFIG2 하나뿐(FIG · FIGS · SLIDEFIG 새로 만들지 않음). 정답 이름표는 { ans: 1 }.
   · 조각 원고: _작업/유공압기능사반영/G/figs-part1a.js(1 · 2단원) · figs-part1b.js(3 · 4단원) · figs-part2.js(5~8단원)
     → python G/build.py 로 이어 붙인다. 이 파일을 직접 고치면 조각과 갈라지니 주의.
   ══════════════════════════════════════════════════════════════ */
window.WFIG2 = window.WFIG2 || {};

/* ─── figs-part1a.js ─── */
/* ── 상자 G · 그림 조각 1a — 2과목 제도통칙 앞 8장 (1. 도면 · 선 · 척도 · 2. 투상법) ──────────────
   이 조각은 나중에 `공유압 마스터/w-figs2.js` 로 그대로 이어 붙인다(G 본 세션이 합침).
   한 칸 = add('w2-…', '캡션 한 줄', function (F) { … return F.svg(w, h, body); });
   · F = window.FIG(공용 links/fig.js). 전역 이름은 WFIG2 만 쓴다(FIG · FIGS · SLIDEFIG 새로 만들기 금지).
   · 직접 그렸다. 책 그림을 따라 그리지 않았다. 같은 사용자의 이웃 도구 그림 코드를 옮겨 고쳐 쓴 것:
       도면양식 척도 마스터 figs.js — sheet-form → w2-sheet-layout · scale-3 → w2-scale ·
         line-kinds → w2-line-types · line-priority → w2-line-priority (선 도우미 hid · cen · pha 포함)
       투상도 제3각법 마스터 figs.js — t-order31 · t-mark → w2-first-angle (각법 기호) · isoP → w2-iso-to-views
     새로 그린 것: w2-third-angle(6면 배치) · w2-iso-to-views(입체 → 3면도) · w2-aux-views(보조 투상도 · 부분 확대도).
   · 정답이 되는 이름표는 { ans: 1 } (문제 · 슬라이드에서 labels:false 로 가림).
   · 용어는 w-learn2.js 카드 표기(1점쇄선 · 2점쇄선 · 치수보조선 · 중심마크)를 따른다.
   ─────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  var W = window.WFIG2 = window.WFIG2 || {};
  function add(key, cap, draw) {
    var f = function (F) { return draw(F || window.FIG); };
    f.cap = cap;
    f.draw = function () { return draw(window.FIG); };
    W[key] = f;
  }

  /* ── 도우미 (도면양식 척도 마스터 figs.js 에서 옮김) — F 를 받아 쓴다 ── */
  var THIN = 1.2, THICK = 2.6;
  var D_HID = '7 4', D_CEN = '18 4 3 4', D_PHA = '18 3 3 3 3 3';
  function L(F) {
    var C = F.C, line = F.line;
    var h = {
      ol: function (x1, y1, x2, y2) { return line(x1, y1, x2, y2, { w: THICK }); },
      hid: function (x1, y1, x2, y2, o) { return line(x1, y1, x2, y2, { w: THIN * 1.2, dash: D_HID, c: (o && o.c) || C.ink }); },
      cen: function (x1, y1, x2, y2, o) { return line(x1, y1, x2, y2, { w: (o && o.w) || THIN, dash: D_CEN, c: (o && o.c) || C.ink }); },
      pha: function (x1, y1, x2, y2, o) { return line(x1, y1, x2, y2, { w: THIN, dash: D_PHA, c: (o && o.c) || C.ink }); },
      thin: function (x1, y1, x2, y2, o) { return line(x1, y1, x2, y2, { w: THIN, c: (o && o.c) || C.ink }); },
      dl: function (x1, y1, x2, y2, o) { o = o || {}; return F.arrow(x1, y1, x2, y2, { c: o.c || C.ink, w: 1, head: 9, both: true }); },
      divider: function (x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
    };
    /* 가로 치수 한 벌: 두 점(x1,x2)의 외형선 y0 에서 아래(+)/위(-)로 off 만큼 */
    h.hdim = function (x1, x2, y0, off, txt, o) {
      o = o || {};
      var s = off > 0 ? 1 : -1, yd = y0 + off, c = o.c || C.ink;
      var out = line(x1, y0 + s * 4, x1, yd + s * 7, { w: 1, c: c }) + line(x2, y0 + s * 4, x2, yd + s * 7, { w: 1, c: c }) + h.dl(x1, yd, x2, yd, { c: c });
      if (txt != null) out += F.t((x1 + x2) / 2, yd - 11, txt, { a: 'm', size: o.size || 15, c: o.tc || c, b: o.b, ans: o.ans });
      return out;
    };
    return h;
  }

  /* ══════════════════ 1. 도면 · 선 · 척도 ══════════════════ */

  add('w2-sheet-layout', '도면 한 장의 짜임 — 윤곽선 · 표제란 · 부품란 · 중심마크는 반드시, 비교눈금 · 재단마크는 있으면 좋다 (여백은 크게 그림)',
    function (F) {
      var C = F.C, t = F.t, box = F.box, line = F.line, callout = F.callout;
      var X = 60, Y = 62, Wd = 320, H = 230, LM = 40, M = 20;   /* 재단된 용지 · 왼쪽 여백(철하는 쪽) LM · 나머지 M */
      var s = '';
      /* 재단하기 전 용지(점선)와 재단된 용지 */
      s += box(X - 18, Y - 18, Wd + 36, H + 36, { fill: C.grayL, c: C.line, r: 0, w: 1, dash: '5 4' });
      s += box(X, Y, Wd, H, { fill: C.paper, c: C.sub, r: 0, w: 1 });
      /* 윤곽선 (굵게) */
      var ix = X + LM, iy = Y + M, iw = Wd - LM - M, ih = H - 2 * M;
      s += box(ix, iy, iw, ih, { fill: 'none', c: C.ink, r: 0, w: 2.8 });
      /* 중심마크 — 네 변 가운데, 용지 끝에서 윤곽선 안쪽까지 짧게 */
      var cx = X + Wd / 2, cy = Y + H / 2, cm = { w: 2.8, c: C.blue };
      s += line(cx, Y, cx, iy + 10, cm) + line(cx, Y + H, cx, iy + ih - 10, cm) +
        line(X, cy, ix + 10, cy, cm) + line(X + Wd, cy, ix + iw - 10, cy, cm);
      /* 표제란 — 오른쪽 아래 */
      var tw = 124, th = 44, tx = ix + iw - tw, ty = iy + ih - th;
      s += box(tx, ty, tw, th, { fill: C.orangeL, c: C.ink, r: 0, w: 1.6 }) + line(tx, ty + th / 2, tx + tw, ty + th / 2, { w: 1 }) +
        line(tx + tw / 2, ty, tx + tw / 2, ty + th, { w: 1 });
      s += t(tx + tw / 4, ty + 11, '도명', { a: 'm', size: 13, halo: false }) + t(tx + tw * 3 / 4, ty + 11, '도번', { a: 'm', size: 13, halo: false }) +
        t(tx + tw / 4, ty + 33, '척도', { a: 'm', size: 13, halo: false, b: 1 }) + t(tx + tw * 3 / 4, ty + 33, '투상법', { a: 'm', size: 13, halo: false, b: 1 });
      /* 부품란 — 표제란 바로 위 */
      var ph = 44, py = ty - ph;
      s += box(tx, py, tw, ph, { fill: C.greenL, c: C.ink, r: 0, w: 1.6 }) + line(tx, py + ph / 2, tx + tw, py + ph / 2, { w: 1 }) +
        line(tx + tw / 2, py, tx + tw / 2, py + ph, { w: 1 });
      s += t(tx + tw / 4, py + 11, '품번', { a: 'm', size: 13, halo: false }) + t(tx + tw * 3 / 4, py + 11, '품명', { a: 'm', size: 13, halo: false }) +
        t(tx + tw / 4, py + 33, '재질', { a: 'm', size: 13, halo: false, b: 1 }) + t(tx + tw * 3 / 4, py + 33, '수량', { a: 'm', size: 13, halo: false, b: 1 });
      /* 그림 자리(예시 부품 — 가는 회색) */
      s += box(ix + 30, iy + 46, 90, 56, { fill: C.blueL, c: C.sub, r: 2, w: 1.4 }) + F.circle(ix + 75, iy + 74, 14, { fill: C.paper, c: C.sub, w: 1.4 });
      /* 비교눈금 — 아래 여백, 10 mm 칸 */
      var rx = ix + 14, ry = Y + H - 13;
      s += line(rx, ry, rx + 80, ry, { w: 1.4 });
      for (var i = 0; i <= 8; i++) s += line(rx + i * 10, ry, rx + i * 10, ry - (i % 2 ? 5 : 8), { w: 1.2 });
      /* 재단마크 — 네 귀퉁이 */
      function trim(x, y, sx, sy) {
        return F.poly([[x, y], [x + sx * 14, y], [x + sx * 14, y + sy * 6], [x + sx * 6, y + sy * 6], [x + sx * 6, y + sy * 14], [x, y + sy * 14]],
          { close: 1, fill: C.ink, c: C.ink, w: 1 });
      }
      s += trim(X, Y, -1, -1) + trim(X + Wd, Y, 1, -1) + trim(X, Y + H, -1, 1) + trim(X + Wd, Y + H, 1, 1);
      /* 이름표 */
      s += callout(cx + 2, Y + 8, 250, 26, '중심마크', { c: C.blue, tc: C.blue, b: 1, ans: 1 });
      s += callout(ix + 6, iy + 24, 90, 26, '윤곽선', { a: 's', b: 1, ans: 1 });
      s += callout(X + Wd + 10, Y - 10, 404, 34, '재단마크', { a: 's', b: 1, ans: 1 });
      s += callout(tx + tw - 8, py + 8, 404, 170, '부품란', { a: 's', b: 1, ans: 1 });
      s += callout(tx + tw - 8, ty + th - 6, 404, 320, '표제란', { a: 's', b: 1, ans: 1 });
      s += callout(rx + 40, ry - 4, 150, 336, '비교눈금', { a: 's', b: 1, ans: 1 });
      return F.svg(480, 356, s);
    });

  add('w2-scale', '척도 A : B = 도면 크기 : 실물 크기 — 같은 부품(실물 가로 60)을 세 척도로. 그림 크기만 바뀌고 치수 숫자는 모두 60',
    function (F) {
      var C = F.C, t = F.t, h = L(F);
      var mm = 1.25, s = '', base = 206;
      function part(cx, k) {
        var w = 60 * k * mm, hh = 40 * k * mm, x = cx - w / 2, y = base - hh;
        return F.poly([[x, y], [x + w * 0.55, y], [x + w * 0.55, y + hh * 0.45], [x + w, y + hh * 0.45], [x + w, y + hh], [x, y + hh]],
          { close: 1, fill: C.blueL, c: C.ink, w: 2.2 }) + h.hdim(x, x + w, base, 26, '60', { tc: C.orange, b: 1, size: 16 });
      }
      var P = [{ cx: 62, k: 0.5, r: '1 : 2', nm: '축척', sub: '실물보다 작게' },
               { cx: 172, k: 1, r: '1 : 1', nm: '현척', sub: '실물과 같게' },
               { cx: 348, k: 2, r: '2 : 1', nm: '배척', sub: '실물보다 크게' }];
      P.forEach(function (p) {
        s += t(p.cx, 24, p.r, { a: 'm', b: 1, size: 18, c: C.blue }) + t(p.cx, 48, p.nm, { a: 'm', b: 1, size: 16, ans: 1 }) +
          t(p.cx, 70, p.sub, { a: 'm', size: 13, c: C.sub }) + part(p.cx, p.k);
      });
      s += t(240, 266, '앞 숫자가 크면 배척, 뒤 숫자가 크면 축척', { a: 'm', size: 14, c: C.sub, ans: 1 });
      s += t(240, 292, '치수 숫자는 척도와 상관없이 언제나 실물 치수', { a: 'm', size: 15, b: 1, c: C.orange, ans: 1 });
      return F.svg(480, 312, s);
    });

  add('w2-line-types', '선의 이름 = 굵기 × 모양 — 굵기 비율은 가는 선 : 굵은 선 : 아주 굵은 선 = 1 : 2 : 4',
    function (F) {
      var C = F.C, t = F.t, line = F.line, h = L(F);
      var s = '', x1 = 140, x2 = 300;
      function wave(y) {   /* 가는 파형 실선 — 파단선 */
        var d = 'M' + x1 + ',' + y, n = 8, step = (x2 - x1) / n;
        for (var i = 0; i < n; i++) d += ' Q' + (x1 + step * (i + 0.5)) + ',' + (y + (i % 2 ? 8 : -8)) + ' ' + (x1 + step * (i + 1)) + ',' + y;
        return F.path(d, { w: THIN });
      }
      var R = [
        ['외형선', '굵은 실선', function (y) { return line(x1, y, x2, y, { w: THICK + 0.4 }); }],
        ['숨은선', '가는 파선', function (y) { return h.hid(x1, y, x2, y); }],
        ['중심선', '가는 1점쇄선', function (y) { return h.cen(x1, y, x2, y); }],
        ['특수 지정선', '굵은 1점쇄선', function (y) { return h.cen(x1, y, x2, y, { w: THICK + 0.4 }); }],
        ['가상선', '가는 2점쇄선', function (y) { return h.pha(x1, y, x2, y); }],
        ['파단선', '가는 파형 실선', function (y) { return wave(y); }],
        ['치수선', '가는 실선 + 화살표', function (y) { return h.dl(x1, y, x2, y); }]
      ];
      R.forEach(function (r, i) {
        var y = 30 + i * 42;
        s += t(16, y, r[0], { b: 1, size: 16, ans: 1 }) + r[2](y) + t(316, y, r[1], { size: 14, c: C.sub });
        if (i) s += line(12, y - 21, 468, y - 21, { w: 1, c: C.edge });
      });
      /* 굵기 비율 */
      var y0 = 30 + 7 * 42 + 6;
      s += F.box(12, y0 - 18, 456, 64, { fill: C.grayL, c: C.grayM, w: 1, r: 8 });
      s += t(24, y0, '굵기 비율', { b: 1, size: 14 });
      [['가는', THIN, '1'], ['굵은', THIN * 2, '2'], ['아주 굵은', THIN * 4, '4']].forEach(function (r, i) {
        var x = 112 + i * 120;
        s += line(x, y0 + 22, x + 70, y0 + 22, { w: r[1] }) + t(x, y0, r[0], { size: 13, c: C.sub }) +
          t(x + 86, y0 + 22, r[2], { a: 'm', size: 16, b: 1, c: C.blue });
      });
      return F.svg(480, y0 + 56, s);
    });

  add('w2-line-priority', '선이 겹치면 번호가 빠른 선 하나만 — 외형선 → 숨은선 → 절단선 → 중심선 → 무게중심선 → 치수보조선',
    function (F) {
      var C = F.C, t = F.t, line = F.line, box = F.box, h = L(F);
      var s = '', R = [
        ['외형선', function (x, y) { return line(x, y, x + 100, y, { w: THICK + 0.4 }); }],
        ['숨은선', function (x, y) { return h.hid(x, y, x + 100, y); }],
        ['절단선', function (x, y) { return h.cen(x + 16, y, x + 84, y) + line(x, y, x + 16, y, { w: THICK + 0.4 }) + line(x + 84, y, x + 100, y, { w: THICK + 0.4 }); }],
        ['중심선', function (x, y) { return h.cen(x, y, x + 100, y); }],
        ['무게중심선', function (x, y) { return h.pha(x, y, x + 100, y); }],
        ['치수보조선', function (x, y) { return h.thin(x, y, x + 100, y); }]
      ];
      R.forEach(function (r, i) {
        var col = i % 3, row = Math.floor(i / 3), x = 14 + col * 156, y = 20 + row * 96;
        var first = i === 0;
        s += box(x, y, 138, 70, { fill: first ? C.greenL : C.paper, c: first ? C.green : C.grayM, w: first ? 2 : 1.4 }) +
          F.num(x + 18, y + 20, i + 1, { c: first ? C.green : C.blue }) +
          t(x + 36, y + 21, r[0], { b: 1, size: r[0].length > 4 ? 15 : 16, halo: false, ans: 1 }) + r[1](x + 19, y + 50);
        if (col < 2) s += t(x + 147, y + 36, '›', { a: 'm', size: 24, c: C.sub, b: 1, halo: false });
      });
      s += t(240, 214, '보이는 것 → 안 보이는 것 → 자르는 곳 → 기준 → 치수', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 234, s);
    });

  /* ══════════════════ 2. 투상법 ══════════════════ */

  /* ㄴ자 블록 — 가로 BW · 안쪽 BD · 높이 BH, 왼쪽 BA 만큼만 높고 나머지는 BH1 높이 */
  var BW = 4, BD = 2.6, BH = 3, BA = 1.6, BH1 = 1.2;

  add('w2-third-angle', '제3각법의 여섯 투상도 — 정면도를 가운데 두고, 본 쪽에 그대로 놓는다 (배면도는 우측면도 오른쪽 끝)',
    function (F) {
      var C = F.C, t = F.t, line = F.line, box = F.box, h = L(F);
      var k = 26, g = 18, s = '';
      var w = BW * k, d = BD * k, hh = BH * k, a = BA * k, h1 = BH1 * k;
      var lx = 41, fx = lx + d + g, rx = fx + w + g, bx = rx + d + g;   /* 좌측 · 정면 · 우측 · 배면 왼쪽 x */
      var fy = 214, pTop = fy - hh - g - d, bTop = fy + g;                /* 정면도 바닥 · 평면도 위 · 저면도 위 */
      var W2 = 2.2;
      /* 정면도 — 높은 쪽이 왼쪽 */
      s += F.poly([[fx, fy], [fx + w, fy], [fx + w, fy - h1], [fx + a, fy - h1], [fx + a, fy - hh], [fx, fy - hh]], { close: 1, fill: C.blueL, w: W2 });
      /* 평면도 — 정면도 위, 아래 변 = 앞쪽 */
      s += box(fx, pTop, w, d, { fill: '#fff', r: 0, w: W2 }) + line(fx + a, pTop, fx + a, pTop + d, { w: W2 });
      /* 저면도 — 정면도 아래, 위 변 = 앞쪽. 턱은 밑면 위에 있어 숨은선 */
      s += box(fx, bTop, w, d, { fill: '#fff', r: 0, w: W2 }) + h.hid(fx + a, bTop, fx + a, bTop + d);
      /* 우측면도 — 정면도 오른쪽, 왼쪽 변 = 앞쪽. 턱 모서리가 보인다 */
      s += box(rx, fy - hh, d, hh, { fill: '#fff', r: 0, w: W2 }) + line(rx, fy - h1, rx + d, fy - h1, { w: W2 });
      /* 좌측면도 — 정면도 왼쪽, 오른쪽 변 = 앞쪽. 턱 모서리는 뒤에 가려 숨은선 */
      s += box(lx, fy - hh, d, hh, { fill: '#fff', r: 0, w: W2 }) + h.hid(lx, fy - h1, lx + d, fy - h1);
      /* 배면도 — 뒤에서 보니 높은 쪽이 오른쪽 */
      s += F.poly([[bx, fy], [bx + w, fy], [bx + w, fy - hh], [bx + w - a, fy - hh], [bx + w - a, fy - h1], [bx, fy - h1]], { close: 1, fill: '#fff', w: W2 });
      /* 이름표 */
      s += t(fx + (a + w) / 2, fy - (h1 + hh) / 2, '정면도', { a: 'm', b: 1, size: 15, c: C.blue, ans: 1 });
      s += t(fx - 10, pTop + d / 2, '평면도', { a: 'e', b: 1, size: 15, ans: 1 });
      s += t(fx - 10, bTop + d / 2, '저면도', { a: 'e', b: 1, size: 15, ans: 1 });
      s += t(lx + d / 2, fy + 18, '좌측면도', { a: 'm', b: 1, size: 14, ans: 1 });
      s += t(rx + d / 2, fy + 18, '우측면도', { a: 'm', b: 1, size: 14, ans: 1 });
      s += t(bx + w / 2, fy + 18, '배면도', { a: 'm', b: 1, size: 14, ans: 1 });
      s += t(fx + w + 26, pTop + 14, '위에서 본 것 → 위', { size: 13, c: C.sub });
      s += t(fx + w + 26, pTop + 34, '오른쪽에서 본 것 → 오른쪽', { size: 13, c: C.sub });
      s += t(fx + w + 26, bTop + d / 2, '눈 → 투상면 → 물체', { size: 14, b: 1, c: C.blue });
      return F.svg(480, bTop + d + 16, s);
    });

  add('w2-first-angle', '제3각법과 제1각법 — 평면도 · 우측면도 자리가 뒤집힌다. 표제란의 투상법 기호는 원뿔대를 옆(사다리꼴)과 끝(동심원)에서 본 모양',
    function (F) {
      var C = F.C, t = F.t, line = F.line, box = F.box, h = L(F);
      var s = h.divider(240, 12, 316);
      function vb(x, y, w, fill, col, name) { return box(x, y, w, 30, { fill: fill, c: col, r: 3, w: 1.6, label: name, size: 13 }); }
      s += t(120, 26, '제3각법', { a: 'm', b: 1, size: 18, c: C.blue, ans: 1 }) + t(120, 52, '눈 → 투상면 → 물체', { a: 'm', size: 14, b: 1 });
      s += t(360, 26, '제1각법', { a: 'm', b: 1, size: 18, ans: 1 }) + t(360, 52, '눈 → 물체 → 투상면', { a: 'm', size: 14, b: 1 });
      /* 배치 */
      s += vb(58, 84, 70, C.greenL, C.green, '평면도') + vb(58, 122, 70, C.blueL, C.blue, '정면도') + vb(136, 122, 80, C.orangeL, C.orange, '우측면도');
      s += vb(338, 160, 70, C.greenL, C.green, '평면도') + vb(338, 122, 70, C.blueL, C.blue, '정면도') + vb(252, 122, 80, C.orangeL, C.orange, '우측면도');
      s += t(120, 176, '평면도 위 · 우측면도 오른쪽', { a: 'm', size: 13, c: C.sub, b: 1 });
      s += t(360, 208, '평면도 아래 · 우측면도 왼쪽', { a: 'm', size: 13, c: C.sub, b: 1 });
      /* 투상법 기호 (투상도 제3각법 마스터 t-mark 에서 옮김) */
      function circles(cx, cy) {
        return F.circle(cx, cy, 26, { fill: 'none', w: 2.2 }) + F.circle(cx, cy, 13, { fill: 'none', w: 2.2 }) +
          line(cx, cy - 34, cx, cy + 34, { c: C.sub, w: 1, dash: 'center' });
      }
      function trap(x, cy) { /* 작은 쪽(높이 26)이 왼쪽, 큰 쪽(높이 52)이 오른쪽 */
        return F.poly([[x, cy - 13], [x + 58, cy - 26], [x + 58, cy + 26], [x, cy + 13]], { close: 1, w: 2.2 });
      }
      var cy = 262;
      s += t(120, 226, '기호', { a: 'm', size: 13, c: C.sub });
      s += t(360, 226, '기호', { a: 'm', size: 13, c: C.sub });
      s += circles(74, cy) + trap(124, cy) + line(36, cy, 196, cy, { c: C.sub, w: 1, dash: 'center' });
      s += trap(284, cy) + circles(404, cy) + line(270, cy, 446, cy, { c: C.sub, w: 1, dash: 'center' });
      s += t(120, 306, '동심원이 왼쪽', { a: 'm', size: 13, b: 1, c: C.blue });
      s += t(360, 306, '사다리꼴이 왼쪽', { a: 'm', size: 13, b: 1 });
      return F.svg(480, 324, s);
    });

  add('w2-iso-to-views', '입체도 → 3면도 — 화살표 쪽이 정면. 정면도 · 평면도는 가로 폭이, 정면도 · 우측면도는 높이가 같다. 가려진 모서리는 숨은선',
    function (F) {
      var C = F.C, t = F.t, line = F.line, box = F.box, h = L(F);
      var c30 = Math.cos(Math.PI / 6), s30 = 0.5;
      var B = 2.4;                                   /* 낮은 쪽 x 0..B, 높은 쪽 x B..BW (높은 쪽이 오른쪽) */
      var s = h.divider(222, 12, 330);
      /* ── 입체도 (등각) ── */
      var k = 26, ox = 50, oy = 196;
      function q(x, y, z) { return [ox + k * c30 * (x + y), oy + k * s30 * (x - y) - k * z]; }
      function pg(pts, fill) { return F.poly(pts, { close: 1, fill: fill, c: C.ink, w: 1.8 }); }
      s += t(111, 26, '입체도', { a: 'm', b: 1, size: 16 });
      s += pg([q(0, 0, BH1), q(B, 0, BH1), q(B, BD, BH1), q(0, BD, BH1)], C.blueL);
      s += pg([q(B, 0, BH), q(BW, 0, BH), q(BW, BD, BH), q(B, BD, BH)], C.blueL);
      s += pg([q(BW, 0, 0), q(BW, 0, BH), q(BW, BD, BH), q(BW, BD, 0)], C.grayM);
      s += pg([q(0, 0, 0), q(BW, 0, 0), q(BW, 0, BH), q(B, 0, BH), q(B, 0, BH1), q(0, 0, BH1)], C.grayL);
      var fc = q(BW / 2, 0, 0.3);                    /* 앞면 아래쪽 가운데 — 정면 화살표가 가리키는 곳 */
      s += F.arrow(fc[0] - 40 * c30, fc[1] + 40 * s30 + 8, fc[0] - 4, fc[1] + 6, { c: C.red, w: 2.6, head: 12 });
      s += t(fc[0] - 40 * c30 - 6, fc[1] + 40 * s30 + 22, '정면', { a: 'm', b: 1, size: 15, c: C.red });
      /* ── 3면도 (제3각법) ── */
      var kk = 22, fx = 250, fy = 262, g = 18;
      var w = BW * kk, d = BD * kk, hh = BH * kk, b = B * kk, h1 = BH1 * kk;
      var pTop = fy - hh - g - d, rx = fx + w + g;
      /* 정렬 안내선 (가는 회색) */
      var gc = { c: C.line };
      s += line(fx, fy - hh - 4, fx, pTop + d + 4, { w: 1, c: C.line, dash: '3 3' }) + line(fx + w, fy - h1 - 4, fx + w, pTop + d + 4, { w: 1, c: C.line, dash: '3 3' });
      s += line(fx + b + 4, fy - hh, rx - 4, fy - hh, { w: 1, c: C.line, dash: '3 3' });
      void gc;
      /* 정면도 — 낮은 쪽이 왼쪽 */
      s += F.poly([[fx, fy], [fx + w, fy], [fx + w, fy - hh], [fx + b, fy - hh], [fx + b, fy - h1], [fx, fy - h1]], { close: 1, fill: C.blueL, w: 2.2 });
      /* 평면도 — 턱 모서리가 보인다 */
      s += box(fx, pTop, w, d, { fill: '#fff', r: 0, w: 2.2 }) + line(fx + b, pTop, fx + b, pTop + d, { w: 2.2 });
      /* 우측면도 — 오른쪽 면 뒤로 낮은 쪽 턱이 가려진다 → 숨은선 */
      s += box(rx, fy - hh, d, hh, { fill: '#fff', r: 0, w: 2.2 }) + h.hid(rx, fy - h1, rx + d, fy - h1);
      s += t(fx + w / 2, fy + 18, '정면도', { a: 'm', b: 1, size: 15, c: C.blue, ans: 1 });
      s += t(fx + w / 2, pTop - 14, '평면도', { a: 'm', b: 1, size: 15, ans: 1 });
      s += t(rx + d / 2, fy + 18, '우측면도', { a: 'm', b: 1, size: 15, ans: 1 });
      s += F.callout(rx + d - 8, fy - h1, rx + d + 14, fy - h1 - 26, '숨은선', { a: 's', b: 1, size: 14, ans: 1 });
      s += t(350, 300, '정면도 ↔ 평면도 : 가로 폭이 같다', { a: 'm', size: 13, c: C.sub });
      s += t(350, 320, '정면도 ↔ 우측면도 : 높이가 같다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 338, s);
    });

  add('w2-aux-views', '보조 투상도는 경사면과 맞선 방향에서 본 실제 모양, 부분 확대도는 작은 곳을 원으로 두르고 글자 · 척도를 적어 크게',
    function (F) {
      var C = F.C, t = F.t, line = F.line, h = L(F);
      var s = h.divider(246, 12, 316);
      var r2 = Math.SQRT1_2, u = [r2, -r2], n = [r2, r2];        /* u: 경사면을 따라 위로 · n: 경사면에 수직(안쪽 아래) */
      function P(p, a, v) { return [p[0] + a * v[0], p[1] + a * v[1]]; }
      /* ── 정면도: 바닥판 + 45° 로 꺾여 올라간 팔 ── */
      var A0 = [92, 244], T = 14, LEN = 120;
      var A1 = P(A0, LEN, u), A0b = P(A0, T, n), A1b = P(A1, T, n);
      var botY = A0[1] + T, k0 = (botY - A0b[1]) / r2, inB = P(A0b, -k0, u);   /* 안쪽 선이 바닥에 닿는 점 */
      s += F.poly([[36, A0[1]], A0, A1, A1b, inB, [36, botY]], { close: 1, fill: C.blueL, w: 2.2 });
      /* 구멍(팔 끝 쪽) — 정면도에서는 숨은선 두 줄 + 중심선 */
      var hc = 90, hr = 12;
      [hc - hr, hc + hr].forEach(function (a) { var p = P(A0, a, u); s += h.hid(p[0], p[1], p[0] + T * n[0], p[1] + T * n[1]); });
      /* ── 보조 투상도: 경사면 위쪽(-n)으로 띄워, 경사면과 같은 기울기로 ── */
      var off = 64, O = P(A0, -off, n);                           /* 보조 투상도의 기준점(꺾인 곳에 맞춤) */
      function Q(a, b) { return [O[0] + a * u[0] + b * n[0], O[1] + a * u[1] + b * n[1]]; }   /* 경사면 좌표 → 화면 */
      var half = 28, pts = [Q(0, -half), Q(hc, -half)];
      for (var i = 0; i <= 12; i++) { var an = -Math.PI / 2 + Math.PI * i / 12; pts.push(Q(hc + half * Math.cos(an), half * Math.sin(an))); }
      pts.push(Q(0, half));
      s += F.poly(pts, { close: 1, fill: C.greenL, w: 2.2 });
      var hq = Q(hc, 0);
      s += F.circle(hq[0], hq[1], hr, { fill: '#fff', w: 2.2 });
      /* 투상선 (가는 실선) · 구멍 중심선 */
      [[0, half], [hc + half, 0]].forEach(function (p) {
        var a = Q(p[0], p[1]), bb = P(A0, p[0], u);
        if (p[0] > hc) bb = P(A0, hc + half > LEN ? LEN : hc + half, u);
        s += h.thin(a[0] + 4 * n[0], a[1] + 4 * n[1], bb[0] - 4 * n[0], bb[1] - 4 * n[1], { c: C.line });
      });
      var c1 = Q(hc, -half - 10), c2 = P(P(A0, hc, u), T + 10, n);
      s += h.cen(c1[0], c1[1], c2[0], c2[1]);
      var e1 = Q(hc - hr - 8, 0), e2 = Q(hc + hr + 8, 0);
      s += h.cen(e1[0], e1[1], e2[0], e2[1]);
      /* 이름표 */
      s += t(64, 280, '정면도', { a: 'm', b: 1, size: 15, c: C.blue });
      s += t(24, 92, '보조 투상도', { a: 's', b: 1, size: 15, c: C.green, ans: 1 });
      s += F.callout(P(A0, 40, u)[0] + 4, P(A0, 40, u)[1] + 4, 180, 236, '경사면', { a: 's', b: 1, size: 14 });
      s += t(124, 306, '경사면의 실제 모양(실형)이 보인다', { a: 'm', size: 13, c: C.sub });

      /* ── 부분 확대도 ── */
      var sx = 268, sy = 92, sw = 196, sh = 34, gx = 420, gw = 10, gd = 6;   /* 축 · 홈 자리 */
      s += F.poly([[sx, sy], [gx - gw / 2, sy], [gx - gw / 2, sy + gd], [gx + gw / 2, sy + gd], [gx + gw / 2, sy], [sx + sw, sy], [sx + sw, sy + sh], [sx, sy + sh]],
        { close: 1, fill: C.grayL, w: 2.2 });
      s += h.cen(sx - 8, sy + sh / 2, sx + sw + 8, sy + sh / 2);
      s += F.circle(gx, sy + 2, 20, { fill: 'none', c: C.ink, w: THIN });
      s += t(gx - 26, sy - 22, 'A', { a: 'm', b: 1, size: 16 });
      s += t(316, 70, '축 (주 투상도)', { a: 'm', size: 13, c: C.sub });
      /* 크게 그린 것 — 5배 */
      var Kx = 5, ccx = 360, ccy = 216, R = 54, top = ccy - 18;
      var gl = ccx - gw * Kx / 2, gr = ccx + gw * Kx / 2, gb = top + gd * Kx;
      var half2 = Math.sqrt(R * R - 18 * 18);
      s += F.circle(ccx, ccy, R, { fill: '#fff', c: C.sub, w: THIN });
      s += F.poly([[ccx - half2, top], [gl, top], [gl, gb], [gr, gb], [gr, top], [ccx + half2, top]], { w: 2.4 });
      s += t(ccx, ccy + R + 18, 'A (5 : 1)', { a: 'm', b: 1, size: 15 });
      s += t(ccx, ccy + R + 40, '부분 확대도', { a: 'm', b: 1, size: 15, c: C.orange, ans: 1 });
      s += F.arrow(gx - 4, sy + 26, ccx + 30, ccy - R - 4, { c: C.sub, w: 1.4, head: 9 });
      return F.svg(480, 330, s);
    });

})();

/* ─── figs-part1b.js ─── */
/* ── 상자 G · 그림 조각 1b — 2과목 제도통칙 뒤 8장 (단원 3 단면 · 치수 / 단원 4 기호) ──────────────
   이 조각은 나중에 `공유압 마스터/w-figs2.js` 로 그대로 이어 붙인다(G 본 세션이 합침).
   한 칸 = add('w2-…', '캡션 한 줄', function (F) { … return F.svg(w, h, body); });
   · F = window.FIG(공용 links/fig.js). 전역 이름은 WFIG2 만 쓴다(FIG · FIGS · SLIDEFIG 새로 만들기 금지).
   · 모두 새로 그렸다(교재 그림을 따라 그리지 않음). 기호 모양은 KS 제도 · 배관 · 용접 기호의 일반 꼴.
   · 정답이 되는 이름표는 { ans: 1 } (문제 · 슬라이드에서 labels:false 로 가림).
   · 확실하지 않은 기호(콕 · 턱걸이 이음 · 유니언 이음 · 신축 이음 · 비드)는 그리지 않았다.
   그림: w2-sections · w2-hatch-nocut · w2-dim-marks · w2-dim-chord-arc · w2-thread-draw ·
         w2-pipe-joints · w2-pipe-valves · w2-weld-basic
   ─────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  var W = window.WFIG2 = window.WFIG2 || {};
  function add(key, cap, draw) {
    var f = function (F) { return draw(F || window.FIG); };
    f.cap = cap;
    f.draw = function () { return draw(window.FIG); };
    W[key] = f;
  }

  /* ── 도우미 (이 조각 안에서만) ── */
  var PI = Math.PI;
  function r1(v) { return Math.round(v * 10) / 10; }
  /* 원호 위 점들 — 각도는 화면 좌표(도, 시계 방향 +) */
  function arcPts(cx, cy, r, a0, a1, k) {
    var p = [], n = k || 24;
    for (var i = 0; i <= n; i++) { var a = (a0 + (a1 - a0) * i / n) * PI / 180; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return p;
  }
  /* 화살촉(채운 삼각형) — (x,y) 가 끝, ang 은 화살이 향하는 방향(라디안) */
  function tip(x, y, ang, s, c) {
    var a1 = ang + PI * 0.85, a2 = ang - PI * 0.85;
    return '<polygon points="' + r1(x) + ',' + r1(y) + ' ' + r1(x + s * Math.cos(a1)) + ',' + r1(y + s * Math.sin(a1)) +
      ' ' + r1(x + s * Math.cos(a2)) + ',' + r1(y + s * Math.sin(a2)) + '" fill="' + c + '"/>';
  }
  /* 원호 치수선 — 양 끝 화살촉(호를 따라 바깥쪽으로) */
  function arcDim(F, cx, cy, r, a0, a1, c) {
    c = c || F.C.ink;
    var pts = arcPts(cx, cy, r, a0, a1, 30), s = F.poly(pts, { c: c, w: 1 });
    var A0 = a0 * PI / 180, A1 = a1 * PI / 180, dir = a1 > a0 ? 1 : -1;
    /* 접선 방향: 각이 줄어드는 쪽(시작점) · 느는 쪽(끝점) */
    s += tip(pts[0][0], pts[0][1], A0 - dir * PI / 2, 9, c);
    s += tip(pts[pts.length - 1][0], pts[pts.length - 1][1], A1 + dir * PI / 2, 9, c);
    return s;
  }
  /* 45° 해칭 — rings(닫힌 다각형 여럿, 구멍 포함) 안에만. dir 1 = 「/」, 2 = 「\」 */
  function hatchIn(F, rings, o) {
    o = o || {};
    var gap = (o.gap || 8) * Math.SQRT2, dir = o.dir || 1, out = '';
    var xs = [], ys = [];
    rings.forEach(function (R) { R.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
    var f = dir === 1 ? function (p) { return p[0] + p[1]; } : function (p) { return p[1] - p[0]; };
    var lo = Infinity, hi = -Infinity;
    rings.forEach(function (R) { R.forEach(function (p) { var v = f(p); if (v < lo) lo = v; if (v > hi) hi = v; }); });
    for (var k = lo + gap / 2 + (o.shift || 0); k < hi; k += gap) {
      var hits = [];
      rings.forEach(function (R) {
        for (var i = 0; i < R.length; i++) {
          var a = R[i], b = R[(i + 1) % R.length], fa = f(a) - k, fb = f(b) - k;
          if ((fa <= 0 && fb > 0) || (fb <= 0 && fa > 0)) {
            var u = fa / (fa - fb); hits.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
          }
        }
      });
      hits.sort(function (p, q) { return p[0] - q[0]; });
      for (var j = 0; j + 1 < hits.length; j += 2) {
        out += F.line(hits[j][0], hits[j][1], hits[j + 1][0], hits[j + 1][1], { c: o.c || F.C.ink, w: o.w || 1 });
      }
    }
    return out;
  }
  function ring(pts) { return pts; }
  function rectR(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  function closed(F, pts, o) { o = o || {}; o.close = true; return F.poly(pts, o); }
  /* 파단선(가는 자유 실선) — 세로로 (x, y1)→(x, y2) 물결 */
  function wavePts(x, y1, y2, amp, n) {
    var p = [], k = n || 3;
    for (var i = 0; i <= 24; i++) { var u = i / 24; p.push([x + amp * Math.sin(u * k * PI), y1 + (y2 - y1) * u]); }
    return p;
  }
  function note(F, x, y, s, o) { o = o || {}; return F.t(x, y, s, { a: o.a || 'm', size: o.size || 13, c: o.c || F.C.sub, b: o.b }); }
  function name(F, x, y, s, o) { o = o || {}; return F.t(x, y, s, { a: o.a || 'm', size: o.size || 15, b: 1, ans: o.ans === undefined ? 1 : o.ans, c: o.c }); }
  function cline(F, x1, y1, x2, y2) { return F.line(x1, y1, x2, y2, { c: F.C.sub, w: 1, dash: 'center' }); }
  function divV(F, x, y1, y2) { return F.line(x, y1, x, y2, { c: F.C.grayM, w: 1.4, dash: '6 5' }); }
  function divH(F, y, x1, x2) { return F.line(x1, y, x2, y, { c: F.C.grayM, w: 1.4, dash: '6 5' }); }

  /* ═══ 1. 단면도 다섯 가지 ═══════════════════════════════ */
  add('w2-sections', '단면도 다섯 가지 — 어디를 어떻게 잘랐나(해칭 = 자른 면)',
    function (F) {
      var C = F.C, s = '', TH = { w: 2.2 };
      s += divV(F, 175, 14, 214) + divV(F, 345, 14, 214) + divH(F, 222, 14, 506) + divV(F, 262, 230, 432);
      /* 플랜지 붙은 부시 — 윗벽 · 아랫벽 다각형 */
      function wallUp(cx, cy) { return [[cx - 58, cy - 44], [cx - 34, cy - 44], [cx - 34, cy - 30], [cx + 58, cy - 30], [cx + 58, cy - 13], [cx - 58, cy - 13]]; }
      function wallDn(cx, cy) { return wallUp(cx, cy).map(function (p) { return [p[0], 2 * cy - p[1]]; }); }

      /* (1) 온단면도 */
      var cx = 90, cy = 98;
      s += hatchIn(F, [wallUp(cx, cy)]) + hatchIn(F, [wallDn(cx, cy)]);
      s += closed(F, wallUp(cx, cy), TH) + closed(F, wallDn(cx, cy), TH);
      s += cline(F, cx - 72, cy, cx + 72, cy);
      s += name(F, cx, 172, '온단면도') + note(F, cx, 194, '중심선 따라 전체를 자름');

      /* (2) 한쪽 단면도 — 위 반은 단면, 아래 반은 겉모양 */
      cx = 260;
      s += hatchIn(F, [wallUp(cx, cy)]) + closed(F, wallUp(cx, cy), TH);
      s += F.poly([[cx - 58, cy], [cx - 58, cy + 44], [cx - 34, cy + 44], [cx - 34, cy + 30], [cx + 58, cy + 30], [cx + 58, cy]], TH);
      s += cline(F, cx - 72, cy, cx + 72, cy);
      s += F.t(cx + 64, cy - 52, '단면', { a: 'e', size: 13, c: C.blue, b: 1 }) + F.t(cx + 64, cy + 52, '겉모양', { a: 'e', size: 13, c: C.blue, b: 1 });
      s += name(F, cx, 172, '한쪽 단면도') + note(F, cx, 194, '대칭물을 1/4 만 자름');

      /* (3) 부분 단면도 — 축 끝의 막힌 구멍만 조금 잘라 보임 */
      cx = 430;
      var x0 = cx - 66, x1 = cx + 66, yt = cy - 24, yb = cy + 24, wx = cx + 8;
      var wv = wavePts(wx, yt, yb, 5, 3);
      var outer = wv.concat([[x1, yb], [x1, yt]]);
      var hole = [[x1, cy - 9], [cx + 32, cy - 9], [cx + 32 - 5.2, cy], [cx + 32, cy + 9], [x1, cy + 9]];
      s += hatchIn(F, [outer, hole], { gap: 7 });
      s += closed(F, [[x0, yt], [x1, yt], [x1, yb], [x0, yb]], TH);
      s += F.poly(wv, { w: 1.2 });
      s += F.poly(hole.slice(0), { w: 2.2 });
      s += cline(F, x0 - 8, cy, x1 + 8, cy);
      s += F.callout(wx + 3, yb - 6, cx - 30, cy + 46, '파단선', { size: 13 });
      s += name(F, cx, 172, '부분 단면도') + note(F, cx, 194, '필요한 곳만 · 경계는 파단선');

      /* (4) 회전 도시 단면도 — 암(팔)의 단면을 90° 돌려 그 자리에 */
      cx = 138; cy = 318;
      var bl = cx - 82, br = cx + 84, rl = 26, rr = 19, hy = 11;
      var xl = bl + Math.sqrt(rl * rl - hy * hy), xr = br - Math.sqrt(rr * rr - hy * hy);
      s += F.path('M' + r1(xl) + ',' + (cy + hy) + ' A' + rl + ' ' + rl + ' 0 1 1 ' + r1(xl) + ',' + (cy - hy), TH);
      s += F.path('M' + r1(xr) + ',' + (cy - hy) + ' A' + rr + ' ' + rr + ' 0 1 1 ' + r1(xr) + ',' + (cy + hy), TH);
      s += F.circle(bl, cy, 11, { fill: 'none', w: 2.2 }) + F.circle(br, cy, 8, { fill: 'none', w: 2.2 });
      s += F.line(xl, cy - hy, xr, cy - hy, TH) + F.line(xl, cy + hy, xr, cy + hy, TH);
      var ell = arcPts(cx, cy, 1, 0, 360, 40).map(function (p) { return [cx + (p[0] - cx) * 7, cy + (p[1] - cy) * hy]; });
      s += hatchIn(F, [ell], { gap: 4.5, w: 0.9 });
      s += closed(F, ell, { w: 1.1 });
      s += cline(F, bl - 34, cy, br + 28, cy) + cline(F, bl, cy - 34, bl, cy + 34) + cline(F, br, cy - 27, br, cy + 27);
      s += F.callout(cx + 4, cy - hy - 1, cx + 26, cy - 48, '가는 실선', { size: 13, a: 's' });
      s += name(F, cx, 382, '회전 도시 단면도') + note(F, cx, 404, '암 · 리브 · 훅의 단면을 90° 돌림');

      /* (5) 계단 단면도 — 평면도 위의 꺾인 절단선 */
      cx = 388; cy = 312;
      s += closed(F, rectR(cx - 90, cy - 52, 180, 100), TH);
      var h1 = [cx - 48, cy - 18], h2 = [cx + 46, cy + 16];
      s += F.circle(h1[0], h1[1], 12, { fill: 'none', w: 2.2 }) + F.circle(h2[0], h2[1], 12, { fill: 'none', w: 2.2 }) + F.circle(h2[0], h2[1], 19, { fill: 'none', w: 2.2 });
      var path = [[cx - 104, h1[1]], [cx - 2, h1[1]], [cx - 2, h2[1]], [cx + 104, h2[1]]];
      s += F.poly(path, { c: C.ink, w: 1, dash: 'center' });
      /* 끝 · 꺾인 곳은 굵게 */
      s += F.line(cx - 104, h1[1], cx - 92, h1[1], { w: 3 }) + F.line(cx + 92, h2[1], cx + 104, h2[1], { w: 3 });
      s += F.poly([[cx - 12, h1[1]], [cx - 2, h1[1]], [cx - 2, h1[1] + 10]], { w: 3 }) + F.poly([[cx - 2, h2[1] - 10], [cx - 2, h2[1]], [cx + 8, h2[1]]], { w: 3 });
      /* 보는 방향 화살표 — 절단선에 직각 */
      s += F.arrow(cx - 100, h1[1], cx - 100, h1[1] - 26, { w: 2, head: 10 }) + F.arrow(cx + 100, h2[1], cx + 100, h2[1] - 26, { w: 2, head: 10 });
      s += F.t(cx - 112, h1[1] - 22, 'A', { a: 'm', size: 15, b: 1, c: C.red }) + F.t(cx + 6, h1[1] - 10, 'B', { a: 's', size: 15, b: 1, c: C.red }) +
        F.t(cx - 8, h2[1] + 12, 'C', { a: 'e', size: 15, b: 1, c: C.red }) + F.t(cx + 112, h2[1] - 22, 'D', { a: 'm', size: 15, b: 1, c: C.red });
      s += name(F, cx, 382, '계단 단면도') + note(F, cx, 404, '꺾어 자른 곳에 A · B · C · D');
      return F.svg(520, 432, s);
    });

  /* ═══ 2. 해칭과 자르지 않는 부품 ═══════════════════════════ */
  add('w2-hatch-nocut', '해칭 — 맞닿은 부품은 방향을 달리, 축은 길이 방향으로 자르지 않는다',
    function (F) {
      var C = F.C, s = '', TH = { w: 2.2 };
      var yt = 140, yb = 190, cy = 165;
      var p1 = [[86, 86], [168, 86], [168, 246], [86, 246]], p2 = [[168, 102], [252, 102], [252, 230], [168, 230]];
      s += hatchIn(F, [[[86, 86], [168, 86], [168, yt], [86, yt]]], { dir: 1, gap: 8 }) + hatchIn(F, [[[86, yb], [168, yb], [168, 246], [86, 246]]], { dir: 1, gap: 8 });
      s += hatchIn(F, [[[168, 102], [252, 102], [252, yt], [168, yt]]], { dir: 2, gap: 8 }) + hatchIn(F, [[[168, yb], [252, yb], [252, 230], [168, 230]]], { dir: 2, gap: 8 });
      s += closed(F, p1, TH) + closed(F, p2, TH);
      /* 축 — 해칭 없이 겉모양(흰 바탕으로 덮어 그림) */
      s += F.box(30, yt, 268, yb - yt, { fill: C.paper, c: C.ink, w: 2.2, r: 0 });
      s += F.line(36, yt, 30, yt + 6, { w: 1.4 }) + F.line(36, yb, 30, yb - 6, { w: 1.4 });
      s += cline(F, 18, cy, 312, cy);
      s += F.callout(116, 100, 110, 40, '부품 ① 45° 해칭', { size: 14, a: 'm' });
      s += F.callout(222, 116, 240, 64, '부품 ② 방향을 반대로', { size: 14, a: 'm' });
      s += F.callout(70, 176, 60, 270, '축: 자르지 않는다', { size: 14, a: 's', ans: 1, b: 1 });
      s += note(F, 165, 298, '해칭 = 가는 실선 45° · 간격 2~3 mm', { size: 13 }) + note(F, 165, 316, '같은 부품은 어디서나 같게', { size: 13 });
      /* 오른쪽 — 자르지 않는 부품 목록 */
      s += F.box(330, 40, 172, 236, { fill: C.yellowL, c: C.grayM, w: 1.2, r: 10 });
      s += F.t(416, 64, '길이 방향으로', { a: 'm', size: 15, b: 1 }) + F.t(416, 84, '자르지 않는 것', { a: 'm', size: 15, b: 1 });
      var L = ['축 · 핀 · 볼트', '너트 · 와셔 · 키', '리벳 · 작은 나사', '베어링 볼 · 롤러', '리브 · 바퀴의 암', '기어의 이'];
      L.forEach(function (x, i) { s += F.t(346, 116 + i * 26, '· ' + x, { size: 14 }); });
      return F.svg(520, 334, s);
    });

  /* ═══ 3. 치수 보조기호 ═══════════════════════════════════ */
  add('w2-dim-marks', '치수 보조기호 — 숫자 앞의 기호가 무엇을 재었는지 알려 준다',
    function (F) {
      var C = F.C, s = '', TH = { w: 2.2 }, B = C.blue;
      var cols = [87, 260, 433], rows = [16, 146, 276];
      s += divV(F, 173, 12, 398) + divV(F, 347, 12, 398) + divH(F, 140, 12, 508) + divH(F, 270, 12, 508);
      function cell(i) { return { x: cols[i % 3], y: rows[Math.floor(i / 3)] }; }
      var nm = ['지름', '반지름', '정사각형 한 변', '45° 모따기', '판 두께', '피치', '구의 지름', '구의 반지름', '호의 길이'];
      var x, y, c;
      /* φ30 */
      c = cell(0); x = c.x; y = c.y + 52;
      s += F.circle(x, y, 32, { fill: 'none', w: 2.2 }) + cline(F, x - 40, y, x + 40, y) + cline(F, x, y - 40, x, y + 40);
      s += F.dim(x - 26, y + 18.4, x + 26, y - 18.4, 'φ30', { c: B, size: 15 });
      /* R5 */
      c = cell(1); x = c.x; y = c.y + 54;
      s += F.path('M' + (x - 54) + ',' + (y + 30) + ' L' + (x - 54) + ',' + (y - 32) + ' L' + (x + 14) + ',' + (y - 32) +
        ' A24 24 0 0 1 ' + (x + 38) + ',' + (y - 8) + ' L' + (x + 38) + ',' + (y + 30) + ' Z', TH);
      s += F.line(x + 14, y - 8, x + 14 + 24 * 0.707, y - 8 - 24 * 0.707, { c: B, w: 1 }) + tip(x + 14 + 24 * 0.707, y - 8 - 24 * 0.707, -PI / 4, 9, B);
      s += F.t(x + 4, y + 6, 'R5', { a: 'm', size: 15, c: B });
      /* □20 */
      c = cell(2); x = c.x; y = c.y + 58;
      s += F.box(x - 40, y - 22, 96, 44, { fill: 'none', c: C.ink, w: 2.2, r: 0 });
      s += F.dim(x - 40, y + 22, x - 40, y - 22, '□20', { off: 16, c: B, size: 15 });
      /* C2 */
      c = cell(3); x = c.x; y = c.y + 60;
      s += closed(F, [[x - 56, y - 26], [x + 14, y - 26], [x + 30, y - 10], [x + 30, y + 30], [x - 56, y + 30]], TH);
      s += F.callout(x + 22, y - 18, x + 46, y - 44, 'C2', { c: B, tc: B, size: 15, a: 's' });
      /* t3 */
      c = cell(4); x = c.x; y = c.y + 56;
      s += F.box(x - 56, y - 30, 112, 60, { fill: 'none', c: C.ink, w: 2.2, r: 0 }) + F.circle(x - 32, y, 8, { fill: 'none', w: 2.2 }) + F.circle(x + 32, y, 8, { fill: 'none', w: 2.2 });
      s += F.t(x, y, 't3', { a: 'm', size: 16, c: B });
      /* p1.5 — 나사산 */
      c = cell(5); x = c.x; y = c.y + 66;
      var zz = [];
      for (var i = 0; i <= 8; i++) zz.push([x - 56 + i * 14, y + (i % 2 ? 12 : -12)]);
      s += F.poly(zz, TH);
      s += F.line(x - 28, y - 14, x - 28, y - 40, { c: B, w: 1 }) + F.line(x, y - 14, x, y - 40, { c: B, w: 1 });
      s += F.dim(x - 28, y - 34, x, y - 34, '', { c: B }) + F.t(x - 14, y - 50, 'p1.5', { a: 'm', size: 15, c: B });
      /* Sφ12 */
      c = cell(6); x = c.x; y = c.y + 46;
      s += F.box(x - 9, y + 22, 18, 28, { fill: 'none', c: C.ink, w: 2.2, r: 0 });
      s += F.circle(x, y, 28, { fill: C.paper, w: 2.2 });
      s += F.dim(x - 28, y, x + 28, y, 'Sφ12', { c: B, size: 15 });
      /* SR6 — 핀 끝의 구면 */
      c = cell(7); x = c.x; y = c.y + 58;
      var rr = 26, sag = rr - Math.sqrt(rr * rr - 18 * 18), ccx = x + 10 + sag - rr;
      s += F.path('M' + (x + 10) + ',' + (y - 18) + ' L' + (x - 56) + ',' + (y - 18) + ' L' + (x - 56) + ',' + (y + 18) + ' L' + (x + 10) + ',' + (y + 18) +
        ' A' + rr + ' ' + rr + ' 0 0 0 ' + (x + 10) + ',' + (y - 18), TH);
      var ex = ccx + rr * Math.cos(-PI / 5), ey = y + rr * Math.sin(-PI / 5);
      s += F.line(ccx, y, ex, ey, { c: B, w: 1 }) + tip(ex, ey, -PI / 5, 9, B) + F.t(x + 24, y - 34, 'SR6', { a: 'm', size: 15, c: B });
      /* 호의 길이 ⌒40 */
      c = cell(8); x = c.x; y = c.y + 98;
      s += F.poly(arcPts(x, y, 46, -145, -35, 30), TH);
      var lx = x + 46 * Math.cos(-145 * PI / 180), rx = x + 46 * Math.cos(-35 * PI / 180), ay = y + 46 * Math.sin(-35 * PI / 180);
      s += F.line(lx, ay - 3, lx, ay - 34, { c: B, w: 1 }) + F.line(rx, ay - 3, rx, ay - 34, { c: B, w: 1 });
      var R2 = Math.sqrt((rx - x) * (rx - x) + (ay - 28 - y) * (ay - 28 - y)), aa = Math.atan2(ay - 28 - y, rx - x) * 180 / PI;
      s += arcDim(F, x, y, R2, -180 - aa, aa, B);
      s += F.t(x, y - R2 - 12, '40', { a: 'm', size: 15, c: B }) + F.path('M' + (x - 9) + ',' + r1(y - R2 - 21) + ' Q' + x + ',' + r1(y - R2 - 31) + ' ' + (x + 9) + ',' + r1(y - R2 - 21), { c: B, w: 1.4 });
      for (var k = 0; k < 9; k++) { c = cell(k); s += name(F, c.x, c.y + 112, nm[k]); }
      return F.svg(520, 404, s);
    });

  /* ═══ 4. 현 · 호 · 각도 + 숫자 표시 ══════════════════════════ */
  add('w2-dim-chord-arc', '현은 직선 치수선, 호는 원호 치수선 + 숫자 위 ⌒, 각도는 꼭짓점 중심 원호 — 숫자에 붙는 표시',
    function (F) {
      var C = F.C, s = '', TH = { w: 2.2 }, B = C.blue;
      s += divV(F, 173, 14, 216) + divV(F, 347, 14, 216) + divH(F, 226, 14, 506);
      function part(cx) {
        var cy = 210, r = 100, a = 35 * PI / 180, hx = r * Math.sin(a), ey = cy - r * Math.cos(a);
        return { cx: cx, cy: cy, r: r, hx: hx, ey: ey,
          s: F.poly(arcPts(cx, cy, r, -90 - 35, -90 + 35, 30).concat([[cx + hx, 150], [cx - hx, 150]]), { w: 2.2, close: true }) };
      }
      /* 현 */
      var P = part(87);
      s += P.s + F.line(P.cx - P.hx, P.ey - 4, P.cx - P.hx, 58, { c: B, w: 1 }) + F.line(P.cx + P.hx, P.ey - 4, P.cx + P.hx, 58, { c: B, w: 1 });
      s += F.dim(P.cx - P.hx, 66, P.cx + P.hx, 66, '50', { c: B, size: 15 });
      s += name(F, P.cx, 172, '현의 길이') + note(F, P.cx, 194, '직선 치수선');
      /* 호 */
      P = part(260);
      s += P.s + F.line(P.cx - P.hx, P.ey - 4, P.cx - P.hx, 62, { c: B, w: 1 }) + F.line(P.cx + P.hx, P.ey - 4, P.cx + P.hx, 62, { c: B, w: 1 });
      var R2 = 140, aa = Math.asin(P.hx / R2) * 180 / PI;
      s += arcDim(F, P.cx, P.cy, R2, -90 - aa, -90 + aa, B);
      var ty = P.cy - R2 - 12;
      s += F.t(P.cx, ty, '58', { a: 'm', size: 15, c: B }) + F.path('M' + (P.cx - 9) + ',' + r1(ty - 9) + ' Q' + P.cx + ',' + r1(ty - 19) + ' ' + (P.cx + 9) + ',' + r1(ty - 9), { c: B, w: 1.4 });
      s += name(F, P.cx, 172, '호의 길이') + note(F, P.cx, 194, '원호 치수선 + 숫자 위 ⌒');
      /* 각도 */
      var vx = 380, vy = 150, L = 120;
      s += F.line(vx, vy, vx + L, vy, TH) + F.line(vx, vy, vx + L * Math.cos(-PI / 3), vy + L * Math.sin(-PI / 3), TH);
      s += arcDim(F, vx, vy, 82, -60, 0, B) + F.t(vx + 98 * Math.cos(-PI / 6), vy + 98 * Math.sin(-PI / 6), '60°', { a: 'm', size: 15, c: B });
      s += name(F, 433, 172, '각도') + note(F, 433, 194, '꼭짓점 중심 원호');
      /* 아래 — 숫자에 붙는 표시 */
      var xs = [87, 260, 433], nm = ['비례하지 않음', '참고 치수', '정정 치수'], nn = ['밑줄', '괄호', '가운데 줄'];
      xs.forEach(function (x, i) {
        s += F.dim(x - 60, 290, x + 60, 290, '', { c: C.ink });
        s += F.line(x - 60, 280, x - 60, 300, { w: 1 }) + F.line(x + 60, 280, x + 60, 300, { w: 1 });
      });
      s += F.t(87, 274, '50', { a: 'm', size: 17 }) + F.line(76, 285, 98, 285, { w: 1.4 });
      s += F.t(260, 274, '(50)', { a: 'm', size: 17 });
      s += F.t(418, 274, '50', { a: 'm', size: 17, c: C.sub }) + F.line(406, 274, 430, 274, { c: C.red, w: 1.6 }) + F.t(450, 274, '52', { a: 'm', size: 17, c: C.red, b: 1 });
      xs.forEach(function (x, i) { s += note(F, x, 318, nn[i]) + name(F, x, 342, nm[i]); });
      return F.svg(520, 362, s);
    });

  /* ═══ 5. 나사 약도 ═══════════════════════════════════════ */
  add('w2-thread-draw', '나사 약도 — 손에 닿는 쪽은 굵은 실선, 골은 가는 실선(끝면은 3/4 원)',
    function (F) {
      var C = F.C, s = '', TH = { w: 2.4 }, TN = { w: 1, c: C.ink };
      s += divH(F, 188, 14, 506);
      /* 수나사 — 옆에서 */
      var cy = 104, Ro = 32, Ri = 25, x0 = 30, xb = 124, xe = 236;
      s += F.line(x0, cy - Ro, xe - 7, cy - Ro, TH) + F.line(x0, cy + Ro, xe - 7, cy + Ro, TH) + F.line(x0, cy - Ro, x0, cy + Ro, TH);
      s += F.line(xe - 7, cy - Ro, xe, cy - Ro + 7, TH) + F.line(xe - 7, cy + Ro, xe, cy + Ro - 7, TH) + F.line(xe, cy - Ro + 7, xe, cy + Ro - 7, TH);
      s += F.line(xb, cy - Ri, xe, cy - Ri, TN) + F.line(xb, cy + Ri, xe, cy + Ri, TN);
      s += F.line(xb, cy - Ro, xb, cy + Ro, TH);
      s += cline(F, x0 - 10, cy, xe + 12, cy);
      s += F.callout(70, cy - Ro, 90, 30, '바깥지름: 굵은 실선', { size: 14, a: 's', ans: 1 });
      s += F.callout(200, cy - Ri, 214, 54, '골: 가는 실선', { size: 14, a: 's', ans: 1 });
      s += F.callout(xb, cy + Ro, 92, 166, '완전 나사부 경계: 굵은 실선', { size: 14, a: 's' });
      s += F.t(22, 22, '수나사', { size: 15, b: 1, c: C.blue });
      /* 수나사 — 끝에서 */
      var ex = 426;
      s += F.circle(ex, cy, Ro, { fill: 'none', w: 2.4 });
      s += F.path('M' + (ex + Ri) + ',' + cy + ' A' + Ri + ' ' + Ri + ' 0 1 1 ' + ex + ',' + (cy - Ri), { w: 1 });
      s += cline(F, ex - 42, cy, ex + 42, cy) + cline(F, ex, cy - 42, ex, cy + 42);
      s += name(F, ex, 160, '골 = 가는 실선 3/4 원', { size: 14 }) + note(F, ex, 178, '끝에서 본 수나사');
      /* 암나사 — 블록을 잘라서 */
      cy = 282; var Ri2 = 22, Ro2 = 29, xL = 30, xR = 236, xd = 126, xt = 148, tipx = xd - Ri2 / Math.tan(PI / 3);
      var blk = [[xL, cy - 50], [xR, cy - 50], [xR, cy + 50], [xL, cy + 50]];
      var holeP = [[xR, cy - Ri2], [xd, cy - Ri2], [tipx, cy], [xd, cy + Ri2], [xR, cy + Ri2]];
      s += hatchIn(F, [blk, holeP], { gap: 8 });
      s += closed(F, blk, TH);
      s += F.poly(holeP, TH) + F.line(xR, cy - Ri2, xR, cy + Ri2, { c: C.paper, w: 3 });
      s += F.line(xt, cy - Ro2, xR, cy - Ro2, TN) + F.line(xt, cy + Ro2, xR, cy + Ro2, TN) + F.line(xt, cy - Ro2, xt, cy + Ro2, TH);
      s += cline(F, tipx - 12, cy, xR + 12, cy);
      s += F.t(22, 204, '암나사(단면)', { size: 15, b: 1, c: C.blue });
      s += F.callout(200, cy - Ri2, 240, 204, '안지름: 굵은 실선', { size: 14, a: 's', ans: 1 });
      s += F.callout(196, cy + Ro2, 232, 362, '골: 가는 실선', { size: 14, a: 's', ans: 1 });
      s += F.callout(tipx + 3, cy - 3, 130, 220, '드릴 끝 약 120°', { size: 14, a: 's' });
      s += note(F, 126, 362, '해칭은 안지름 굵은 선까지', { size: 13 });
      /* 암나사 — 끝에서 */
      cy = 282;
      s += F.circle(ex, cy, Ri2, { fill: 'none', w: 2.4 });
      s += F.path('M' + (ex + Ro2) + ',' + cy + ' A' + Ro2 + ' ' + Ro2 + ' 0 1 1 ' + ex + ',' + (cy - Ro2), { w: 1 });
      s += cline(F, ex - 40, cy, ex + 40, cy) + cline(F, ex, cy - 40, ex, cy + 40);
      s += note(F, ex, 334, '끝에서 본 암나사', { size: 13 }) + note(F, ex, 352, '안 원 굵게 · 바깥 3/4 원 가늘게', { size: 13 });
      return F.svg(520, 376, s);
    });

  /* ═══ 6. 배관 도시기호 — 접속 · 이음 · 유체 ═══════════════════ */
  add('w2-pipe-joints', '배관 도시기호 — 접속 점 · 이음 꼴 · 관 위에 적는 유체 글자',
    function (F) {
      var C = F.C, s = '', P = { w: 2.6 };
      var cols = [87, 260, 433];
      s += divH(F, 124, 14, 506) + divH(F, 240, 14, 506) + divV(F, 173, 14, 456) + divV(F, 347, 14, 456);
      /* 줄 1 — 접속 · 교차 · 계기 */
      var y = 52, x = cols[0];
      s += F.line(x - 60, y, x + 60, y, P) + F.line(x, y, x, y + 36, P) + F.circle(x, y, 5.5, { fill: C.ink, c: C.ink, w: 1 });
      s += name(F, x, 104, '접속(이어짐)');
      x = cols[1];
      s += F.line(x - 60, y + 8, x + 60, y + 8, P) + F.line(x, y - 22, x, y + 38, P);
      s += name(F, x, 104, '교차(안 이어짐)');
      x = cols[2];
      s += F.line(x - 60, y + 26, x + 60, y + 26, P) + F.line(x, y + 26, x, y + 4, P) + F.circle(x, y - 10, 15, { fill: C.paper, w: 2 }) + F.t(x, y - 10, 'P', { a: 'm', size: 16, b: 1 });
      s += name(F, x, 104, '압력계');
      /* 줄 2 — 이음 */
      y = 176;
      x = cols[0]; s += F.line(x - 60, y, x + 60, y, P) + F.line(x, y - 13, x, y + 13, { w: 2.6 });
      s += name(F, x, 216, '나사 이음');
      x = cols[1]; s += F.line(x - 60, y, x + 60, y, P) + F.line(x - 4, y - 15, x - 4, y + 15, { w: 2.6 }) + F.line(x + 4, y - 15, x + 4, y + 15, { w: 2.6 });
      s += name(F, x, 216, '플랜지 이음');
      x = cols[2]; s += F.line(x - 60, y, x + 60, y, P) + F.circle(x, y, 7, { fill: C.ink, c: C.ink, w: 1 });
      s += name(F, x, 216, '용접 이음');
      /* 줄 3 · 4 — 유체 글자 */
      var fl = [['A', '공기'], ['G', '가스'], ['O', '기름'], ['S', '수증기'], ['W', '물'], ['V', '증기']];
      fl.forEach(function (f, i) {
        var xx = cols[i % 3], yy = i < 3 ? 280 : 384;
        s += F.line(xx - 60, yy, xx - 14, yy, P) + F.line(xx + 14, yy, xx + 60, yy, P);
        s += F.t(xx, yy, f[0], { a: 'm', size: 20, b: 1, c: C.blue, halo: false });
        s += name(F, xx, yy + 38, f[1]);
      });
      return F.svg(520, 456, s);
    });

  /* ═══ 7. 밸브 기호 (배관) ═══════════════════════════════ */
  add('w2-pipe-valves', '배관 밸브 기호 — 마주 댄 두 삼각형(▷◁)에 무엇을 더했나',
    function (F) {
      var C = F.C, s = '', P = { w: 2.4 }, TW = { w: 2.2, fill: C.paper };
      var cols = [70, 200, 330, 460], rows = [70, 222];
      s += divH(F, 146, 14, 506) + divV(F, 135, 14, 290) + divV(F, 265, 14, 290) + divV(F, 395, 14, 290);
      function tri(pts, fill) { return closed(F, pts, { w: 2.2, fill: fill || C.paper }); }
      function bow(x, y, o) {
        o = o || {};
        return F.line(x - 50, y, x - 18, y, P) + F.line(x + 18, y, x + 50, y, P) +
          tri([[x - 18, y - 13], [x - 18, y + 13], [x, y]], o.fillL) + tri([[x + 18, y - 13], [x + 18, y + 13], [x, y]], o.fillR);
      }
      var it = [];
      /* 밸브 일반 · 게이트 */
      it.push(function (x, y) { return bow(x, y); });
      /* 글로브 — 가운데 점 */
      it.push(function (x, y) { return bow(x, y) + F.circle(x, y, 5, { fill: C.ink, c: C.ink, w: 1 }); });
      /* 체크 — 한쪽만 칠함 */
      it.push(function (x, y) { return bow(x, y, { fillL: C.ink }); });
      /* 볼 — 가운데 동그라미 */
      it.push(function (x, y) { return bow(x, y) + F.circle(x, y, 7, { fill: C.paper, c: C.ink, w: 2 }); });
      /* 안전 — 스프링 */
      it.push(function (x, y) {
        var z = [[x, y]], k;
        for (k = 1; k <= 6; k++) z.push([x + (k % 2 ? -7 : 7) + k * 2.2, y - k * 6]);
        z.push([x + 15, y - 40]);
        return bow(x, y + 14) + F.poly(z.map(function (p) { return [p[0], p[1] + 14]; }), { w: 1.8 });
      });
      /* 앵글 — 90° 꺾임 */
      it.push(function (x, y) {
        return F.line(x, y - 50, x, y - 18, P) + F.line(x + 18, y, x + 50, y, P) +
          tri([[x - 13, y - 18], [x + 13, y - 18], [x, y]]) + tri([[x + 18, y - 13], [x + 18, y + 13], [x, y]]);
      });
      /* 3방 — 세 갈래 */
      it.push(function (x, y) {
        return bow(x, y) + F.line(x, y + 18, x, y + 46, P) + tri([[x - 13, y + 18], [x + 13, y + 18], [x, y]]);
      });
      var nm = ['밸브 일반 · 게이트', '글로브 밸브', '체크 밸브', '볼 밸브', '안전 밸브', '앵글 밸브', '3방 밸브'];
      var nt = ['▷◁ 그대로', '가운데 검은 점', '한쪽만 칠함', '가운데 동그라미', '스프링 표시', '90° 꺾임', '세 갈래'];
      it.forEach(function (fn, i) {
        var x = cols[i % 4], y = rows[Math.floor(i / 4)] - (i === 5 ? -8 : 0) - (i === 6 ? 14 : 0);
        s += fn(x, y);
        var ly = i < 4 ? 112 : 266;
        s += name(F, x, ly, nm[i], { size: i === 0 ? 13.5 : 15 }) + note(F, x, ly + 20, nt[i]);
      });
      s += note(F, 458, 196, '공유압 기호의', { size: 13 }) + note(F, 458, 214, '체크 밸브와는', { size: 13 }) + note(F, 458, 232, '모양이 다르다', { size: 13 });
      return F.svg(520, 300, s);
    });

  /* ═══ 8. 용접 기호 ═══════════════════════════════════════ */
  add('w2-weld-basic', '용접 지시 — 기준선(실선) 쪽 기호는 화살표 쪽, 동일선(파선) 쪽 기호는 반대쪽을 용접',
    function (F) {
      var C = F.C, s = '', TH = { w: 2.2 }, R = C.red;
      s += divV(F, 260, 40, 212) + divH(F, 214, 14, 506) + divH(F, 292, 14, 506);
      function tjoint(ox, side) {
        var o = '';
        o += F.box(ox + 20, 150, 150, 18, { fill: C.grayL, c: C.ink, w: 2, r: 0 }) + F.box(ox + 84, 78, 18, 72, { fill: C.grayL, c: C.ink, w: 2, r: 0 });
        if (side === 'R') o += closed(F, [[ox + 102, 150], [ox + 102, 136], [ox + 116, 150]], { fill: R, c: R, w: 1 });
        else o += closed(F, [[ox + 84, 150], [ox + 84, 136], [ox + 70, 150]], { fill: R, c: R, w: 1 });
        return o;
      }
      function refline(ox, symSide) {
        var o = '', y = 70, xa = ox + 146, xb = ox + 236;
        o += F.line(xa, y, xb, y, { w: 2 }) + F.line(xa, y + 8, xb, y + 8, { w: 1.6, dash: '6 4' });
        o += F.line(xb, y, xb + 12, y - 9, { w: 2 }) + F.line(xb, y, xb + 12, y + 9, { w: 2 });
        o += F.arrow(xa, y, ox + 106, 146, { w: 2, head: 11 });
        var sx = ox + 186;
        if (symSide === 'solid') o += closed(F, [[sx, y], [sx, y - 15], [sx + 15, y]], { w: 2, fill: 'none', c: R });
        else o += closed(F, [[sx, y + 8], [sx, y + 23], [sx + 15, y + 8]], { w: 2, fill: 'none', c: R });
        return o;
      }
      s += tjoint(0, 'R') + refline(0, 'solid');
      s += F.t(162, 58, '실선', { a: 'm', size: 13, c: C.sub }) + F.t(162, 92, '파선', { a: 'm', size: 13, c: C.sub });
      s += F.t(130, 186, '기호가 실선 쪽 →', { a: 'm', size: 14 }) + name(F, 130, 205, '화살표 쪽을 용접', { size: 14 });
      s += tjoint(260, 'L') + refline(260, 'dashed');
      s += F.t(390, 186, '기호가 파선 쪽 →', { a: 'm', size: 14 }) + name(F, 390, 205, '반대쪽을 용접', { size: 14 });
      s += F.t(22, 26, '화살표 · 기준선 · 동일선 · 꼬리', { size: 14, b: 1, c: C.blue });
      /* 가운데 줄 — 깃발 · 동그라미 */
      var y = 254;
      s += F.line(40, y, 150, y, { w: 2 }) + F.arrow(40, y, 16, y + 26, { w: 2, head: 9 }) + F.line(40, y, 40, y - 26, { w: 2 }) +
        closed(F, [[40, y - 26], [60, y - 20], [40, y - 14]], { fill: C.ink, w: 1.4 });
      s += name(F, 166, y, '현장 용접', { a: 's', size: 15 }) + note(F, 166, y + 20, '꺾인 곳의 깃발', { a: 's' });
      s += F.line(290, y, 390, y, { w: 2 }) + F.arrow(290, y, 266, y + 26, { w: 2, head: 9 }) + F.circle(290, y, 8, { fill: 'none', w: 2 });
      s += name(F, 400, y, '온둘레 용접', { a: 's', size: 15 }) + note(F, 400, y + 20, '꺾인 곳 동그라미', { a: 's' });
      /* 아래 줄 — 기본 기호 */
      var nm = ['필릿', 'I형', 'V형', 'U형', 'X형', '플러그', '점', '심'];
      var yb = 344;
      nm.forEach(function (n, i) {
        var x = 40 + i * 63, o = { w: 2, c: R, fill: 'none' };
        s += F.line(x - 26, yb, x + 26, yb, { w: 1.6 });
        if (i === 0) s += closed(F, [[x - 8, yb], [x - 8, yb - 16], [x + 8, yb]], o);
        if (i === 1) s += F.line(x - 4, yb, x - 4, yb - 16, o) + F.line(x + 4, yb, x + 4, yb - 16, o);
        if (i === 2) s += F.poly([[x - 10, yb - 17], [x, yb], [x + 10, yb - 17]], o);
        if (i === 3) s += F.path('M' + (x - 11) + ',' + (yb - 20) + ' A11 11 0 0 0 ' + (x + 11) + ',' + (yb - 20), o) + F.line(x, yb - 9, x, yb, o);
        if (i === 4) s += F.poly([[x - 10, yb - 17], [x, yb], [x + 10, yb - 17]], o) + F.poly([[x - 10, yb + 17], [x, yb], [x + 10, yb + 17]], o);
        if (i === 5) s += F.box(x - 9, yb - 13, 18, 13, { fill: 'none', c: R, w: 2, r: 0 });
        if (i === 6) s += F.circle(x, yb - 9, 8, o);
        if (i === 7) s += F.circle(x, yb - 9, 8, o) + F.line(x - 14, yb - 12, x + 14, yb - 12, o) + F.line(x - 14, yb - 6, x + 14, yb - 6, o);
        s += name(F, x, yb + 36, n);
      });
      s += F.t(22, 310, '기본 기호(기준선 위)', { size: 14, b: 1, c: C.blue });
      return F.svg(520, 400, s);
    });

})();

/* ─── figs-part2.js ─── */
/* ── 상자 G · 그림 조각 2 — 2과목 기계요소 (w2-17 ~ w2-29) ──────────────
   이 조각은 나중에 `공유압 마스터/w-figs2.js` 로 그대로 이어 붙인다(G 본 세션이 합침).
   한 칸 = add('w2-…', '캡션 한 줄', function (F) { … return F.svg(w, h, body); });
   · F = window.FIG(공용 links/fig.js). 전역 이름은 WFIG2 만 쓴다(FIG · FIGS · SLIDEFIG 새로 만들기 금지).
   · 직접 그린다. 책 그림 금지. 같은 사용자의 이웃 도구 figs.js(기계요소설계 마스터 figs.js) 그림은
     그 도구 작성자 것이므로 그리기 코드를 옮겨 와 고쳐 써도 된다(도우미 함수는 이 조각 IIFE 안에 같이 넣는다).
   · 정답이 되는 이름표는 { ans: 1 } (문제 · 슬라이드에서 labels:false 로 가림).
   옮겨 고친 것(기계요소설계 마스터 figs.js): profiles → w2-thread-forms · keys → w2-keys · pins/spline → w2-pins-spline ·
     couplings → w2-couplings · load/brgcode → w2-bearings · gearaxes/rack → w2-gears · toothparts → w2-gear-parts ·
     belt/vbelt → w2-belt · combo/springk → w2-springs · brakes → w2-brakes · sscurve → w2-ss-curve.
   새로 그린 것: w2-loads · w2-bolts.
   ─────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  var W = window.WFIG2 = window.WFIG2 || {};
  function add(key, cap, draw) {
    var f = function (F) { return draw(F || window.FIG); };
    f.cap = cap;
    f.draw = function () { return draw(window.FIG); };
    W[key] = f;
  }

  /* ── 도우미 (기계요소설계 마스터 figs.js 에서 옮김) — F 를 받아 쓴다 ── */
  var PI = Math.PI;
  function r1(v) { return Math.round(v * 10) / 10; }
  function H(F) {
    var C = F.C, t = F.t, line = F.line, poly = F.poly, circle = F.circle, box = F.box;
    var h = {
      C: C,
      note: function (x, y, s, o) { o = o || {}; return t(x, y, s, { a: o.a || 'm', size: o.size || 13.5, c: o.c || C.sub, b: o.b, ans: o.ans }); },
      ttl: function (x, y, s, c, o) { o = o || {}; return t(x, y, s, { a: 'm', b: 1, size: 16, c: c || C.ink, ans: o.ans }); },
      divider: function (x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); },
      hdiv: function (y, x1, x2) { return line(x1, y, x2, y, { c: C.grayM, w: 1.4, dash: '6 5' }); },
      cline: function (x1, y1, x2, y2) { return line(x1, y1, x2, y2, { c: C.sub, w: 1, dash: 'center' }); },
      dot: function (x, y, r, c) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r || 3) + '" fill="' + (c || C.ink) + '"/>'; },
      arcPts: function (cx, cy, r, a0, a1, k) {
        var p = [], n = k || 18;
        for (var i = 0; i <= n; i++) { var a = (a0 + (a1 - a0) * i / n) * PI / 180; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
        return p;
      },
      gearPts: function (cx, cy, rp, z, m, rot) {
        var ra = rp + m, rr = rp - 1.25 * m, P = 2 * PI / z, a0 = (rot || 0) * PI / 180, pts = [];
        var prof = [[-0.5, rr], [-0.27, rr], [-0.15, ra], [0.15, ra], [0.27, rr]];
        for (var k = 0; k < z; k++) {
          var a = a0 + k * P;
          for (var j = 0; j < prof.length; j++) { var q = prof[j]; pts.push([cx + q[1] * Math.cos(a + q[0] * P), cy + q[1] * Math.sin(a + q[0] * P)]); }
        }
        return pts;
      },
      coil: function (x, y1, y2, w, n, o) {
        o = o || {};
        var pts = [[x, y1]], hh = (y2 - y1) / n;
        for (var i = 0; i < n; i++) { pts.push([x - w / 2, y1 + hh * (i + 0.25)]); pts.push([x + w / 2, y1 + hh * (i + 0.75)]); }
        pts.push([x, y2]);
        return poly(pts, { c: o.c || C.ink, w: o.w || 2.6 });
      },
      tangents: function (x1, y, ra, x2, rb, cross) {
        var d = x2 - x1, nx = cross ? (ra + rb) / d : (ra - rb) / d, ny = Math.sqrt(1 - nx * nx), out = [];
        [-1, 1].forEach(function (s) {
          var nn = [nx, s * ny];
          var p1 = [x1 + ra * nn[0], y + ra * nn[1]];
          var p2 = cross ? [x2 - rb * nn[0], y - rb * nn[1]] : [x2 + rb * nn[0], y + rb * nn[1]];
          out.push([p1, p2]);
        });
        return out;
      }
    };
    h.arcArrow = function (cx, cy, r, a0, a1, o) { return F.route(h.arcPts(cx, cy, r, a0, a1), o || {}); };
    h.arc = function (cx, cy, r, a0, a1, o) { return poly(h.arcPts(cx, cy, r, a0, a1, 30), o || {}); };
    h.gear = function (cx, cy, rp, z, m, o) {
      o = o || {};
      return poly(h.gearPts(cx, cy, rp, z, m, o.rot), { close: 1, fill: o.fill || C.grayL, c: o.c || C.ink, w: o.w || 1.4 }) +
        (o.hub === false ? '' : circle(cx, cy, o.hub || Math.max(5, rp * 0.2), { fill: '#fff', w: 1.4 }));
    };
    h.hexNut = function (x, y, w, hh, o) {
      o = o || {};
      return box(x, y, w, hh, { fill: o.fill || C.grayM, r: 2, w: 1.6 }) +
        line(x + w * 0.25, y, x + w * 0.25, y + hh, { c: C.sub, w: 1 }) + line(x + w * 0.75, y, x + w * 0.75, y + hh, { c: C.sub, w: 1 });
    };
    return h;
  }

  /* ═══════════ 2-1 하중 ═══════════ */
  add('w2-loads', '하중은 방향으로 다섯(인장 · 압축 · 굽힘 · 비틀림 · 전단), 시간으로 정하중 · 반복 · 교번(+ 충격)으로 나눈다',
    function (F) {
      var h = H(F), C = h.C, t = F.t, line = F.line, box = F.box, arrow = F.arrow, s = '';
      var xs = [52, 148, 244, 340, 436], cy = 84, red = { c: C.red, w: 2.6, head: 10 };
      for (var i = 1; i < 5; i++) s += h.divider(xs[i] - 48, 20, 150);
      /* 인장 — 밖으로 당김 */
      s += box(xs[0] - 26, cy - 9, 52, 18, { fill: C.grayL, r: 2 }) + arrow(xs[0] - 26, cy, xs[0] - 46, cy, red) + arrow(xs[0] + 26, cy, xs[0] + 46, cy, red);
      /* 압축 — 안으로 밈 */
      s += box(xs[1] - 22, cy - 9, 44, 18, { fill: C.grayL, r: 2 }) + arrow(xs[1] - 46, cy, xs[1] - 24, cy, red) + arrow(xs[1] + 46, cy, xs[1] + 24, cy, red);
      /* 굽힘 — 양 끝 받침, 가운데 누름 */
      s += box(xs[2] - 40, cy - 6, 80, 12, { fill: C.grayL, r: 2 }) +
        F.poly([[xs[2] - 34, cy + 6], [xs[2] - 42, cy + 20], [xs[2] - 26, cy + 20]], { close: 1, fill: C.grayM, w: 1.2 }) +
        F.poly([[xs[2] + 34, cy + 6], [xs[2] + 26, cy + 20], [xs[2] + 42, cy + 20]], { close: 1, fill: C.grayM, w: 1.2 }) +
        arrow(xs[2], cy - 40, xs[2], cy - 8, red);
      /* 비틀림 — 축 양끝을 반대로 돌림 */
      s += box(xs[3] - 36, cy - 8, 72, 16, { fill: C.grayL, r: 3 }) +
        h.arcArrow(xs[3] - 30, cy, 18, 120, 250, { c: C.red, w: 2.2, head: 8 }) + h.arcArrow(xs[3] + 30, cy, 18, -60, 70, { c: C.red, w: 2.2, head: 8 });
      /* 전단 — 엇갈린 한 쌍 */
      s += box(xs[4] - 30, cy - 22, 30, 22, { fill: C.grayL, r: 2 }) + box(xs[4], cy, 30, 22, { fill: C.grayL, r: 2 }) +
        line(xs[4] - 34, cy, xs[4] + 34, cy, { c: C.sub, w: 1, dash: '4 3' }) +
        arrow(xs[4] - 44, cy - 11, xs[4] - 32, cy - 11, red) + arrow(xs[4] + 44, cy + 11, xs[4] + 32, cy + 11, red);
      var nm = ['인장', '압축', '굽힘', '비틀림', '전단'];
      for (var j = 0; j < 5; j++) s += t(xs[j], 136, nm[j], { a: 'm', b: 1, ans: 1 });
      s += h.hdiv(162, 14, 466) + t(20, 184, '시간에 따라', { b: 1, size: 14, c: C.sub });
      /* 시간-하중 그래프 3칸 */
      var gx = [30, 186, 342], gw = 118, oy = 262, top = 206;
      var curves = [
        function (x) { return 'M' + x + ',' + (oy - 34) + ' H' + (x + gw - 10); },
        function (x) { var d = 'M' + x + ',' + oy; for (var k = 0; k < 3; k++) { var a = x + k * 36; d += ' Q' + (a + 9) + ',' + (oy - 80) + ' ' + (a + 18) + ',' + oy + ' L' + (a + 36) + ',' + oy; } return d; },
        function (x) { var d = 'M' + x + ',' + (oy - 22); for (var k = 0; k < 3; k++) { var a = x + k * 36; d += ' Q' + (a + 9) + ',' + (oy - 66) + ' ' + (a + 18) + ',' + (oy - 22) + ' Q' + (a + 27) + ',' + (oy + 22) + ' ' + (a + 36) + ',' + (oy - 22); } return d; }
      ];
      var gn = ['정하중', '반복하중', '교번하중'], gt = ['크기 · 방향 그대로', '한 방향으로 되풀이', '+ 와 − 가 바뀜'];
      for (var g = 0; g < 3; g++) {
        var base = g === 2 ? oy - 22 : oy;
        s += arrow(gx[g], oy + (g === 2 ? 0 : 0), gx[g], top, { c: C.ink, w: 1.2, head: 7 }) + arrow(gx[g], base, gx[g] + gw, base, { c: C.ink, w: 1.2, head: 7 });
        s += F.path(curves[g](gx[g]), { c: C.blue, w: 2.4 });
        s += t(gx[g] + gw / 2, 288, gn[g], { a: 'm', b: 1, ans: 1 }) + h.note(gx[g] + gw / 2, 308, gt[g]);
      }
      s += h.note(240, 330, '충격하중은 「짧은 시간에 갑자기」 — 시간에 따른 분류');
      return F.svg(480, 344, s);
    });

  /* ═══════════ 2-3 응력-변형률 선도 ═══════════ */
  add('w2-ss-curve', '연강을 당길 때 — 비례한도 → 탄성한도 → 상 · 하항복점 → 극한(인장)강도 → 파단',
    function (F) {
      var h = H(F), C = h.C, t = F.t, s = '', ox = 56, oy = 256, callout = F.callout;
      s += F.arrow(ox, oy, 462, oy, { c: C.ink, w: 1.6, head: 9 }) + F.arrow(ox, oy, ox, 20, { c: C.ink, w: 1.6, head: 9 });
      s += t(462, oy + 18, '변형률 ε', { a: 'e', size: 13.5, c: C.sub, b: 1 }) + t(ox + 8, 24, '응력 σ', { size: 13.5, c: C.sub, b: 1 });
      var d = 'M' + ox + ',' + oy + ' L100,128 L104,118 L110,100 L116,122 L124,116 L132,121 L140,117 C150,119 176,120 196,116 C246,80 300,58 336,58 C370,60 392,78 414,114';
      s += F.path(d, { c: C.ink, w: 2.6 });
      s += h.dot(100, 128, 4.5, C.green) + h.dot(104, 118, 4.5, C.purple) + h.dot(110, 100, 4.5, C.orange) + h.dot(116, 122, 4.5, C.orange) +
        h.dot(336, 58, 4.5, C.red) + t(414, 114, '✕', { a: 'm', size: 16, c: C.ink, b: 1 });
      s += callout(100, 128, 150, 196, '비례한도', { c: C.green, tc: C.green, b: 1, size: 14, ans: 1 });
      s += callout(104, 118, 150, 166, '탄성한도', { c: C.purple, tc: C.purple, b: 1, size: 14, ans: 1 });
      s += callout(110, 100, 100, 54, '상항복점', { c: C.orange, tc: C.orange, b: 1, size: 14, a: 'm', ans: 1 });
      s += callout(116, 122, 196, 140, '하항복점', { c: C.orange, tc: C.orange, b: 1, size: 14, ans: 1 });
      s += callout(336, 58, 336, 32, '극한(인장)강도', { c: C.red, tc: C.red, b: 1, size: 14, a: 'm', ans: 1 });
      s += t(424, 128, '파단', { size: 14, b: 1 });
      s += F.box(250, 196, 212, 46, { fill: C.grayL, r: 8, w: 1 });
      s += t(356, 211, '비례한도 안: σ = E × ε (훅의 법칙)', { a: 'm', size: 13, b: 1 }) +
        t(356, 230, '인장강도 = 최대하중 ÷ 처음 단면적', { a: 'm', size: 13, b: 1, c: C.red });
      return F.svg(480, 288, s);
    });

  /* ═══════════ 2-4 나사 ═══════════ */
  add('w2-thread-forms', '나사산의 모양 — 결합용은 삼각, 운동용은 사각 · 사다리꼴 · 톱니 · 둥근 · 볼 나사',
    function (F) {
      var h = H(F), C = h.C, t = F.t, poly = F.poly, path = F.path, s = '';
      var xs = [44, 122, 200, 278, 356, 434], Y = 110, base = 132;
      function body(pts) { return poly(pts.concat([[pts[pts.length - 1][0], base], [pts[0][0], base]]), { close: 1, fill: C.grayL, w: 2 }); }
      /* 삼각(60°) */
      (function (cx) { var x = cx - 32, pts = [], hh = 27.7;
        for (var i = 0; i < 2; i++) { pts.push([x + i * 32, Y]); pts.push([x + i * 32 + 16, Y - hh]); } pts.push([x + 64, Y]);
        s += body(pts) + t(cx, Y - hh - 12, '60°', { a: 'm', size: 13, c: C.blue, b: 1 }); })(xs[0]);
      /* 사각 */
      (function (cx) { var x = cx - 32, pts = [];
        for (var i = 0; i < 2; i++) { pts.push([x + i * 32, Y]); pts.push([x + i * 32, Y - 18]); pts.push([x + i * 32 + 16, Y - 18]); pts.push([x + i * 32 + 16, Y]); } pts.push([x + 64, Y]);
        s += body(pts); })(xs[1]);
      /* 사다리꼴 */
      (function (cx) { var x = cx - 32, pts = [[x, Y]];
        for (var i = 0; i < 2; i++) { pts.push([x + i * 32 + 2, Y]); pts.push([x + i * 32 + 7, Y - 18]); pts.push([x + i * 32 + 18, Y - 18]); pts.push([x + i * 32 + 23, Y]); } pts.push([x + 64, Y]);
        s += body(pts); })(xs[2]);
      /* 톱니 — 한쪽 면은 곧고 한쪽은 비스듬 */
      (function (cx) { var x = cx - 32, pts = [[x, Y]];
        for (var i = 0; i < 2; i++) { pts.push([x + i * 32 + 5, Y]); pts.push([x + i * 32 + 5, Y - 22]); pts.push([x + i * 32 + 14, Y - 22]); pts.push([x + i * 32 + 32, Y]); }
        s += body(pts); })(xs[3]);
      /* 둥근 */
      (function (cx) { var x = cx - 32, d = 'M' + x + ',' + Y;
        for (var i = 0; i < 2; i++) { var a = x + i * 32; d += ' C' + (a + 5) + ',' + Y + ' ' + (a + 6) + ',' + (Y - 20) + ' ' + (a + 16) + ',' + (Y - 20) + ' C' + (a + 26) + ',' + (Y - 20) + ' ' + (a + 27) + ',' + Y + ' ' + (a + 32) + ',' + Y; }
        s += path(d + ' L' + (x + 64) + ',' + base + ' L' + x + ',' + base + ' Z', { fill: C.grayL, w: 2 }); })(xs[4]);
      /* 볼 — 반원 홈 + 볼 */
      (function (cx) { var x = cx - 32, d = 'M' + x + ',' + (Y - 18);
        for (var i = 0; i < 2; i++) { var a = x + i * 32; d += ' L' + (a + 6) + ',' + (Y - 18) + ' A10 10 0 0 0 ' + (a + 26) + ',' + (Y - 18) + ' L' + (a + 32) + ',' + (Y - 18); }
        s += path(d + ' L' + (x + 64) + ',' + base + ' L' + x + ',' + base + ' Z', { fill: C.grayL, w: 2 });
        for (var j = 0; j < 2; j++) s += F.circle(x + j * 32 + 16, Y - 20, 8, { fill: C.orange, c: C.orange, w: 1 }); })(xs[5]);
      var nm = ['삼각', '사각', '사다리꼴', '톱니', '둥근', '볼'];
      for (var k = 0; k < 6; k++) s += t(xs[k], 154, nm[k], { a: 'm', b: 1, ans: 1 });
      s += path('M12,172 V180 H76 V172', { c: C.blue, w: 1.6 }) + t(44, 198, '결합용', { a: 'm', b: 1, c: C.blue, size: 14.5 });
      s += path('M90,172 V180 H468 V172', { c: C.orange, w: 1.6 }) + t(279, 198, '운동용 — 회전을 직선 운동으로', { a: 'm', b: 1, c: C.orange, size: 14.5 });
      s += h.hdiv(216, 14, 466);
      s += t(240, 240, '삼각 나사: 미터 M · 유니파이 60°, 관용 나사 55°', { a: 'm', size: 13.5, b: 1 });
      s += t(240, 264, '리드 L = 줄 수 n × 피치 p (한 바퀴에 나아가는 거리)', { a: 'm', size: 13.5, b: 1, c: C.purple });
      return F.svg(480, 282, s);
    });

  add('w2-bolts', '볼트 세 가지 — 관통 볼트(너트로 조임) · 탭 볼트(몸체에 직접) · 스터드 볼트(양끝 나사)',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, line = F.line, s = '';
      var xs = [80, 240, 400];
      s += h.divider(160, 14, 250) + h.divider(320, 14, 250);
      function plate(x, y, w, hh) { return box(x, y, w, hh, { fill: C.grayL, r: 1, w: 1.4 }) + F.hatch(x, y, w, hh, { gap: 9, c: C.grayM }); }
      function shank(x, y1, y2, thr) {
        var o = box(x - 9, y1, 18, y2 - y1, { fill: C.blueL, c: C.blue, r: 1, w: 1.4 });
        (thr || []).forEach(function (r) { for (var yy = r[0]; yy < r[1]; yy += 6) o += line(x - 9, yy, x + 9, yy + 4, { c: C.blue, w: 1 }); });
        return o;
      }
      /* 관통 볼트 — 두 판을 꿰고 너트 */
      var x = xs[0];
      s += plate(x - 60, 92, 120, 34) + plate(x - 60, 126, 120, 34);
      s += box(x - 11, 92, 22, 68, { fill: '#fff', c: '#fff', r: 0, w: 0 });
      s += shank(x, 74, 190, [[166, 190]]) + h.hexNut(x - 22, 60, 44, 14, { fill: C.blue }) + h.hexNut(x - 22, 162, 44, 16);
      /* 탭 볼트 — 위 판만 구멍, 아래 몸체에 암나사 */
      x = xs[1];
      s += plate(x - 60, 92, 120, 30) + plate(x - 60, 122, 120, 70);
      s += box(x - 11, 92, 22, 30, { fill: '#fff', c: '#fff', r: 0, w: 0 }) + box(x - 9, 122, 18, 40, { fill: '#fff', c: '#fff', r: 0, w: 0 });
      s += shank(x, 74, 162, [[124, 162]]) + h.hexNut(x - 22, 60, 44, 14, { fill: C.blue });
      /* 스터드 볼트 — 몸체에 박고 위에서 너트 */
      x = xs[2];
      s += plate(x - 60, 112, 120, 26) + plate(x - 60, 138, 120, 54);
      s += box(x - 11, 112, 22, 26, { fill: '#fff', c: '#fff', r: 0, w: 0 }) + box(x - 9, 138, 18, 34, { fill: '#fff', c: '#fff', r: 0, w: 0 });
      s += shank(x, 70, 172, [[72, 106], [140, 172]]) + h.hexNut(x - 22, 96, 44, 16);
      var nm = ['관통 볼트', '탭 볼트', '스터드 볼트'], nt = ['두 판을 뚫고 너트로', '몸체가 두꺼워 못 뚫을 때', '양끝 나사 · 몸체에 박음'];
      for (var i = 0; i < 3; i++) s += t(xs[i], 216, nm[i], { a: 'm', b: 1, ans: 1 }) + h.note(xs[i], 238, nt[i]);
      return F.svg(480, 254, s);
    });

  /* ═══════════ 2-5 키 · 핀 · 스플라인 ═══════════ */
  add('w2-keys', '키의 종류 — 축과 보스(바퀴통) 어디에 홈을 파는가 (단면)',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, circle = F.circle, path = F.path, s = '';
      var xs = [80, 240, 400], ys = [84, 266], R = 50, r = 30;
      s += h.divider(160, 14, 360) + h.divider(320, 14, 360) + h.hdiv(176, 14, 466);
      function boss(x, y) { return circle(x, y, R, { fill: C.grayL, w: 1.6 }); }
      function shaft(x, y) { return circle(x, y, r, { fill: C.blueL, c: C.blue }); }
      var KEY = { fill: C.orange, c: C.orange, r: 0, w: 1.2 };
      /* 1 안장 키 — 축은 그대로, 보스에만 홈 */
      var x = xs[0], y = ys[0], yb = y - Math.sqrt(r * r - 64);
      s += boss(x, y) + shaft(x, y) + path('M' + (x - 8) + ',' + r1(yb) + ' L' + (x - 8) + ',' + (y - r - 12) + ' L' + (x + 8) + ',' + (y - r - 12) + ' L' + (x + 8) + ',' + r1(yb) +
        ' A' + r + ' ' + r + ' 0 0 0 ' + (x - 8) + ',' + r1(yb) + ' Z', { fill: C.orange, c: C.orange, w: 1.2 });
      /* 2 평 키 — 축을 평평하게 깎음 */
      x = xs[1];
      var yf = y - r + 5, hx = Math.sqrt(r * r - (y - yf) * (y - yf));
      s += boss(x, y) + path('M' + r1(x - hx) + ',' + yf + ' A' + r + ' ' + r + ' 0 1 0 ' + r1(x + hx) + ',' + yf + ' Z', { fill: C.blueL, c: C.blue, w: 1.6 }) +
        box(x - 10, yf - 12, 20, 12, KEY);
      /* 3 묻힘 키 — 축 · 보스 양쪽 홈 */
      x = xs[2];
      s += boss(x, y) + shaft(x, y) + box(x - 8, y - r - 9, 16, 19, KEY);
      /* 4 반달 키 — 축에 깊은 원호 홈 */
      x = xs[0]; y = ys[1];
      s += boss(x, y) + shaft(x, y) + box(x - 7, y - r - 8, 14, 30, KEY) + F.line(x - 7, y - r + 22, x + 7, y - r + 22, { c: C.orange, w: 1.2 });
      /* 5 접선 키 — 접선 방향 두 쌍, 120° */
      x = xs[1];
      s += boss(x, y) + shaft(x, y);
      [-60, 60].forEach(function (a) {
        s += F.g(box(-4, -r - 8, 22, 12, KEY) + F.line(-4, -r + 4, 18, -r - 8, { c: '#fff', w: 1.2 }), { x: x, y: y, r: a });
      });
      s += h.arc(x, y, r + 16, -150, -30, { c: C.red, w: 1.2, dash: '4 3' }) + t(x, y - r - 30, '120°', { a: 'm', size: 13, b: 1, c: C.red });
      /* 6 원뿔 키 — 홈 없이 갈라진 원뿔통의 마찰 */
      x = xs[2];
      s += boss(x, y) + circle(x, y, r + 7, { fill: C.orangeL, c: C.orange, w: 1.4 }) + shaft(x, y) +
        box(x - 3, y - r - 9, 6, 11, { fill: '#fff', c: '#fff', r: 0, w: 0 });
      var nm = ['안장 키', '평 키', '묻힘(성크) 키', '반달 키', '접선 키', '원뿔 키'],
        nt = ['축 홈 없음 · 보스만', '축을 평평하게', '축 · 보스 양쪽 홈', '축에 깊은 원호 홈', '두 쌍을 120°로', '홈 없음 · 마찰'];
      for (var i = 0; i < 6; i++) {
        var cx = xs[i % 3], ty = i < 3 ? 150 : 332;
        s += t(cx, ty, nm[i], { a: 'm', b: 1, ans: 1 }) + h.note(cx, ty + 20, nt[i]);
      }
      return F.svg(480, 368, s);
    });

  add('w2-pins-spline', '핀 네 가지(위치 잡기 · 풀림 방지)와 스플라인 · 세레이션(큰 토크를 여러 이로)',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, line = F.line, circle = F.circle, poly = F.poly, s = '';
      var y0 = 32, gap = 42, x1 = 128, x2 = 270;
      var nm = ['평행 핀', '테이퍼 핀', '분할 핀', '스프링 핀'], nt = ['지름 일정 · 위치 결정', '기울기 1/50 · 작은 쪽 지름', '끝을 벌려 풀림 방지', '갈라진 관 · 탄성으로'];
      for (var i = 0; i < 4; i++) {
        var y = y0 + i * gap;
        s += t(18, y, nm[i], { b: 1, ans: 1 }) + h.note(x2 + 16, y, nt[i], { a: 's' });
        if (i) s += h.hdiv(y - gap / 2, 14, 466);
      }
      s += box(x1, y0 - 8, x2 - x1, 16, { fill: C.grayM, r: 8, w: 1.6 });
      s += poly([[x1, y0 + gap - 10], [x2, y0 + gap - 6], [x2, y0 + gap + 6], [x1, y0 + gap + 10]], { close: 1, fill: C.grayM, w: 1.6 });
      var y2 = y0 + 2 * gap;
      s += circle(x1 + 8, y2, 8, { fill: 'none', c: C.ink, w: 3 }) + line(x1 + 16, y2 - 4, x2 - 20, y2 - 4, { w: 3.2 }) + line(x1 + 16, y2 + 4, x2 - 20, y2 + 4, { w: 3.2 }) +
        poly([[x2 - 20, y2 - 4], [x2, y2 - 14]], { w: 3.2 }) + poly([[x2 - 20, y2 + 4], [x2, y2 + 14]], { w: 3.2 });
      var y3 = y0 + 3 * gap;
      s += box(x1, y3 - 9, x2 - x1, 18, { fill: C.grayM, r: 3, w: 1.6 }) + line(x1 + 4, y3 + 1, x2 - 4, y3 + 1, { c: '#fff', w: 2 });
      /* 아래 — 스플라인 · 세레이션 단면 */
      s += h.hdiv(y3 + 26, 14, 466);
      var cy = 268, xs = [80, 240, 400];
      s += circle(xs[0], cy, 52, { fill: C.grayL }) + circle(xs[0], cy, 34, { fill: C.blueL, c: C.blue }) + box(xs[0] - 8, cy - 43, 16, 19, { fill: C.orange, c: C.orange, r: 0, w: 1.2 });
      var p = [], z = 6, ro = 40, ri = 30;
      for (var k = 0; k < z; k++) {
        var a = k * 2 * PI / z - PI / 2, w1 = 0.2, w2 = 0.26;
        p.push([xs[1] + ri * Math.cos(a - PI / z), cy + ri * Math.sin(a - PI / z)]);
        p.push([xs[1] + ri * Math.cos(a - w2), cy + ri * Math.sin(a - w2)]);
        p.push([xs[1] + ro * Math.cos(a - w1), cy + ro * Math.sin(a - w1)]);
        p.push([xs[1] + ro * Math.cos(a + w1), cy + ro * Math.sin(a + w1)]);
        p.push([xs[1] + ri * Math.cos(a + w2), cy + ri * Math.sin(a + w2)]);
      }
      s += circle(xs[1], cy, 52, { fill: C.grayL }) + poly(p, { close: 1, fill: C.blueL, c: C.blue, w: 1.6 });
      var q = [], z2 = 28;
      for (var j = 0; j < z2; j++) {
        var b = j * 2 * PI / z2;
        q.push([xs[2] + 34 * Math.cos(b), cy + 34 * Math.sin(b)]);
        q.push([xs[2] + 40 * Math.cos(b + PI / z2), cy + 40 * Math.sin(b + PI / z2)]);
      }
      s += circle(xs[2], cy, 52, { fill: C.grayL }) + poly(q, { close: 1, fill: C.blueL, c: C.blue, w: 1.6 });
      var nm2 = ['키 하나', '스플라인', '세레이션'], nt2 = ['(비교용)', '턱 4~20개 · 축방향 이동', '작은 삼각 이 여러 개'];
      for (var m = 0; m < 3; m++) s += t(xs[m], 344, nm2[m], { a: 'm', b: 1, ans: m ? 1 : 0 }) + h.note(xs[m], 364, nt2[m]);
      return F.svg(480, 380, s);
    });

  /* ═══════════ 2-6 커플링 ═══════════ */
  add('w2-couplings', '커플링은 두 축이 놓인 관계로 고른다 — 일직선(플랜지 · 플렉시블) · 평행하게 어긋남(올덤) · 교차(유니버설)',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, line = F.line, path = F.path, s = h.divider(240, 14, 286) + h.hdiv(150, 14, 466);
      function sh(xa, ya, xb, yb) { return line(xa, ya, xb, yb, { c: C.blue, w: 12 }); }
      function fl(x, y) { return box(x, y - 32, 14, 64, { fill: C.grayM, r: 2, w: 1.4 }); }
      /* 플랜지 */
      s += h.cline(20, 70, 220, 70) + sh(24, 70, 104, 70) + sh(136, 70, 216, 70) + fl(104, 70) + fl(122, 70) + h.dot(120, 50, 3) + h.dot(120, 90, 3);
      s += t(120, 124, '플랜지 커플링', { a: 'm', b: 1, ans: 1 }) + h.note(120, 142, '일직선 · 가장 많이 씀');
      /* 플렉시블 */
      s += h.cline(260, 70, 460, 70) + sh(264, 70, 336, 70) + sh(384, 70, 456, 70) + fl(336, 70) + fl(370, 70);
      [350, 356, 362].forEach(function (x0) { s += path('M' + x0 + ',44 q5,5 0,10 q-5,5 0,10 q5,5 0,10 q-5,5 0,10 q5,5 0,10 q-5,5 0,10', { c: C.orange, w: 3 }); });
      s += t(360, 124, '플렉시블 커플링', { a: 'm', b: 1, ans: 1 }) + h.note(360, 142, '약간 어긋남 · 진동 흡수');
      /* 올덤 */
      s += h.cline(20, 206, 124, 206) + h.cline(116, 226, 220, 226) + sh(24, 206, 100, 206) + sh(140, 226, 216, 226);
      s += box(100, 176, 12, 56, { fill: C.grayM, r: 2, w: 1.4 }) + box(112, 184, 16, 58, { fill: C.orangeL, c: C.orange, r: 2, w: 1.4 }) + box(128, 196, 12, 56, { fill: C.grayM, r: 2, w: 1.4 });
      s += t(120, 270, '올덤 커플링', { a: 'm', b: 1, ans: 1 }) + h.note(120, 288, '두 축이 평행하게 어긋남');
      /* 유니버설 */
      var ox = 360, oy = 216;
      s += h.cline(262, oy, ox, oy) + h.cline(ox, oy, ox + 96, oy - 44) + sh(266, oy, ox - 18, oy) + sh(ox + 16, oy - 8, ox + 92, oy - 42);
      s += box(ox - 20, oy - 16, 40, 32, { fill: C.grayM, r: 6, w: 1.4 }) + line(ox - 12, oy, ox + 12, oy, { w: 2 }) + line(ox, oy - 12, ox, oy + 12, { w: 2 });
      s += h.dot(ox, oy, 4, C.red);
      s += t(360, 270, '유니버설 조인트', { a: 'm', b: 1, ans: 1 }) + h.note(360, 288, '한 점에서 교차(30° 이하)');
      return F.svg(480, 302, s);
    });

  /* ═══════════ 2-7 베어링 ═══════════ */
  add('w2-bearings', '베어링은 하중 방향으로 고르고(레이디얼 · 스러스트 · 원추 롤러), 호칭번호는 왼쪽부터 끊어 읽는다',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, arrow = F.arrow, s = h.divider(160, 14, 186) + h.divider(320, 14, 186);
      var xs = [80, 240, 400];
      function unit(x) {
        return h.cline(x - 70, 110, x + 70, 110) + box(x - 66, 100, 132, 20, { fill: C.blueL, c: C.blue, r: 4 }) +
          box(x - 22, 80, 44, 60, { fill: 'none', c: C.ink, r: 5, w: 3 }) + box(x - 22, 80, 44, 12, { fill: C.grayM, r: 3, w: 1.4 }) + box(x - 22, 128, 44, 12, { fill: C.grayM, r: 3, w: 1.4 });
      }
      s += unit(xs[0]) + arrow(xs[0], 28, xs[0], 76, { c: C.red, w: 4, head: 13 });
      s += unit(xs[1]) + arrow(xs[1] - 76, 66, xs[1] - 28, 92, { c: C.blue, w: 0.1, head: 0.1 }).replace(/.*/, '') +
        arrow(xs[1] - 78, 110, xs[1] - 26, 110, { c: C.red, w: 4, head: 13 });
      s += unit(xs[2]) + arrow(xs[2], 28, xs[2], 76, { c: C.red, w: 4, head: 13 }) + arrow(xs[2] - 78, 110, xs[2] - 26, 110, { c: C.red, w: 4, head: 13 });
      var nm = ['레이디얼', '스러스트', '원추(테이퍼) 롤러'], nt = ['축에 직각인 하중', '축 방향 하중', '두 방향을 함께'];
      for (var i = 0; i < 3; i++) s += t(xs[i], 160, nm[i], { a: 'm', b: 1, ans: 1, size: i === 2 ? 15 : 16 }) + h.note(xs[i], 178, nt[i]);
      /* 호칭번호 6212 Z NR */
      s += h.hdiv(196, 14, 466);
      var cols = [[60, '6', C.blue], [96, '2', C.purple], [144, '12', C.orange], [196, 'Z', C.green], [246, 'NR', C.ink]];
      cols.forEach(function (c) { s += t(c[0], 226, c[1], { a: 'm', b: 1, size: 30, c: c[2] }); });
      var rows = ['형식 — 단열 깊은 홈 볼 베어링', '치수(폭 · 지름) 계열', '안지름 번호 → 12 × 5 = 60 mm', '한쪽 실드', '멈춤링 홈'];
      for (var j = 0; j < 5; j++) {
        var y = 262 + j * 24, c = cols[j];
        s += t(60, y, c[1], { a: 'm', b: 1, size: 15, c: c[2] }) + t(96, y, rows[j], { size: 14, b: 1, c: j === 2 ? C.orange : C.ink, ans: j === 2 ? 1 : 0 });
      }
      s += box(296, 210, 168, 76, { fill: C.grayL, r: 8, w: 1 });
      s += t(380, 230, '안지름 번호', { a: 'm', size: 13.5, b: 1 }) + t(380, 252, '00 01 02 03', { a: 'm', size: 13.5, b: 1 }) +
        t(380, 272, '→ 10 12 15 17 mm', { a: 'm', size: 13.5, b: 1 });
      s += t(380, 304, '04 부터 × 5', { a: 'm', size: 14, b: 1, c: C.orange });
      return F.svg(480, 384, s);
    });

  /* ═══════════ 2-8 기어 ═══════════ */
  add('w2-gears', '기어의 종류 — 두 축이 평행(스퍼 · 헬리컬 · 내접 · 래크) · 교차(베벨) · 엇갈림(웜)',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, line = F.line, poly = F.poly, circle = F.circle, s = '';
      var xs = [80, 240, 400], ys = [74, 252];
      s += h.divider(160, 14, 360) + h.divider(320, 14, 360) + h.hdiv(168, 14, 466);
      /* 스퍼 — 맞물린 두 기어 */
      s += h.gear(60, ys[0], 34, 16, 4.25, { fill: C.grayL, hub: 7 }) + h.gear(60 + 34 + 21, ys[0], 21, 10, 4.2, { fill: C.blueL, c: C.blue, rot: 18, hub: 5 });
      /* 헬리컬 — 옆모습, 비스듬한 이 */
      var x = xs[1];
      s += box(x - 50, ys[0] - 40, 100, 80, { fill: C.grayL, r: 4 });
      for (var i = 0; i < 7; i++) s += line(x - 50 + i * 16, ys[0] - 40, x - 30 + i * 16, ys[0] + 40, { c: C.sub, w: 1.4 });
      s += box(x - 50, ys[0] - 40, 100, 80, { fill: 'none', r: 4, w: 1.6 });
      /* 내접 — 링기어 안에 피니언 */
      x = xs[2];
      s += circle(x, ys[0], 58, { fill: C.grayM }) + poly(h.gearPts(x, ys[0], 44, 22, -4, 0), { close: 1, fill: '#fff', c: C.ink, w: 1.4 }) +
        h.gear(x + 44 - 18, ys[0], 18, 9, 4, { fill: C.blueL, c: C.blue, rot: 20, hub: 4 });
      /* 래크와 피니언 */
      x = xs[0];
      var m = 4.5, z = 12, rp = m * z / 2, cy = ys[1] - 14, pl = cy + rp, pitch = PI * m, root = pl + 1.25 * m, pts = [[14, pl + 22], [14, root]];
      s += h.gear(x, cy, rp, z, m, { fill: C.blueL, c: C.blue, rot: 90, hub: 6 });
      for (var k = -5; k <= 5; k++) {
        var tc = x + (k + 0.5) * pitch;
        if (tc - 0.27 * pitch < 18 || tc + 0.27 * pitch > 146) continue;
        pts.push([tc - 0.27 * pitch, root]); pts.push([tc - 0.15 * pitch, pl - m]); pts.push([tc + 0.15 * pitch, pl - m]); pts.push([tc + 0.27 * pitch, root]);
      }
      pts.push([146, root]); pts.push([146, pl + 22]);
      s += poly(pts, { close: 1, fill: C.grayL, w: 1.4 });
      /* 베벨 */
      var ox = 262, oy = ys[1] + 8, a = 0.7071;
      function fr(ux, uy, vx, vy, fill, c) {
        return poly([[ox + 30 * ux, oy + 30 * uy], [ox + 76 * ux, oy + 76 * uy], [ox + 76 * vx, oy + 76 * vy], [ox + 30 * vx, oy + 30 * vy]], { close: 1, fill: fill, c: c, w: 1.6 });
      }
      s += h.cline(ox - 96, oy, ox + 10, oy) + h.cline(ox, oy + 10, ox, oy - 88);
      s += fr(-a, -a, -a, a, C.grayL, C.ink) + fr(-a, -a, a, -a, C.blueL, C.blue);
      /* 웜과 웜휠 */
      var wx = xs[2], wy = ys[1] - 26;
      s += h.gear(wx, wy, 36, 20, 3.6, { fill: C.grayL, hub: 7 });
      s += box(wx - 60, wy + 40, 120, 24, { fill: C.blueL, c: C.blue, r: 10 });
      for (var j = 0; j < 7; j++) s += line(wx - 50 + j * 15, wy + 42, wx - 42 + j * 15, wy + 62, { c: C.blue, w: 1.4 });
      s += h.cline(wx - 70, wy + 52, wx + 70, wy + 52);
      var nm = ['스퍼 기어', '헬리컬 기어', '내접 기어', '래크와 피니언', '베벨 기어', '웜과 웜휠'],
        nt = ['이가 곧다 · 평행축', '이가 비스듬 · 조용', '같은 방향으로 돈다', '회전 → 직선', '두 축이 교차', '엇갈림 · 큰 감속'];
      for (var n = 0; n < 6; n++) {
        var cx = xs[n % 3], ty = n < 3 ? 140 : 330;
        s += t(cx, ty, nm[n], { a: 'm', b: 1, ans: 1 }) + h.note(cx, ty + 20, nt[n], { c: n === 4 ? C.orange : (n === 5 ? C.red : C.sub) });
      }
      return F.svg(480, 368, s);
    });

  add('w2-gear-parts', '기어 각부의 이름과 계산 — m = D ÷ Z, 중심거리 C = (D₁ + D₂) ÷ 2',
    function (F) {
      var h = H(F), C = h.C, t = F.t, s = '', m = 36, rp = 700, cx = 280, cy = 150 + rp, ra = rp + m, rr = rp - 1.25 * m;
      var z = 2 * rp / m, p = PI * m;
      function Y(r, x) { return cy - Math.sqrt(r * r - (x - cx) * (x - cx)); }
      s += '<clipPath id="w2-gp-clip"><rect x="128" y="2" width="350" height="276" rx="10"/></clipPath><g clip-path="url(#w2-gp-clip)">';
      s += F.poly(h.gearPts(cx, cy, rp, z, m, -90), { close: 1, fill: C.grayL, w: 2 });
      var up = 150 - 1.25 * m, tip = 150 + m, g = [[180, 40], [388, 40], [388, up]];
      [cx + p / 2, cx - p / 2].forEach(function (gc) {
        g.push([gc + 0.27 * p, up]); g.push([gc + 0.15 * p, tip]); g.push([gc - 0.15 * p, tip]); g.push([gc - 0.27 * p, up]);
      });
      g.push([180, up]);
      s += F.poly(g, { close: 1, fill: C.blueL, c: C.blue, w: 1.6 });
      s += h.arc(cx, cy, ra, -104, -76, { c: C.green, w: 1.6, dash: '5 4' }) +
        h.arc(cx, cy, rp, -104, -76, { c: C.orange, w: 2.2, dash: 'center' }) +
        h.arc(cx, cy, rr, -104, -76, { c: C.red, w: 1.6, dash: '5 4' }) + '</g>';
      s += t(470, Y(ra, 470) - 12, '이끝원', { a: 'e', size: 14.5, b: 1, c: C.green, ans: 1 });
      s += t(470, Y(rp, 470) - 12, '피치원', { a: 'e', size: 14.5, b: 1, c: C.orange, ans: 1 });
      s += t(470, Y(rr, 470) + 16, '이뿌리원', { a: 'e', size: 14.5, b: 1, c: C.red, ans: 1 });
      var xL = 118, yA = Y(ra, 132), yP = Y(rp, 132), yR = Y(rr, 132);
      [yA, yP, yR].forEach(function (y) { s += F.line(xL - 6, y, 136, y, { c: C.sub, w: 1 }); });
      s += F.dim(xL, yA, xL, yP, '', {}) + t(xL - 8, (yA + yP) / 2, '이끝 높이', { a: 'e', size: 14, b: 1, c: C.green });
      s += F.dim(xL, yP, xL, yR, '', {}) + t(xL - 8, (yP + yR) / 2, '이뿌리 높이', { a: 'e', size: 14, b: 1, c: C.red });
      /* 원주피치 — 피치원 위 이웃 이 사이 */
      var pa = cx - p / 2 - 0.0 * p, pb = cx + p / 2;
      s += F.dim(cx - p, Y(rp, cx - p) - 0, cx, Y(rp, cx) - 0, '', { c: C.purple, off: 0 });
      s += t(cx - p / 2, Y(rp, cx - p / 2) - 70, '', {});
      s += t(20, 246, '총 이높이 = 이끝 + 이뿌리', { size: 14, b: 1 });
      s += F.callout(cx, (Y(ra, cx) + up) / 2, 212, 20, '이끝 틈새', { c: C.purple, tc: C.purple, b: 1, size: 14, a: 'e' });
      /* 계산 띠 */
      s += F.box(14, 288, 452, 82, { fill: C.grayL, r: 8, w: 1 });
      s += t(30, 308, '모듈 m = D ÷ Z', { size: 15, b: 1, c: C.blue }) + t(250, 308, '원주피치 p = π × m', { size: 15, b: 1, c: C.purple });
      s += t(30, 332, '중심거리 C = (D₁ + D₂) ÷ 2 = m (Z₁ + Z₂) ÷ 2', { size: 15, b: 1, c: C.red });
      s += t(30, 356, '바깥지름 = D + 2m = m (Z + 2)', { size: 15, b: 1, c: C.green });
      return F.svg(480, 382, s);
    });

  /* ═══════════ 2-9 벨트 ═══════════ */
  add('w2-belt', '벨트 — 엇걸기는 반대로 돈다 · 당겨지는 쪽이 긴장측 · V 벨트는 M 에서 E 로 갈수록 단면이 크다',
    function (F) {
      var h = H(F), C = h.C, t = F.t, line = F.line, circle = F.circle, s = h.divider(240, 14, 196);
      function pair(x1, cross, c, y) {
        var R = 36, r = 22, x2 = x1 + 140, o = '';
        h.tangents(x1, y, R, x2, r, cross).forEach(function (tg) { o += line(tg[0][0], tg[0][1], tg[1][0], tg[1][1], { c: c, w: 3.4 }); });
        o += circle(x1, y, R, { fill: C.grayL }) + circle(x2, y, r, { fill: C.grayL }) + h.dot(x1, y, 3) + h.dot(x2, y, 3);
        o += h.arcArrow(x1, y, R - 11, 200, 320, { c: C.ink, w: 2, head: 9 });
        o += cross ? h.arcArrow(x2, y, r - 8, 320, 200, { c: C.red, w: 2, head: 8 }) : h.arcArrow(x2, y, r - 8, 200, 320, { c: C.green, w: 2, head: 8 });
        return o;
      }
      s += pair(50, false, C.blue, 92) + pair(290, true, C.red, 92);
      s += t(120, 162, '바로걸기', { a: 'm', b: 1, c: C.blue }) + h.note(120, 182, '두 축이 같은 방향', { ans: 1 });
      s += t(360, 162, '엇걸기', { a: 'm', b: 1, c: C.red }) + h.note(360, 182, '두 축이 반대 방향', { ans: 1 });
      /* 긴장측 · 이완측 */
      s += h.hdiv(204, 14, 466);
      var y = 270, xA = 110, RA = 40, xB = 300, RB = 40;
      s += line(xA, y + RA, xB, y + RB, { c: C.red, w: 4 });
      s += F.path('M' + xA + ',' + (y - RA) + ' Q' + ((xA + xB) / 2) + ',' + (y - RA + 18) + ' ' + xB + ',' + (y - RB), { c: C.blue, w: 3, dash: '7 4' });
      s += circle(xA, y, RA, { fill: C.grayL }) + circle(xB, y, RB, { fill: C.grayL }) + h.dot(xA, y, 3) + h.dot(xB, y, 3);
      s += h.arcArrow(xA, y, RA - 12, 200, 320, { c: C.ink, w: 2, head: 9 });
      s += t(xA, y + RA + 18, '원동(구동)', { a: 'm', size: 13.5, b: 1 }) + t(xB, y + RB + 18, '종동', { a: 'm', size: 13.5, b: 1 });
      s += t((xA + xB) / 2, y + RA - 14, '긴장측(당겨짐)', { a: 'm', size: 14, b: 1, c: C.red, ans: 1 });
      s += t((xA + xB) / 2, y - RA - 6, '이완측(느슨)', { a: 'm', size: 14, b: 1, c: C.blue, ans: 1 });
      s += t(462, y - 16, '유효장력', { a: 'e', size: 14, b: 1 }) + t(462, y + 6, '= 긴장측', { a: 'e', size: 13.5, b: 1, c: C.red }) +
        t(462, y + 26, '− 이완측', { a: 'e', size: 13.5, b: 1, c: C.blue });
      /* V 벨트 단면 크기 */
      s += h.hdiv(346, 14, 466) + t(20, 366, 'V 벨트 단면', { size: 14, b: 1 });
      var nm = ['M', 'A', 'B', 'C', 'D', 'E'], x = 126;
      for (var i = 0; i < 6; i++) {
        var w = 14 + i * 7, hh = 9 + i * 3.6, yb = 400;
        s += F.poly([[x, yb - hh], [x + w, yb - hh], [x + w - hh * 0.3, yb], [x + hh * 0.3, yb]], { close: 1, fill: i ? C.grayM : C.orangeL, c: i ? C.ink : C.orange, w: 1.4 });
        s += t(x + w / 2, yb + 14, nm[i], { a: 'm', b: 1, size: 13.5 });
        x += w + 18;
      }
      s += h.note(126, 382, '작다', { a: 's', size: 12.5 }) + h.note(462, 382, '크다', { a: 'e', size: 12.5 });
      return F.svg(480, 424, s);
    });

  /* ═══════════ 2-10 스프링 · 브레이크 ═══════════ */
  add('w2-springs', '스프링 — 상수 k = W ÷ δ, 병렬은 더하고 직렬은 역수로 더한다, 스프링 지수 C = D ÷ d',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, s = h.divider(150, 14, 262) + h.divider(310, 14, 262);
      /* D · d */
      s += box(30, 206, 90, 8, { fill: C.grayM, r: 2, w: 1.2 }) + h.coil(75, 70, 206, 48, 6, { w: 3.6 });
      s += F.dim(51, 50, 99, 50, 'D', { c: C.orange, size: 15 });
      s += F.callout(97, 125, 128, 100, 'd', { c: C.purple, tc: C.purple, b: 1, size: 15 });
      s += t(75, 234, 'C = D ÷ d', { a: 'm', b: 1, size: 15, c: C.orange }) + h.note(75, 254, 'D 평균 지름 · d 소선', { size: 12.5 });
      /* 병렬 */
      s += box(170, 206, 120, 8, { fill: C.grayM, r: 2, w: 1.2 }) + box(170, 70, 120, 10, { fill: C.blueL, c: C.blue, r: 2 });
      [204, 256].forEach(function (x) { s += h.coil(x, 80, 206, 26, 5); });
      s += t(204, 146, 'k₁', { a: 'e', size: 14, b: 1, c: C.sub }) + t(256 + 18, 146, 'k₂', { size: 14, b: 1, c: C.sub });
      s += F.arrow(230, 30, 230, 64, { c: C.red, w: 2.4, head: 9 });
      s += t(230, 234, '병렬', { a: 'm', b: 1, size: 15 }) + t(230, 254, 'K = k₁ + k₂', { a: 'm', b: 1, size: 14.5, c: C.blue, ans: 1 });
      /* 직렬 */
      s += box(356, 206, 74, 8, { fill: C.grayM, r: 2, w: 1.2 });
      s += h.coil(393, 140, 206, 26, 4) + box(372, 132, 42, 8, { fill: C.grayL, r: 2, w: 1.2 }) + h.coil(393, 72, 132, 26, 4) +
        box(372, 64, 42, 8, { fill: C.blueL, c: C.blue, r: 2 });
      s += t(414, 174, 'k₂', { size: 14, b: 1, c: C.sub }) + t(414, 104, 'k₁', { size: 14, b: 1, c: C.sub });
      s += F.arrow(393, 24, 393, 58, { c: C.red, w: 2.4, head: 9 });
      s += t(393, 234, '직렬', { a: 'm', b: 1, size: 15 }) + t(393, 254, '1/K = 1/k₁ + 1/k₂', { a: 'm', b: 1, size: 14, c: C.blue, ans: 1 });
      s += h.hdiv(272, 14, 466);
      s += t(240, 296, '스프링 상수 k = 하중 W ÷ 처짐 δ  [N/mm]', { a: 'm', b: 1, size: 15.5, c: C.orange });
      return F.svg(480, 316, s);
    });

  add('w2-brakes', '브레이크 — 블록 · 밴드 · 내확은 반지름 방향으로, 원판(디스크)은 축 방향으로 누른다',
    function (F) {
      var h = H(F), C = h.C, t = F.t, box = F.box, line = F.line, circle = F.circle, arrow = F.arrow, path = F.path,
        s = h.divider(240, 14, 306) + h.hdiv(156, 14, 466);
      function drum(x, y, r) { return circle(x, y, r, { fill: C.grayL }) + circle(x, y, 8, { fill: '#fff' }); }
      /* 블록 */
      s += drum(100, 72, 40) + path('M148,42 Q136,72 148,102 L164,102 L164,42 Z', { fill: C.orange, c: C.orange, w: 1.4 });
      s += line(164, 30, 164, 118, { c: C.sub, w: 4 }) + arrow(204, 72, 172, 72, { c: C.red, w: 2.4, head: 10 });
      s += h.arcArrow(100, 72, 28, 200, 300, { c: C.blue, w: 2, head: 8 });
      s += t(120, 138, '블록 브레이크', { a: 'm', b: 1, ans: 1 });
      /* 밴드 */
      s += drum(340, 72, 38) + h.arc(340, 72, 44, 20, 300, { c: C.orange, w: 5 });
      s += line(340 + 44 * Math.cos(0.35), 72 + 44 * Math.sin(0.35), 430, 96, { c: C.orange, w: 3 }) + line(340 + 44 * Math.cos(-1.05), 72 + 44 * Math.sin(-1.05), 430, 34, { c: C.orange, w: 3 });
      s += arrow(430, 96, 450, 116, { c: C.red, w: 2.4, head: 9 });
      s += t(360, 138, '밴드 브레이크', { a: 'm', b: 1, ans: 1 });
      /* 내확 */
      s += circle(100, 224, 50, { fill: C.grayM }) + circle(100, 224, 40, { fill: '#fff' });
      s += h.arc(100, 224, 34, 120, 240, { c: C.orange, w: 8 }) + h.arc(100, 224, 34, -60, 60, { c: C.orange, w: 8 });
      s += arrow(84, 224, 70, 224, { c: C.red, w: 2.2, head: 8 }) + arrow(116, 224, 130, 224, { c: C.red, w: 2.2, head: 8 });
      s += t(120, 290, '내확(드럼) 브레이크', { a: 'm', b: 1, ans: 1 });
      /* 원판 */
      s += box(352, 176, 16, 96, { fill: C.grayL, r: 3 }) + line(300, 224, 420, 224, { c: C.blue, w: 8 });
      s += box(334, 190, 14, 30, { fill: C.orange, c: C.orange, r: 2, w: 1 }) + box(372, 190, 14, 30, { fill: C.orange, c: C.orange, r: 2, w: 1 });
      s += arrow(312, 205, 330, 205, { c: C.red, w: 2.2, head: 8 }) + arrow(408, 205, 390, 205, { c: C.red, w: 2.2, head: 8 });
      s += t(360, 290, '원판(디스크) 브레이크', { a: 'm', b: 1, ans: 1 });
      s += box(14, 316, 452, 48, { fill: C.grayL, r: 8, w: 1 });
      s += t(240, 332, '블록 · 밴드 · 내확 → 반지름 방향으로 누름', { a: 'm', size: 14, b: 1 });
      s += t(240, 352, '원판 · 원추 → 축 방향으로 누름', { a: 'm', size: 14, b: 1, c: C.red });
      return F.svg(480, 376, s);
    });

})();

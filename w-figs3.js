/* ══════════════════════════════════════════════════════════════
   공유압 마스터 — 📘 필기 3과목 「기초전기일반」 그림 (w-figs3.js)
   상자 H · 2026-12-07

   · 공용 그리기 도우미 links/fig.js 로 **직접 그렸다**. 교재(Win-Q 공유압기능사)의 그림 · 사진을 따라 그리지 않았다.
     개념 · 공식(일반 사실)만 보고 이 규격으로 새로 짰다.
   · 전역 이름은 WFIG3 하나뿐 — FIG · FIGS · SLIDEFIG 를 새로 만들지 않는다(그림 이름 겹침 함정).
   · 한 칸 = 그림 이름 → function (F) { return SVG 문자열 }. F 를 안 주면 window.FIG 를 쓴다.
     캡션은 함수의 .cap 속성(파일 끝에서 한꺼번에 붙임).
   · 시험 정답이 되는 이름표는 ans:true — 슬라이드 · 문제에서 {labels:false} 로 가리면 「?」가 보인다.
   · 기호 약속: 저항 = 네모(KS), 전지 = 긴 선(+) · 짧은 선(−), 계기 = 동그라미 속 V · A · G,
     래더 = 세로 모선 두 줄 사이 가로 줄, a 접점 | | · b 접점 |/| · 코일 ( ).
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── 작은 도우미 ─────────────────────────── */
  function FF(F) { return F || window.FIG; }

  /* 가로 저항(네모) — 가운데 (cx,cy) */
  function resH(F, cx, cy, lab, o) {
    o = o || {};
    return F.box(cx - 26, cy - 10, 52, 20, { fill: o.fill || F.C.paper, r: 2, w: 2, c: o.c }) +
      (lab ? F.t(cx, cy - 22, lab, { a: 'm', size: o.size || 15, b: 1, c: o.lc, ans: o.ans }) : '');
  }
  /* 세로 저항 — 가운데 (cx,cy), 이름표는 오른쪽 */
  function resV(F, cx, cy, lab, o) {
    o = o || {};
    return F.box(cx - 10, cy - 26, 20, 52, { fill: o.fill || F.C.paper, r: 2, w: 2, c: o.c }) +
      (lab ? F.t(cx + (o.left ? -18 : 18), cy, lab, { a: o.left ? 'e' : 's', size: o.size || 15, b: 1, c: o.lc, ans: o.ans }) : '');
  }
  /* 세로 전지 — (cx, cy) 가운데, 위가 + */
  function batV(F, cx, cy, lab) {
    return F.line(cx - 16, cy - 5, cx + 16, cy - 5, { w: 2.4 }) + F.line(cx - 8, cy + 5, cx + 8, cy + 5, { w: 4 }) +
      F.t(cx + 20, cy - 12, '+', { size: 15, b: 1 }) + (lab ? F.t(cx - 22, cy, lab, { a: 'e', size: 15, b: 1 }) : '');
  }
  /* 계기 동그라미 */
  function meter(F, cx, cy, ch, c) {
    return F.circle(cx, cy, 16, { fill: F.C.paper, w: 2, c: c || F.C.ink }) +
      F.t(cx, cy + 1, ch, { a: 'm', size: 16, b: 1, halo: false, c: c || F.C.ink });
  }
  function dot(F, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + F.C.ink + '"/>'; }
  function w(F, pts, c, wd) { return F.poly(pts, { w: wd || 2, c: c }); }

  /* 래더 접점(가로 줄 위) — (x,y) 가운데 */
  function aC(F, x, y, c) {
    return F.line(x - 8, y - 13, x - 8, y + 13, { w: 2.2, c: c }) + F.line(x + 8, y - 13, x + 8, y + 13, { w: 2.2, c: c });
  }
  function bC(F, x, y, c) { return aC(F, x, y, c) + F.line(x - 14, y + 13, x + 14, y - 13, { w: 1.8, c: c }); }
  function coil(F, x, y, lab, c, fill) {
    return F.circle(x, y, 18, { fill: fill || F.C.paper, c: c || F.C.ink, w: 2.2 }) +
      F.t(x, y + 1, lab, { a: 'm', b: 1, size: 16, halo: false });
  }

  var W3 = {};

  /* ═══ 1. 직 · 교류회로 ═══════════════════════════════ */

  /* 옴의 법칙 — 전원 · 저항 · 전류계(직렬) · 전압계(병렬) */
  W3['w3-ohm'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var L = 70, R = 330, T = 70, B = 210;
    s += w(F, [[L, 125], [L, T], [150, T]]) + meter(F, 166, T, 'A', C.blue) + w(F, [[182, T], [R, T], [R, 114]]);
    s += resV(F, R, 140, 'R', { left: true });
    s += w(F, [[R, 166], [R, B], [L, B], [L, 155]]);
    s += batV(F, L, 140, 'V');
    /* 전압계 — 저항 양 끝에 나란히 */
    s += w(F, [[R, 96], [410, 96], [410, 124]]) + meter(F, 410, 140, 'V', C.red) + w(F, [[410, 156], [410, 184], [R, 184]]);
    s += dot(F, R, 96) + dot(F, R, 184);
    s += F.arrow(214, 52, 284, 52, { c: C.blue, w: 1.8, head: 9 }) + F.t(249, 36, '전류 I', { a: 'm', size: 14, c: C.blue, b: 1 });
    s += F.t(166, 104, '전류계 — 직렬', { a: 'm', size: 14, c: C.blue, ans: true });
    s += F.t(410, 206, '전압계 — 병렬', { a: 'm', size: 14, c: C.red, ans: true });
    s += F.box(110, 236, 260, 34, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM, label: 'V = I × R · I = V ÷ R', size: 16 });
    return F.svg(480, 290, s);
  };

  /* 직렬 — 전압 분배 */
  W3['w3-series'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var y = 80;
    s += w(F, [[60, 160], [60, y], [130, y]]) + resH(F, 156, y, 'R1 = 2 Ω') + w(F, [[182, y], [270, y]]) + resH(F, 296, y, 'R2 = 4 Ω') +
      w(F, [[322, y], [400, y], [400, 210], [60, 210], [60, 186]]);
    s += batV(F, 60, 173, '12 V');
    s += F.t(156, y + 28, '걸리는 전압', { a: 'm', size: 12, c: C.sub }) + F.t(156, y + 48, '4 V', { a: 'm', size: 16, b: 1, c: C.red, ans: true });
    s += F.t(296, y + 28, '걸리는 전압', { a: 'm', size: 12, c: C.sub }) + F.t(296, y + 48, '8 V', { a: 'm', size: 16, b: 1, c: C.red, ans: true });
    s += F.arrow(200, y + 92, 250, y + 92, { c: C.blue, w: 1.8, head: 9 }) + F.t(225, y + 110, '전류는 어디서나 같다 (2 A)', { a: 'm', size: 14, c: C.blue });
    s += F.t(240, 246, '전압은 저항 크기에 비례해 나뉜다 · R = R1 + R2', { a: 'm', size: 15, b: 1 });
    return F.svg(480, 270, s);
  };

  /* 병렬 — 전류 분배 */
  W3['w3-parallel'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var L = 60, J1 = 170, J2 = 330, y1 = 80, y2 = 170;
    s += w(F, [[L, 112], [L, 125]]);
    s += w(F, [[L, 99], [L, y1 - 30], [J1, y1 - 30], [J1, y2]]) + w(F, [[J2, y1 - 30], [J2, y2]]);
    s += w(F, [[J1, y1], [224, y1]]) + resH(F, 250, y1, '') + w(F, [[276, y1], [J2, y1]]);
    s += w(F, [[J1, y2], [224, y2]]) + resH(F, 250, y2, '') + w(F, [[276, y2], [J2, y2]]);
    s += F.t(250, y1 - 18, 'R1 = 6 Ω', { a: 'm', size: 15, b: 1 }) + F.t(250, y2 + 26, 'R2 = 3 Ω', { a: 'm', size: 15, b: 1 });
    s += w(F, [[J2, y1 - 30], [420, y1 - 30], [420, 230], [L, 230], [L, 146]]);
    s += batV(F, L, 118, '12 V');
    s += dot(F, J1, y1) + dot(F, J2, y1) + dot(F, J1, y1 - 30) + dot(F, J2, y1 - 30);
    s += F.arrow(186, y1 + 16, 214, y1 + 16, { c: C.blue, w: 1.8, head: 8 }) + F.t(200, y1 + 34, '2 A', { a: 'm', size: 15, b: 1, c: C.blue, ans: true });
    s += F.arrow(186, y2 + 16, 214, y2 + 16, { c: C.blue, w: 1.8, head: 8 }) + F.t(186, y2 + 32, '4 A', { a: 'e', size: 15, b: 1, c: C.blue, ans: true });
    s += F.t(240, 258, '전압은 같고, 전류는 저항에 반비례해 나뉜다 · R = R1·R2 ÷ (R1+R2)', { a: 'm', size: 14, b: 1 });
    return F.svg(480, 280, s);
  };

  /* 키르히호프 제1법칙 — 접속점 */
  W3['w3-kcl'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var cx = 240, cy = 130;
    s += F.arrow(80, 60, cx - 8, cy - 4, { c: C.blue, w: 2.4 }) + F.t(110, 52, 'I1 = 3 A', { size: 16, b: 1, c: C.blue });
    s += F.arrow(80, 200, cx - 8, cy + 4, { c: C.blue, w: 2.4 }) + F.t(110, 214, 'I2 = 2 A', { size: 16, b: 1, c: C.blue });
    s += F.arrow(cx + 8, cy, 410, cy, { c: C.red, w: 2.4 }) + F.t(404, cy - 20, 'I3 = 5 A', { a: 'e', size: 16, b: 1, c: C.red, ans: true });
    s += dot(F, cx, cy) + F.t(cx, cy + 28, '접속점', { a: 'm', size: 14, c: C.sub });
    s += F.box(70, 240, 340, 36, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM, label: '들어오는 전류의 합 = 나가는 전류의 합', size: 16 });
    return F.svg(480, 292, s);
  };

  /* 키르히호프 제2법칙 — 닫힌 고리 */
  W3['w3-kvl'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var L = 80, R = 380, T = 70, B = 210;
    s += w(F, [[L, 128], [L, T], [170, T]]) + resH(F, 196, T, 'R1') + w(F, [[222, T], [R, T], [R, 114]]);
    s += resV(F, R, 140, 'R2', { left: true }) + w(F, [[R, 166], [R, B], [L, B], [L, 152]]);
    s += batV(F, L, 140, 'E');
    s += F.path('M210,120 A56,34 0 1,1 210,188', { c: C.green, w: 2 }) + F.arrow(211, 187, 201, 185, { c: C.green, w: 2, head: 10 });
    s += F.t(262, 156, '한 바퀴', { a: 'm', size: 15, b: 1, c: C.green });
    s += F.t(196, T + 30, 'V1 = I·R1', { a: 'm', size: 14, c: C.red }) + F.t(R - 22, 106, 'V2 = I·R2', { a: 'e', size: 14, c: C.red });
    s += F.box(60, 236, 360, 36, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM, label: '기전력의 합 = 전압강하의 합 · E = V1 + V2', size: 16 });
    return F.svg(480, 290, s);
  };

  /* 사인파 — 최댓값 · 실횻값 · 평균값 · 주기 */
  W3['w3-sine'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var x0 = 60, x1 = 420, y0 = 150, A = 90, d = 'M' + x0 + ',' + y0;
    for (var i = 1; i <= 72; i++) { var x = x0 + (x1 - x0) * i / 72, y = y0 - A * Math.sin(2 * Math.PI * i / 72); d += ' L' + x.toFixed(1) + ',' + y.toFixed(1); }
    s += F.arrow(x0 - 10, y0, x1 + 30, y0, { c: C.sub, w: 1.4, head: 9 }) + F.line(x0, y0 - A - 20, x0, y0 + A + 10, { c: C.sub, w: 1.4 });
    s += F.t(x1 + 26, y0 + 18, '시간', { a: 'e', size: 13, c: C.sub });
    s += F.line(x0, y0 - A, 300, y0 - A, { c: C.red, w: 1.4, dash: '6 4' });
    s += F.line(x0, y0 - A * 0.707, 300, y0 - A * 0.707, { c: C.blue, w: 1.4, dash: '6 4' });
    s += F.line(x0, y0 - A * 0.637, 300, y0 - A * 0.637, { c: C.green, w: 1.4, dash: '6 4' });
    s += F.path(d, { w: 2.6 });
    s += F.t(x0 - 6, y0 - A, 'Vm', { a: 'e', size: 15, b: 1, c: C.red });
    s += F.t(306, y0 - A - 2, '최댓값', { size: 14, b: 1, c: C.red, ans: true });
    s += F.t(306, y0 - A * 0.707 - 6, '실횻값 = Vm ÷ √2 (0.707)', { size: 13, b: 1, c: C.blue, ans: true });
    s += F.t(306, y0 - A * 0.637 + 9, '평균값 = 0.637 Vm', { size: 13, b: 1, c: C.green, ans: true });
    s += F.dim(x0, 262, x1, 262, '주기 T (f = 1 ÷ T)', { c: C.ink });
    return F.svg(480, 290, s);
  };

  /* R · L · C 위상 */
  W3['w3-phase'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    function wave(x0, y0, wd, A, ph, c, dash) {
      var d = '';
      for (var i = 0; i <= 48; i++) {
        var x = x0 + wd * i / 48, y = y0 - A * Math.sin(2 * Math.PI * i / 48 - ph);
        d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
      }
      return F.path(d, { c: c, w: 2.2, dash: dash });
    }
    var cols = [['R 만', 0, '동상'], ['L 만', Math.PI / 2, '전류가 90° 뒤짐'], ['C 만', -Math.PI / 2, '전류가 90° 앞섬']];
    cols.forEach(function (c, k) {
      var x0 = 22 + k * 152, y0 = 120;
      s += F.line(x0, y0, x0 + 136, y0, { c: C.grayM, w: 1 });
      s += wave(x0, y0, 136, 44, 0, C.red) + wave(x0, y0, 136, 30, c[1], C.blue, '6 3');
      s += F.t(x0 + 68, 40, c[0], { a: 'm', size: 17, b: 1 });
      s += F.t(x0 + 68, 196, c[2], { a: 'm', size: 14, b: 1, c: k ? C.purple : C.ink, ans: k > 0 });
    });
    s += F.line(40, 236, 70, 236, { c: C.red, w: 2.2 }) + F.t(76, 236, '전압 v', { size: 14 });
    s += F.line(160, 236, 190, 236, { c: C.blue, w: 2.2, dash: '6 3' }) + F.t(196, 236, '전류 i', { size: 14 });
    s += F.t(300, 236, 'XL = 2πfL · XC = 1 ÷ 2πfC', { size: 14, b: 1 });
    return F.svg(480, 262, s);
  };

  /* 임피던스 삼각형 */
  W3['w3-imp-tri'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var ax = 80, ay = 220, bx = 320, by = 220, cx = 320, cy = 40;
    s += F.poly([[ax, ay], [bx, by], [cx, cy]], { close: 1, w: 2.4, fill: C.blueL });
    s += F.poly([[bx - 16, by], [bx - 16, by - 16], [bx, by - 16]], { w: 1.2 });
    s += F.t((ax + bx) / 2, ay + 22, '저항 R = 8 Ω', { a: 'm', size: 16, b: 1 });
    s += F.t(cx + 12, (by + cy) / 2, '리액턴스\nX = 6 Ω', { size: 16, b: 1 });
    s += F.t(170, 112, '임피던스\nZ = 10 Ω', { a: 'e', size: 16, b: 1, c: C.red, ans: true });
    s += F.path('M130,220 A50,50 0 0,0 124,192', { w: 1.6, c: C.purple }) + F.t(140, 204, 'θ', { size: 16, b: 1, c: C.purple });
    s += F.box(330, 160, 140, 72, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM });
    s += F.t(400, 182, 'Z = √(R² + X²)', { a: 'm', size: 14, b: 1 }) + F.t(400, 210, '역률 cosθ = R ÷ Z', { a: 'm', size: 14, b: 1 });
    return F.svg(480, 256, s);
  };

  /* 전력 삼각형 — W · Var · VA */
  W3['w3-power-tri'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var ax = 70, ay = 210, bx = 300, cy = 50;
    s += F.poly([[ax, ay], [bx, ay], [bx, cy]], { close: 1, w: 2.4, fill: C.greenL });
    s += F.poly([[bx - 16, ay], [bx - 16, ay - 16], [bx, ay - 16]], { w: 1.2 });
    s += F.t((ax + bx) / 2, ay + 22, '유효전력 P = VI cosθ', { a: 'm', size: 15, b: 1 });
    s += F.t((ax + bx) / 2, ay + 44, '[W]', { a: 'm', size: 15, b: 1, c: C.blue, ans: true });
    s += F.t(bx + 12, 112, '무효전력\nPr = VI sinθ', { size: 15, b: 1 });
    s += F.t(bx + 12, 160, '[Var]', { size: 15, b: 1, c: C.blue, ans: true });
    s += F.t(168, 104, '피상전력\nPa = VI', { a: 'e', size: 15, b: 1, c: C.red });
    s += F.t(146, 126, '[VA]', { a: 'e', size: 15, b: 1, c: C.blue, ans: true });
    s += F.path('M118,210 A48,48 0 0,0 112,186', { w: 1.6, c: C.purple }) + F.t(126, 196, 'θ', { size: 16, b: 1, c: C.purple });
    s += F.box(330, 196, 140, 56, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM });
    s += F.t(400, 212, 'Pa² = P² + Pr²', { a: 'm', size: 14, b: 1 }) + F.t(400, 236, 'cosθ = P ÷ Pa', { a: 'm', size: 14, b: 1 });
    return F.svg(480, 272, s);
  };

  /* Y · Δ 결선 */
  W3['w3-y-delta'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    /* Y */
    var ox = 120, oy = 140;
    var pts = [[ox, oy - 70], [ox - 62, oy + 40], [ox + 62, oy + 40]];
    pts.forEach(function (p) { s += F.line(ox, oy, p[0], p[1], { w: 2.4 }); });
    s += dot(F, ox, oy) + F.t(ox + 10, oy + 4, 'N', { size: 13, c: C.sub });
    pts.forEach(function (p, i) { s += F.circle(p[0], p[1], 5, { fill: C.ink, w: 1 }) + F.t(p[0] + (i === 1 ? -10 : 10), p[1] + (i ? 14 : -4), ['a', 'b', 'c'][i], { a: i === 1 ? 'e' : 's', size: 14, b: 1 }); });
    s += F.t(ox, 34, 'Y(성형) 결선', { a: 'm', size: 17, b: 1 });
    s += F.t(ox, 216, '선간전압 = √3 × 상전압', { a: 'm', size: 14, b: 1, c: C.red, ans: true });
    s += F.t(ox, 238, '선전류 = 상전류', { a: 'm', size: 14, c: C.sub });
    /* Δ */
    var dx = 360, q = [[dx, 70], [dx - 66, 180], [dx + 66, 180]];
    s += F.poly(q, { close: 1, w: 2.4 });
    q.forEach(function (p, i) { s += F.circle(p[0], p[1], 5, { fill: C.ink, w: 1 }) + F.t(p[0] + (i === 1 ? -10 : 10), p[1] + (i ? 14 : -4), ['a', 'b', 'c'][i], { a: i === 1 ? 'e' : 's', size: 14, b: 1 }); });
    s += F.t(dx, 34, 'Δ(삼각) 결선', { a: 'm', size: 17, b: 1 });
    s += F.t(dx, 216, '선전류 = √3 × 상전류', { a: 'm', size: 14, b: 1, c: C.red, ans: true });
    s += F.t(dx, 238, '선간전압 = 상전압', { a: 'm', size: 14, c: C.sub });
    s += F.line(240, 50, 240, 246, { c: C.grayM, w: 1, dash: '4 4' });
    return F.svg(480, 262, s);
  };

  /* ═══ 2. 전기와 자기 ═══════════════════════════════ */

  /* 자기력선 · 전기력선 */
  W3['w3-field-lines'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    /* 왼쪽: 막대자석 */
    var cx = 130, cy = 130;
    s += F.box(cx - 60, cy - 16, 60, 32, { fill: C.redL, r: 2, w: 2, c: C.red, label: 'N', lc: C.red }) +
      F.box(cx, cy - 16, 60, 32, { fill: C.blueL, r: 2, w: 2, c: C.blue, label: 'S', lc: C.blue });
    [34, 60, 88].forEach(function (h) {
      s += F.path('M' + (cx - 60) + ',' + (cy - 8) + ' C' + (cx - 100) + ',' + (cy - h - 20) + ' ' + (cx + 100) + ',' + (cy - h - 20) + ' ' + (cx + 60) + ',' + (cy - 8), { w: 1.4, c: C.sub });
      s += F.path('M' + (cx - 60) + ',' + (cy + 8) + ' C' + (cx - 100) + ',' + (cy + h + 20) + ' ' + (cx + 100) + ',' + (cy + h + 20) + ' ' + (cx + 60) + ',' + (cy + 8), { w: 1.4, c: C.sub });
    });
    s += F.arrow(cx - 4, cy - 64, cx + 6, cy - 64, { c: C.ink, w: 1.4, head: 9 }) + F.arrow(cx - 4, cy + 64, cx + 6, cy + 64, { c: C.ink, w: 1.4, head: 9 });
    s += F.t(cx, 28, '자기력선', { a: 'm', size: 16, b: 1 });
    s += F.t(cx, 238, 'N 에서 나와 S 로 들어간다', { a: 'm', size: 14, b: 1, c: C.red, ans: true });
    /* 오른쪽: 두 전하 */
    var px = 300, nx = 420;
    s += F.circle(px, cy, 14, { fill: C.redL, c: C.red, w: 2, label: '+', lc: C.red }) + F.circle(nx, cy, 14, { fill: C.blueL, c: C.blue, w: 2, label: '−', lc: C.blue });
    s += F.arrow(px + 16, cy, nx - 18, cy, { c: C.sub, w: 1.4, head: 9 });
    [40, 80].forEach(function (h) {
      s += F.path('M' + (px + 10) + ',' + (cy - 10) + ' Q' + ((px + nx) / 2) + ',' + (cy - h) + ' ' + (nx - 10) + ',' + (cy - 10), { w: 1.4, c: C.sub });
      s += F.path('M' + (px + 10) + ',' + (cy + 10) + ' Q' + ((px + nx) / 2) + ',' + (cy + h) + ' ' + (nx - 10) + ',' + (cy + 10), { w: 1.4, c: C.sub });
    });
    s += F.t((px + nx) / 2, 28, '전기력선', { a: 'm', size: 16, b: 1 });
    s += F.t((px + nx) / 2, 238, '+ 에서 나와 − 로 들어간다', { a: 'm', size: 14, b: 1, c: C.red, ans: true });
    s += F.t(240, 264, '두 역선 모두 서로 교차하지 않는다 · 촘촘할수록 세다', { a: 'm', size: 14, c: C.sub });
    return F.svg(480, 282, s);
  };

  /* 앙페르 오른나사 */
  W3['w3-right-screw'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var cx = 140, cy = 150;
    [36, 64, 92].forEach(function (r) {
      s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.34) + '" fill="none" stroke="' + C.blue + '" stroke-width="1.6"/>';
    });
    s += F.arrow(cx - 8, cy + 92 * 0.34, cx + 8, cy + 92 * 0.34, { c: C.blue, w: 1.6, head: 10 });
    s += F.arrow(cx + 8, cy - 64 * 0.34, cx - 8, cy - 64 * 0.34, { c: C.blue, w: 1.6, head: 9 });
    s += F.arrow(cx, 250, cx, 40, { c: C.red, w: 3, head: 13 });
    s += F.t(cx + 14, 46, '전류 I', { size: 16, b: 1, c: C.red });
    s += F.t(cx - 96, cy + 52, '자기장(동심원)', { size: 15, b: 1, c: C.blue });
    s += F.box(296, 70, 170, 108, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM });
    s += F.t(381, 92, '나사가 나가는 쪽', { a: 'm', size: 14 }) + F.t(381, 114, '= 전류', { a: 'm', size: 14, b: 1, c: C.red, ans: true });
    s += F.t(381, 140, '나사를 돌리는 쪽', { a: 'm', size: 14 }) + F.t(381, 162, '= 자기장', { a: 'm', size: 14, b: 1, c: C.blue, ans: true });
    s += F.t(381, 214, '직선 도선 · H = I ÷ 2πr', { a: 'm', size: 14, b: 1 });
    s += F.t(381, 240, '[AT/m]', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 270, s);
  };

  /* 플레밍 왼손 · 오른손 — 세 손가락을 화살표 셋으로 */
  W3['w3-fleming'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    /* 세 손가락은 서로 직각. 오른손 그림은 왼손 그림의 거울상이다(검지가 왼쪽). */
    function axes(ox, oy, dir, names) {
      var o = '';
      o += F.arrow(ox, oy, ox, oy - 86, { c: C.red, w: 2.6 }) + F.t(ox, oy - 100, names[0], { a: 'm', size: 15, b: 1, c: C.red, ans: true });
      o += F.arrow(ox, oy, ox + dir * 64, oy, { c: C.blue, w: 2.6 }) + F.t(ox + dir * 72, oy, names[1], { a: dir > 0 ? 's' : 'e', size: 15, b: 1, c: C.blue, ans: true });
      o += F.arrow(ox, oy, ox - dir * 44, oy + 42, { c: C.green, w: 2.6 }) + F.t(ox - dir * 50, oy + 70, names[2], { a: 'm', size: 15, b: 1, c: C.green, ans: true });
      return o;
    }
    s += F.t(120, 30, '왼손 — 전동기', { a: 'm', size: 17, b: 1 });
    s += axes(100, 170, 1, ['엄지 · 힘 F', '검지\n자기장 B', '중지\n전류 I']);
    s += F.line(240, 46, 240, 268, { c: C.grayM, w: 1, dash: '4 4' });
    s += F.t(360, 30, '오른손 — 발전기', { a: 'm', size: 17, b: 1 });
    s += axes(380, 170, -1, ['엄지 · 운동 v', '검지\n자기장 B', '중지\n기전력 e']);
    s += F.t(120, 284, 'F = B·I·l·sinθ', { a: 'm', size: 14, b: 1 });
    s += F.t(360, 284, 'e = B·l·v·sinθ', { a: 'm', size: 14, b: 1 });
    return F.svg(480, 302, s);
  };

  /* 전자유도 — 코일 · 자석 · 검류계 */
  W3['w3-induction'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var x0 = 150, y = 120;
    for (var i = 0; i < 7; i++) {
      s += '<ellipse cx="' + (x0 + i * 20) + '" cy="' + y + '" rx="9" ry="34" fill="none" stroke="' + C.orange + '" stroke-width="2.2"/>';
    }
    s += w(F, [[x0, y + 34], [x0, 214], [230, 214]]) + w(F, [[x0 + 120, y + 34], [x0 + 120, 214], [262, 214]]);
    s += meter(F, 246, 214, 'G', C.purple);
    s += F.t(246, 250, '검류계 바늘이 흔들린다', { a: 'm', size: 14, c: C.purple });
    s += F.box(330, y - 14, 46, 28, { fill: C.redL, r: 2, w: 2, c: C.red, label: 'N', lc: C.red }) +
      F.box(376, y - 14, 46, 28, { fill: C.blueL, r: 2, w: 2, c: C.blue, label: 'S', lc: C.blue });
    s += F.arrow(360, y - 34, 300, y - 34, { c: C.ink, w: 2, head: 10, both: true }) + F.t(330, y - 52, '넣었다 뺐다', { a: 'm', size: 14, b: 1 });
    s += F.t(210, 54, '코일(N 회)', { a: 'm', size: 15, b: 1, c: C.orange });
    s += F.box(20, 268, 440, 36, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM, label: '자속이 변할 때만 기전력 · e = N × ΔΦ ÷ Δt', size: 15 });
    s += F.t(240, 322, '크기는 패러데이 · 방향(변화를 방해하는 쪽)은 렌츠', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 338, s);
  };

  /* 콘덴서 직렬 · 병렬 */
  W3['w3-cap-sp'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    function cap(x, y, lab) {
      return F.line(x - 4, y - 16, x - 4, y + 16, { w: 2.6 }) + F.line(x + 4, y - 16, x + 4, y + 16, { w: 2.6 }) +
        F.t(x, y - 28, lab, { a: 'm', size: 14, b: 1 });
    }
    s += F.t(240, 30, '콘덴서는 저항과 반대로 계산한다', { a: 'm', size: 16, b: 1 });
    /* 직렬 */
    var y = 96;
    s += F.t(24, y, '직렬', { size: 16, b: 1, c: C.blue });
    s += w(F, [[80, y], [146, y]]) + cap(150, y, '30 μF') + w(F, [[154, y], [236, y]]) + cap(240, y, '60 μF') + w(F, [[244, y], [300, y]]);
    s += F.t(312, y - 10, 'C = C1·C2 ÷ (C1+C2)', { size: 14, b: 1 }) + F.t(312, y + 14, '= 20 μF', { size: 14, b: 1, c: C.red, ans: true });
    /* 병렬 */
    var ya = 176, yb = 228;
    s += F.t(24, (ya + yb) / 2, '병렬', { size: 16, b: 1, c: C.blue });
    s += w(F, [[80, (ya + yb) / 2], [120, (ya + yb) / 2]]) + w(F, [[120, ya], [120, yb]]) + w(F, [[260, ya], [260, yb]]) + w(F, [[260, (ya + yb) / 2], [300, (ya + yb) / 2]]);
    s += w(F, [[120, ya], [186, ya]]) + cap(190, ya, '30 μF') + w(F, [[194, ya], [260, ya]]);
    s += w(F, [[120, yb], [186, yb]]) + cap(190, yb, '') + F.t(190, yb + 30, '60 μF', { a: 'm', size: 14, b: 1 }) + w(F, [[194, yb], [260, yb]]);
    s += F.t(312, (ya + yb) / 2 - 12, 'C = C1 + C2', { size: 14, b: 1 }) + F.t(312, (ya + yb) / 2 + 12, '= 90 μF', { size: 14, b: 1, c: C.red, ans: true });
    s += F.t(240, 286, '저장 에너지 W = ½CV² · 전하 Q = CV', { a: 'm', size: 14, c: C.sub });
    return F.svg(480, 304, s);
  };

  /* ═══ 3. 전기기기 ═══════════════════════════════ */

  /* 직류기 — 계자 · 전기자 · 정류자 · 브러시 (단면 도식) */
  W3['w3-dc-machine'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var cx = 122, cy = 146;
    s += F.circle(cx, cy, 104, { fill: C.grayL, w: 2.2 });
    s += F.circle(cx, cy, 86, { fill: C.paper, w: 1.4 });
    s += F.path('M' + (cx - 86) + ',' + (cy - 36) + ' L' + (cx - 58) + ',' + (cy - 27) + ' L' + (cx - 58) + ',' + (cy + 27) + ' L' + (cx - 86) + ',' + (cy + 36) + ' Z', { fill: C.redL, c: C.red, w: 2 });
    s += F.path('M' + (cx + 86) + ',' + (cy - 36) + ' L' + (cx + 58) + ',' + (cy - 27) + ' L' + (cx + 58) + ',' + (cy + 27) + ' L' + (cx + 86) + ',' + (cy + 36) + ' Z', { fill: C.blueL, c: C.blue, w: 2 });
    s += F.t(cx - 72, cy + 1, 'N', { a: 'm', size: 15, b: 1, c: C.red, halo: false }) + F.t(cx + 72, cy + 1, 'S', { a: 'm', size: 15, b: 1, c: C.blue, halo: false });
    s += F.circle(cx, cy, 46, { fill: C.orangeL, c: C.orange, w: 2 });
    s += F.circle(cx, cy, 18, { fill: C.paper, c: C.ink, w: 2 }) + F.line(cx, cy - 18, cx, cy + 18, { w: 2 });
    s += F.box(cx - 7, cy - 31, 14, 11, { fill: C.grayM, r: 1, w: 1.4 }) + F.box(cx - 7, cy + 20, 14, 11, { fill: C.grayM, r: 1, w: 1.4 });
    s += F.callout(cx - 66, cy - 24, 250, 50, '계자 — 자속을 만든다', { size: 14 });
    s += F.callout(cx + 28, cy - 36, 250, 100, '전기자 — 기전력을 만든다', { size: 14 });
    s += F.callout(cx + 12, cy + 8, 250, 150, '정류자 — 교류를 직류로', { size: 14 });
    s += F.callout(cx + 7, cy + 26, 250, 200, '브러시 — 바깥 회로와 잇기', { size: 14 });
    s += F.t(240, 278, '직류기의 3요소 = 계자 · 전기자 · 정류자', { a: 'm', size: 15, b: 1, c: C.red, ans: true });
    return F.svg(480, 298, s);
  };

  /* 변압기 */
  W3['w3-transformer'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    s += F.box(140, 50, 200, 170, { fill: C.grayM, r: 4, w: 2 }) + F.box(176, 86, 128, 98, { fill: C.paper, r: 2, w: 2 });
    s += F.t(240, 135, '철심', { a: 'm', size: 15, b: 1, c: C.sub });
    function wind(x, n, c) {
      var o = '';
      for (var i = 0; i < n; i++) { var y = 92 + i * (86 / (n - 1)); o += '<ellipse cx="' + x + '" cy="' + y.toFixed(1) + '" rx="26" ry="6" fill="none" stroke="' + c + '" stroke-width="2.2"/>'; }
      return o;
    }
    s += wind(158, 5, C.red) + wind(322, 9, C.blue);
    s += w(F, [[132, 92], [70, 92]], C.red) + w(F, [[132, 178], [70, 178]], C.red);
    s += w(F, [[348, 92], [410, 92]], C.blue) + w(F, [[348, 178], [410, 178]], C.blue);
    s += F.t(60, 135, '1차\nV1 · N1', { a: 'e', size: 15, b: 1, c: C.red });
    s += F.t(420, 135, '2차\nV2 · N2', { size: 15, b: 1, c: C.blue });
    s += F.box(60, 236, 360, 36, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM });
    s += F.t(240, 254, '권수비 a = N1 ÷ N2 = V1 ÷ V2 = I2 ÷ I1', { a: 'm', size: 15, b: 1 });
    s += F.t(240, 290, '전류는 거꾸로 — 전압을 올리면 전류는 줄어든다', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 306, s);
  };

  /* 정류 — 반파 · 전파 */
  W3['w3-rectify'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    function wave(x0, y0, wd, A, mode, c) {
      var d = '';
      for (var i = 0; i <= 96; i++) {
        var x = x0 + wd * i / 96, v = Math.sin(4 * Math.PI * i / 96);
        if (mode === 'half') v = Math.max(0, v); else if (mode === 'full') v = Math.abs(v);
        d += (i ? ' L' : 'M') + x.toFixed(1) + ',' + (y0 - A * v).toFixed(1);
      }
      return F.line(x0, y0, x0 + wd, y0, { c: C.grayM, w: 1 }) + F.path(d, { c: c, w: 2.4 });
    }
    s += F.t(30, 40, '입력(교류)', { size: 15, b: 1 }) + wave(170, 50, 280, 30, 'ac', C.ink);
    s += F.t(30, 130, '반파 정류', { size: 15, b: 1, c: C.blue }) + wave(170, 140, 280, 30, 'half', C.blue);
    s += F.t(30, 154, '평균 ≈ 0.45 E', { size: 14, b: 1, c: C.blue, ans: true });
    s += F.t(30, 220, '전파 정류', { size: 15, b: 1, c: C.red }) + wave(170, 230, 280, 30, 'full', C.red);
    s += F.t(30, 244, '평균 ≈ 0.9 E', { size: 14, b: 1, c: C.red, ans: true });
    s += F.t(240, 276, 'E = 입력 교류의 실횻값 · 다이오드(2단자)가 한쪽으로만 흘린다', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 294, s);
  };

  /* ═══ 4. 시퀀스 제어 ═══════════════════════════════ */

  /* 접점 기호 표 */
  W3['w3-contacts'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var x1 = 180, x2 = 340, y0 = 50;
    s += F.t(x1, y0, 'a 접점', { a: 'm', size: 16, b: 1, c: C.blue }) + F.t(x2, y0, 'b 접점', { a: 'm', size: 16, b: 1, c: C.red });
    s += F.t(x1, y0 + 22, '평소 열림 (NO · Make)', { a: 'm', size: 13, c: C.sub, ans: true }) + F.t(x2, y0 + 22, '평소 닫힘 (NC · Break)', { a: 'm', size: 13, c: C.sub, ans: true });
    var rows = [['푸시버튼', 'pb'], ['릴레이', 'ry'], ['타이머\n(한시 동작)', 'tm']];
    rows.forEach(function (r, k) {
      var y = 120 + k * 64;
      s += F.line(20, y - 32, 460, y - 32, { c: C.edge, w: 1 });
      s += F.t(30, y, r[0], { size: 15, b: 1 });
      [[x1, aC], [x2, bC]].forEach(function (p) {
        var x = p[0];
        s += F.line(x - 40, y, x - 8, y, { w: 2 }) + F.line(x + 8, y, x + 40, y, { w: 2 }) + p[1](F, x, y);
        if (r[1] === 'pb') s += F.line(x, y - 14, x, y - 24, { w: 1.6 }) + F.line(x - 8, y - 24, x + 8, y - 24, { w: 1.6 });
        if (r[1] === 'tm') s += F.path('M' + (x - 10) + ',' + (y - 22) + ' A10,10 0 0,1 ' + (x + 10) + ',' + (y - 22), { w: 1.6, c: C.purple });
      });
    });
    s += F.t(240, 312, '푸시버튼: 누를 때만 · 손 떼면 스프링으로 돌아옴', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 330, s);
  };

  /* 릴레이 동작 */
  W3['w3-relay'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    /* 코일 + 철심 */
    s += F.box(70, 120, 60, 90, { fill: C.grayM, r: 2, w: 2 });
    for (var i = 0; i < 6; i++) s += F.line(62, 128 + i * 14, 138, 134 + i * 14, { c: C.orange, w: 2.4 });
    s += w(F, [[70, 200], [30, 200], [30, 240]], C.orange) + w(F, [[130, 200], [160, 200], [160, 240]], C.orange);
    s += F.t(95, 262, '코일에 전기', { a: 'm', size: 14, b: 1, c: C.orange });
    /* 철편(아마추어) — 힌지 220,110 */
    s += F.circle(250, 120, 5, { fill: C.ink, w: 1 });
    s += F.line(250, 120, 110, 108, { w: 4, c: C.ink });
    s += F.arrow(150, 96, 150, 114, { c: C.red, w: 1.8, head: 8 }) + F.t(162, 88, '끌어당김', { size: 13, b: 1, c: C.red });
    /* 접점 — 철편 왼쪽이 끌려 내려가면 지렛대처럼 오른쪽 끝이 올라가 위쪽 접점에 붙는다 */
    s += F.line(250, 120, 344, 70, { w: 2.4, c: C.blue });
    s += F.circle(352, 64, 6, { fill: C.blueL, c: C.blue, w: 2 }) + F.circle(352, 124, 6, { fill: C.paper, w: 2 });
    s += F.t(366, 64, 'a 접점: 붙음', { size: 14, b: 1, c: C.blue, ans: true });
    s += F.t(366, 124, 'b 접점: 떨어짐', { size: 14, b: 1, c: C.red, ans: true });
    s += F.t(300, 150, '(코일에 전기가 들어간 상태)', { a: 'm', size: 12, c: C.sub });
    s += F.t(240, 30, '코일 → 전자석 → 철편을 끌어당김 → 접점이 바뀜', { a: 'm', size: 15, b: 1 });
    s += F.t(320, 200, '작은 전류(코일)로\n큰 전류(접점)를 켜고 끈다', { a: 'm', size: 14, c: C.sub });
    return F.svg(480, 282, s);
  };

  /* 주회로 — MCCB · MC · THR · M */
  W3['w3-main-circuit'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var xs = [120, 160, 200];
    xs.forEach(function (x, i) {
      s += F.t(x, 30, ['R', 'S', 'T'][i], { a: 'm', size: 14, b: 1 });
      s += F.line(x, 40, x, 66, { w: 2 });
      /* MCCB 접점 */
      s += F.line(x, 66, x - 10, 90, { w: 2 }) + F.line(x, 94, x, 120, { w: 2 });
      /* MC 주접점 */
      s += F.line(x, 120, x - 10, 144, { w: 2, c: C.blue }) + F.line(x, 148, x, 172, { w: 2 });
      /* THR 히터 */
      s += F.path('M' + x + ',172 l0,6 l8,0 l0,10 l-8,0 l0,6', { w: 2, c: C.red }) + F.line(x, 194, x, 226, { w: 2 });
    });
    s += F.line(110, 78, 210, 78, { c: C.sub, w: 1.2, dash: '4 3' }) + F.line(110, 132, 210, 132, { c: C.blue, w: 1.2, dash: '4 3' });
    s += F.box(104, 170, 112, 28, { fill: 'none', r: 2, w: 1.2, c: C.red, dash: '4 3' });
    s += F.circle(160, 250, 26, { fill: C.grayL, w: 2.2, label: 'M' });
    s += F.line(120, 226, 142, 234, { w: 2 }) + F.line(160, 226, 160, 224, { w: 2 }) + F.line(200, 226, 178, 234, { w: 2 });
    s += F.t(240, 80, 'MCCB — 배선용 차단기', { size: 15, b: 1 });
    s += F.t(240, 134, 'MC — 전자접촉기 주접점', { size: 15, b: 1, c: C.blue, ans: true });
    s += F.t(240, 184, 'THR — 열동계전기(과전류 보호)', { size: 15, b: 1, c: C.red, ans: true });
    s += F.t(240, 250, '3상 유도전동기', { size: 15, b: 1 });
    s += F.t(240, 296, '두 선을 바꿔 이으면 전동기가 거꾸로 돈다', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 314, s);
  };

  /* 래더 뼈대 */
  function rails(F, top, bot, L, R) { return F.line(L, top, L, bot, { w: 3 }) + F.line(R, top, R, bot, { w: 3 }); }

  /* 자기유지 */
  W3['w3-self-hold'] = function (F) {
    F = FF(F); var C = F.C, s = '', G = C.green;
    var L = 34, R = 446, y1 = 86, y2 = 160, J = 200;
    s += rails(F, 46, 196, L, R);
    s += F.line(L, y1, 102, y1, { w: 2 }) + bC(F, 110, y1) + F.line(118, y1, 172, y1, { w: 2 }) + aC(F, 180, y1) + F.line(188, y1, 352, y1, { w: 2 });
    s += coil(F, 372, y1, 'X', G, C.greenL) + F.line(390, y1, R, y1, { w: 2 });
    s += F.line(150, y1, 150, y2, { w: 2, c: G }) + F.line(150, y2, 172, y2, { w: 2, c: G }) + aC(F, 180, y2, G) + F.line(188, y2, 212, y2, { w: 2, c: G }) + F.line(212, y2, 212, y1, { w: 2, c: G });
    s += dot(F, 150, y1) + dot(F, 212, y1);
    s += F.t(110, 50, 'PB-OFF', { a: 'm', size: 14, b: 1 }) + F.t(180, 50, 'PB-ON', { a: 'm', size: 14, b: 1 });
    s += F.t(372, 50, '릴레이 코일', { a: 'm', size: 13, c: C.sub });
    s += F.t(226, y2, 'X-a (자기유지 접점)', { size: 14, b: 1, c: G, ans: true });
    s += F.box(40, 210, 400, 54, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM });
    s += F.t(240, 226, 'PB-ON 을 놓아도 X-a 로 전류가 계속 흐른다', { a: 'm', size: 14, b: 1 });
    s += F.t(240, 250, '끄는 것은 PB-OFF(b 접점)', { a: 'm', size: 14 });
    return F.svg(480, 280, s);
  };

  /* 정지우선 · 기동우선 */
  W3['w3-stop-start-prio'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    function rung(ox, stopFirst) {
      var o = '', L = ox, R = ox + 196, y1 = 90, y2 = 150;
      o += rails(F, 60, 176, L, R);
      if (stopFirst) {
        o += F.line(L, y1, L + 22, y1, { w: 2 }) + bC(F, L + 30, y1) + F.line(L + 38, y1, L + 62, y1, { w: 2 }) + aC(F, L + 74, y1) + F.line(L + 82, y1, R - 50, y1, { w: 2 });
        o += F.line(L + 54, y1, L + 54, y2, { w: 2 }) + F.line(L + 54, y2, L + 66, y2, { w: 2 }) + aC(F, L + 74, y2) + F.line(L + 82, y2, L + 98, y2, { w: 2 }) + F.line(L + 98, y2, L + 98, y1, { w: 2 });
        o += dot(F, L + 54, y1) + dot(F, L + 98, y1);
        o += F.t(L + 30, y1 - 24, 'OFF', { a: 'm', size: 13, b: 1 }) + F.t(L + 74, y1 - 24, 'ON', { a: 'm', size: 13, b: 1 }) + F.t(L + 74, y2 + 24, 'X-a', { a: 'm', size: 13 });
      } else {
        o += F.line(L, y1, L + 22, y1, { w: 2 }) + aC(F, L + 30, y1) + F.line(L + 38, y1, R - 50, y1, { w: 2 });
        o += F.line(L + 12, y1, L + 12, y2, { w: 2 }) + F.line(L + 12, y2, L + 54, y2, { w: 2 }) + bC(F, L + 62, y2) + F.line(L + 70, y2, L + 88, y2, { w: 2 }) + aC(F, L + 96, y2) + F.line(L + 104, y2, L + 120, y2, { w: 2 }) + F.line(L + 120, y2, L + 120, y1, { w: 2 });
        o += dot(F, L + 12, y1) + dot(F, L + 120, y1);
        o += F.t(L + 30, y1 - 24, 'ON', { a: 'm', size: 13, b: 1 }) + F.t(L + 62, y2 + 24, 'OFF', { a: 'm', size: 13, b: 1 }) + F.t(L + 96, y2 + 24, 'X-a', { a: 'm', size: 13 });
      }
      o += coil(F, R - 32, y1, 'X') + F.line(R - 14, y1, R, y1, { w: 2 });
      return o;
    }
    s += F.t(120, 28, '정지 우선', { a: 'm', size: 17, b: 1, c: C.red }) + rung(22, true);
    s += F.t(360, 28, '기동 우선', { a: 'm', size: 17, b: 1, c: C.blue }) + rung(262, false);
    s += F.t(120, 210, '함께 누르면 → 꺼진다', { a: 'm', size: 14, b: 1, c: C.red, ans: true });
    s += F.t(360, 210, '함께 누르면 → 켜진다', { a: 'm', size: 14, b: 1, c: C.blue, ans: true });
    s += F.t(240, 244, 'OFF(b)가 모든 길과 직렬이면 정지 우선 · ON 이 OFF 를 비켜 가면 기동 우선', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 262, s);
  };

  /* 인터로크 */
  W3['w3-interlock'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var L = 34, R = 446, y1 = 80, y2 = 170;
    s += rails(F, 44, 200, L, R);
    s += F.line(L, y1, 112, y1, { w: 2 }) + aC(F, 120, y1) + F.line(128, y1, 232, y1, { w: 2 }) + bC(F, 240, y1, C.red) + F.line(248, y1, 352, y1, { w: 2 }) + coil(F, 372, y1, 'X1') + F.line(390, y1, R, y1, { w: 2 });
    s += F.line(L, y2, 112, y2, { w: 2 }) + aC(F, 120, y2) + F.line(128, y2, 232, y2, { w: 2 }) + bC(F, 240, y2, C.blue) + F.line(248, y2, 352, y2, { w: 2 }) + coil(F, 372, y2, 'X2') + F.line(390, y2, R, y2, { w: 2 });
    s += F.t(120, y1 - 26, 'PB1 (정회전)', { a: 'm', size: 13, b: 1 }) + F.t(120, y2 - 26, 'PB2 (역회전)', { a: 'm', size: 13, b: 1 });
    s += F.t(240, y1 + 30, 'X2-b', { a: 'm', size: 14, b: 1, c: C.red, ans: true }) + F.t(240, y2 + 30, 'X1-b', { a: 'm', size: 14, b: 1, c: C.blue, ans: true });
    s += F.t(240, 232, '상대 코일의 b 접점을 내 줄에 직렬로 — 먼저 켜진 쪽이 상대를 막는다', { a: 'm', size: 13, c: C.sub });
    s += F.t(240, 254, '(이 그림은 자기유지 줄을 줄여 그렸다)', { a: 'm', size: 12, c: C.sub });
    return F.svg(480, 272, s);
  };

  /* 논리회로 — AND · OR 접점 + 진리표 + NAND · NOR */
  W3['w3-logic'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    /* AND — 직렬 */
    s += F.t(20, 36, 'AND = 직렬', { size: 16, b: 1, c: C.blue, ans: true });
    var y = 74;
    s += F.line(20, y, 52, y, { w: 2 }) + aC(F, 60, y) + F.line(68, y, 102, y, { w: 2 }) + aC(F, 110, y) + F.line(118, y, 160, y, { w: 2 }) + coil(F, 178, y, 'X') + F.line(196, y, 220, y, { w: 2 });
    s += F.t(60, y + 26, 'A', { a: 'm', size: 14, b: 1 }) + F.t(110, y + 26, 'B', { a: 'm', size: 14, b: 1 });
    /* OR — 병렬 */
    s += F.t(20, 136, 'OR = 병렬', { size: 16, b: 1, c: C.green, ans: true });
    var ya = 182, yb = 226;
    s += F.line(20, ya, 40, ya, { w: 2 }) + F.line(40, ya, 40, yb, { w: 2 }) + F.line(40, ya, 52, ya, { w: 2 }) + aC(F, 60, ya) + F.line(68, ya, 100, ya, { w: 2 });
    s += F.line(40, yb, 52, yb, { w: 2 }) + aC(F, 60, yb) + F.line(68, yb, 100, yb, { w: 2 }) + F.line(100, ya, 100, yb, { w: 2 });
    s += F.line(100, ya, 160, ya, { w: 2 }) + coil(F, 178, ya, 'X') + F.line(196, ya, 220, ya, { w: 2 });
    s += F.t(60, ya - 22, 'A', { a: 'm', size: 14, b: 1 }) + F.t(60, yb + 22, 'B', { a: 'm', size: 14, b: 1 });
    /* 진리표 */
    var tx = 250, ty = 40, cw = 44, rh = 30;
    var head = ['A', 'B', 'AND', 'OR', 'NAND', 'NOR'];
    var rows = [[0, 0, 0, 0, 1, 1], [0, 1, 0, 1, 1, 0], [1, 0, 0, 1, 1, 0], [1, 1, 1, 1, 0, 0]];
    var wd = [30, 30, 40, 36, 50, 44], xs = [tx];
    for (var i = 1; i < wd.length; i++) xs.push(xs[i - 1] + wd[i - 1]);
    s += F.box(tx, ty, 230, rh * 5, { fill: C.paper, r: 4, w: 1.4 });
    s += F.box(tx, ty, 230, rh, { fill: C.grayL, r: 4, w: 1.4 });
    head.forEach(function (h, k) { s += F.t(xs[k] + wd[k] / 2, ty + rh / 2, h, { a: 'm', size: 13, b: 1, halo: false }); });
    rows.forEach(function (r, j) {
      r.forEach(function (v, k) { s += F.t(xs[k] + wd[k] / 2, ty + rh * (j + 1.5), String(v), { a: 'm', size: 14, halo: false, b: k > 1, c: k > 1 ? (v ? C.red : C.sub) : C.ink, ans: k > 1 }); });
    });
    s += F.line(xs[2] - 1, ty, xs[2] - 1, ty + rh * 5, { w: 1.4, c: C.grayM });
    s += F.t(365, 222, 'NAND = AND 의 반대', { a: 'm', size: 13, c: C.sub }) + F.t(365, 244, 'NOR = OR 의 반대', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 268, s);
  };

  /* ═══ 5. 전기측정 ═══════════════════════════════ */

  /* 배율기 · 분류기 */
  W3['w3-meter-ext'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    /* 배율기 */
    s += F.t(120, 30, '배율기 — 전압계 범위 넓히기', { a: 'm', size: 15, b: 1 });
    var y = 100;
    s += F.line(20, y, 50, y, { w: 2 }) + meter(F, 66, y, 'V', C.red) + F.line(82, y, 120, y, { w: 2 }) + resH(F, 146, y, '') + F.line(172, y, 220, y, { w: 2 });
    s += F.t(146, y + 30, 'Rm', { a: 'm', size: 15, b: 1 });
    s += F.t(120, 164, '전압계와 직렬', { a: 'm', size: 15, b: 1, c: C.red, ans: true });
    s += F.t(120, 196, 'Rm = (m − 1) × Rv', { a: 'm', size: 14, b: 1 });
    /* 분류기 */
    s += F.line(240, 40, 240, 230, { c: C.grayM, w: 1, dash: '4 4' });
    s += F.t(360, 30, '분류기 — 전류계 범위 넓히기', { a: 'm', size: 15, b: 1 });
    var ya = 80, yb = 130;
    s += F.line(260, ya, 290, ya, { w: 2 }) + F.line(290, ya, 290, yb, { w: 2 }) + F.line(290, ya, 344, ya, { w: 2 }) + meter(F, 360, ya, 'A', C.blue) + F.line(376, ya, 430, ya, { w: 2 });
    s += F.line(290, yb, 334, yb, { w: 2 }) + resH(F, 360, yb, '') + F.line(386, yb, 430, yb, { w: 2 }) + F.line(430, ya, 430, yb, { w: 2 }) + F.line(430, ya, 460, ya, { w: 2 });
    s += dot(F, 290, ya) + dot(F, 430, ya);
    s += F.t(360, yb + 28, 'Rs', { a: 'm', size: 15, b: 1 });
    s += F.t(360, 190, '전류계와 병렬', { a: 'm', size: 15, b: 1, c: C.blue, ans: true });
    s += F.t(360, 216, 'Rs = Ra ÷ (n − 1)', { a: 'm', size: 14, b: 1 });
    s += F.t(240, 252, '전압계는 회로에 병렬, 전류계는 회로에 직렬로 단다', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 270, s);
  };

  /* 휘트스톤 브리지 */
  W3['w3-wheatstone'] = function (F) {
    F = FF(F); var C = F.C, s = '';
    var T = [200, 40], Lf = [90, 140], Rt = [310, 140], B = [200, 240];
    function arm(p, q, lab) {
      var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
      return F.line(p[0], p[1], q[0], q[1], { w: 2 }) +
        F.g(F.box(-24, -10, 48, 20, { fill: C.paper, r: 2, w: 2 }), { x: mx, y: my, r: ang.toFixed(1) }) +
        F.t(mx + (mx < 200 ? -30 : 30), my + (my < 140 ? -12 : 12), lab, { a: mx < 200 ? 'e' : 's', size: 16, b: 1 });
    }
    s += arm(T, Lf, 'P') + arm(T, Rt, 'Q') + arm(Lf, B, 'X') + arm(Rt, B, 'R');
    s += F.line(Lf[0], Lf[1], 184, 140, { w: 2 }) + meter(F, 200, 140, 'G', C.purple) + F.line(216, 140, Rt[0], Rt[1], { w: 2 });
    [T, Lf, Rt, B].forEach(function (p) { s += dot(F, p[0], p[1]); });
    s += F.line(200, 40, 200, 20, { w: 2 }) + F.line(200, 20, 40, 20, { w: 2 }) + F.line(40, 20, 40, 126, { w: 2 });
    s += batV(F, 40, 140, '') + F.line(40, 154, 40, 262, { w: 2 }) + F.line(40, 262, 200, 262, { w: 2 }) + F.line(200, 262, 200, 240, { w: 2 });
    s += F.box(330, 196, 140, 66, { fill: C.yellowL, r: 8, w: 1.2, c: C.grayM });
    s += F.t(400, 214, '검류계 0 일 때', { a: 'm', size: 14 }) + F.t(400, 240, 'P·R = Q·X', { a: 'm', size: 16, b: 1, c: C.red, ans: true });
    s += F.t(400, 40, '중저항 측정', { a: 'm', size: 15, b: 1 });
    s += F.t(400, 62, '마주 보는 변의 곱이 같다', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 282, s);
  };

  /* ── 캡션 ─────────────────────────────── */
  var CAP = {
    'w3-ohm': '옴의 법칙 — 전류계는 회로에 직렬, 전압계는 저항에 병렬로 단다',
    'w3-series': '직렬 연결 — 전류는 같고, 전압은 저항 크기에 비례해 나뉜다',
    'w3-parallel': '병렬 연결 — 전압은 같고, 전류는 저항에 반비례해 나뉜다',
    'w3-kcl': '키르히호프 제1법칙 — 한 점에 들어온 전류는 모두 나간다',
    'w3-kvl': '키르히호프 제2법칙 — 한 바퀴 도는 길에서 기전력의 합 = 전압강하의 합',
    'w3-sine': '사인파 교류 — 최댓값 · 실횻값(0.707배) · 평균값(0.637배)과 주기',
    'w3-phase': 'R · L · C 만의 회로 — 전류가 전압과 같이 가나, 늦나, 앞서나',
    'w3-imp-tri': '임피던스 삼각형 — R 과 X 가 직각, 빗변이 Z',
    'w3-power-tri': '전력 삼각형 — 유효전력 · 무효전력 · 피상전력과 그 단위',
    'w3-y-delta': '3상 Y 결선과 Δ 결선 — 어디에 √3 이 붙나',
    'w3-field-lines': '자기력선과 전기력선 — 나오는 곳 · 들어가는 곳',
    'w3-right-screw': '앙페르의 오른나사 법칙 — 전류 방향과 자기장 방향',
    'w3-fleming': '플레밍의 왼손(전동기) · 오른손(발전기) 법칙 — 세 손가락이 뜻하는 것',
    'w3-induction': '전자유도 — 코일 속 자속이 바뀌는 동안만 기전력이 생긴다',
    'w3-cap-sp': '콘덴서의 직렬 · 병렬 — 저항과 반대로 계산한다',
    'w3-dc-machine': '직류기의 구조 — 계자 · 전기자 · 정류자 · 브러시',
    'w3-transformer': '변압기 — 권수비대로 전압이 바뀌고 전류는 거꾸로 바뀐다',
    'w3-rectify': '정류 — 반파는 평균 0.45 E, 전파는 0.9 E',
    'w3-contacts': '접점 기호 — a 접점(평소 열림)과 b 접점(평소 닫힘)',
    'w3-relay': '릴레이 — 코일이 철편을 끌어당겨 a · b 접점이 동시에 바뀐다',
    'w3-main-circuit': '전동기 주회로 — 차단기 · 전자접촉기 · 열동계전기 · 전동기',
    'w3-self-hold': '자기유지 회로 — 기동 버튼을 놓아도 자기 접점으로 계속 켜져 있다',
    'w3-stop-start-prio': '정지 우선 · 기동 우선 회로 — 두 버튼을 함께 누르면 어떻게 되나',
    'w3-interlock': '인터로크 회로 — 서로의 b 접점으로 동시에 켜지지 않게 막는다',
    'w3-logic': '논리회로 — AND 는 직렬, OR 은 병렬, NAND · NOR 은 그 반대',
    'w3-meter-ext': '배율기와 분류기 — 계기의 측정 범위를 넓히는 저항',
    'w3-wheatstone': '휘트스톤 브리지 — 검류계가 0 이면 마주 보는 변의 곱이 같다'
  };
  Object.keys(CAP).forEach(function (k) { if (W3[k]) W3[k].cap = CAP[k]; });

  window.WFIG3 = Object.assign(window.WFIG3 || {}, W3);
})();

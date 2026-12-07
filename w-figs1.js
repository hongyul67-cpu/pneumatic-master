/* ══════════════════════════════════════════════════════════════
   공유압 마스터 — 필기 1과목 그림 (WFIG1) · links/fig.js 로 직접 그렸다(교재 그림을 따라 그리지 않음)
   상자 F 2026-12-07. 값은 { cap:'캡션', draw:function (F) { … return F.svg(…); } } — F = FIG.
   전역 이름은 WFIG1 만(figs.js 의 FIGS · fig.js 의 FIG 와 겹치지 않게). written.html 이 FIGS 로 모아 쓴다.
   ══════════════════════════════════════════════════════════════ */
window.WFIG1 = window.WFIG1 || {};

/* ─── figs-u1.js ─── */
(function () {
/* 상자 F 조각 — 1과목 U1 그림 4장 (포크 ①, 2026-12-07). 직접 짠 그림 — 교재 그림을 따르지 않았다. */
WFIG1['w1-unit-ladder'] = { cap: '표준 대기압 하나를 여러 단위로 — 어림으로는 1 kgf/cm² ≈ 1 bar ≈ 0.1 MPa',
  draw: function (F) {
    var C = F.C, t = F.t, box = F.box, line = F.line, s = '';
    s += box(170, 18, 180, 44, { fill: C.blueL, c: C.blue, label: '표준 대기압 1 atm', size: 16 });
    var vals = [['1.013 bar', 14], ['101.3 kPa', 114], ['760 mmHg', 214], ['10.33 mH₂O', 314], ['1.033 kgf/cm²', 414]];
    vals.forEach(function (v) {
      s += line(260, 62, v[1] + 46, 100, { c: C.line, w: 1.2 });
      s += box(v[1], 100, 92, 40, { fill: C.paper, c: C.ink, label: v[0], size: 12.5 });
    });
    s += t(260, 164, '모두 같은 크기의 압력', { a: 'm', size: 14, c: C.sub });
    s += box(60, 186, 400, 58, { fill: C.yellowL, c: C.orange, r: 10 });
    s += t(260, 206, '어림 셈', { a: 'm', b: 1, size: 14, c: C.orange });
    s += t(260, 228, '1 kgf/cm²  ≈  1 bar  ≈  0.1 MPa (100 kPa)', { a: 'm', b: 1, size: 16 });
    s += t(260, 266, 'N · kgf 는 힘의 단위 — 압력 단위가 아니다', { a: 'm', size: 13, c: C.red });
    return F.svg(520, 286, s);
  } };

WFIG1['w1-abs-gauge'] = { cap: '0 을 어디에 두나 — 절대압력은 완전 진공에서, 게이지압력은 대기압에서 잰다',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, arrow = F.arrow, box = F.box, s = '';
    var yV = 262, yA = 226, yP = 58;                       // 완전 진공 · 대기압 · 탱크 압력 (0.1 MPa = 36)
    s += line(40, yV, 450, yV, { w: 2.4 }) + t(44, yV + 16, '완전 진공 (절대압력 0)', { size: 13, c: C.sub });
    s += line(40, yA, 450, yA, { c: C.green, w: 1.6, dash: '6 4' }) + t(450, yA - 12, '대기압 (게이지압력 0)', { a: 'e', size: 13, c: C.green, b: 1 });
    s += line(40, yP, 450, yP, { c: C.line, w: 1.2, dash: '3 4' }) + t(450, yP - 12, '탱크 속 압력', { a: 'e', size: 13, c: C.sub });
    s += box(120, yP, 40, yV - yP, { fill: C.blueL, c: C.blue, r: 4 });
    s += t(140, 150, '절대\n압력', { a: 'm', b: 1, size: 14, c: C.blue });
    s += t(140, yP - 14, '0.7 MPa', { a: 'm', b: 1, size: 14, c: C.blue });
    s += box(250, yP, 40, yA - yP, { fill: C.greenL, c: C.green, r: 4 });
    s += t(270, 140, '게이지\n압력', { a: 'm', b: 1, size: 14, c: C.green });
    s += t(270, yP - 14, '0.6 MPa', { a: 'm', b: 1, size: 14, c: C.green });
    s += box(370, yA, 40, 24, { fill: C.redL, c: C.red, r: 3 });
    s += t(416, yA + 13, '진공 영역', { size: 13, b: 1, c: C.red });
    s += arrow(190, yA, 190, yV, { c: C.ink, w: 1.2, head: 8, both: true }) + t(198, (yA + yV) / 2, '대기압 0.1', { size: 12, c: C.sub });
    return F.svg(480, 300, s);
  } };

WFIG1['w1-laminar'] = { cap: '층류는 가지런히, 난류는 뒤섞여 — 레이놀즈 수 약 2,320 이 경계',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, arrow = F.arrow, path = F.path, s = '';
    function pipe(y) { return line(30, y, 450, y, { w: 2.4 }) + line(30, y + 80, 450, y + 80, { w: 2.4 }); }
    s += pipe(34);
    [52, 66, 80, 94, 108].forEach(function (y, i) {
      var len = [70, 140, 180, 140, 70][i];
      s += arrow(70, y, 70 + len + 120, y, { c: C.blue, w: 1.6, head: 8 });
    });
    s += t(440, 22, '층류 — Re 가 작다 (약 2,320 아래)', { a: 'e', b: 1, size: 14, c: C.blue });
    s += pipe(170);
    s += path('M60 200 C 100 180, 120 230, 160 205 S 220 180, 250 215 S 320 240, 360 200 S 400 190, 430 205', { c: C.red, w: 1.8 });
    s += path('M60 230 C 90 250, 140 215, 170 235 S 230 255, 270 228 S 330 205, 360 236 S 410 245, 430 228', { c: C.red, w: 1.8 });
    s += path('M120 220 c 10 -12, 26 -4, 18 8 c -6 9, -20 2, -14 -6', { c: C.red, w: 1.4 });
    s += path('M300 218 c 10 -12, 26 -4, 18 8 c -6 9, -20 2, -14 -6', { c: C.red, w: 1.4 });
    s += t(440, 158, '난류 — Re 가 크다 (빠름 · 굵은 관)', { a: 'e', b: 1, size: 14, c: C.red });
    s += t(240, 276, 'Re = 유속 × 관 안지름 ÷ 동점도', { a: 'm', b: 1, size: 15 });
    return F.svg(480, 296, s);
  } };

WFIG1['w1-orifice'] = { cap: '오리피스는 짧게, 초크는 길게 좁힌다 — 긴 통로일수록 기름 온도(점도)의 영향이 크다',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, arrow = F.arrow, box = F.box, s = '';
    function pipeWith(y, x1, x2, gap, col) {
      var o = '';
      o += line(30, y, 450, y, { w: 2.4 }) + line(30, y + 70, 450, y + 70, { w: 2.4 });
      o += box(x1, y, x2 - x1, 35 - gap / 2, { fill: col, c: C.ink, r: 0, w: 1.6 });
      o += box(x1, y + 35 + gap / 2, x2 - x1, 35 - gap / 2, { fill: col, c: C.ink, r: 0, w: 1.6 });
      o += arrow(50, y + 35, x1 - 12, y + 35, { c: C.blue, w: 2, head: 9 });
      o += arrow(x2 + 20, y + 35, 440, y + 35, { c: C.blue, w: 2, head: 9 });
      return o;
    }
    s += pipeWith(40, 232, 246, 14, C.grayM);
    s += t(240, 24, '오리피스 — 좁힌 길이가 지름보다 짧다', { a: 'm', b: 1, size: 15, c: C.blue });
    s += t(240, 128, '점도 영향 거의 없음', { a: 'm', size: 13, c: C.sub });
    s += pipeWith(176, 170, 310, 14, C.orangeL);
    s += t(240, 160, '초크 — 좁힌 길이가 지름보다 길다', { a: 'm', b: 1, size: 15, c: C.orange });
    s += t(240, 264, '점도(기름 온도) 영향 큼', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 284, s);
  } };
}());

/* ─── figs-u2.js ─── */
(function () {
/* 상자 F 조각 — 1과목 U2 그림 3장 (포크 ①, 2026-12-07). 직접 짠 그림 — 교재 그림을 따르지 않았다. */
WFIG1['w1-comp-tree'] = { cap: '공기압축기는 용적형(방을 좁혀 누름)과 터보형(속도를 압력으로)으로 갈린다',
  draw: function (F) {
    var C = F.C, t = F.t, box = F.box, line = F.line, s = '';
    function link(x1, y1, x2, y2) { return line(x1, y1, x1, (y1 + y2) / 2, { c: C.line, w: 1.4 }) + line(x1, (y1 + y2) / 2, x2, (y1 + y2) / 2, { c: C.line, w: 1.4 }) + line(x2, (y1 + y2) / 2, x2, y2, { c: C.line, w: 1.4 }); }
    s += box(170, 16, 140, 38, { fill: C.grayL, label: '공기압축기', size: 16 });
    s += link(240, 54, 150, 82) + link(240, 54, 380, 82);
    s += box(80, 82, 140, 36, { fill: C.blueL, c: C.blue, label: '용적형', size: 15 });
    s += box(320, 82, 120, 36, { fill: C.orangeL, c: C.orange, label: '터보형', size: 15 });
    s += link(150, 118, 80, 146) + link(150, 118, 230, 146);
    s += box(30, 146, 100, 32, { fill: C.paper, c: C.blue, label: '왕복식', size: 14 });
    s += box(180, 146, 100, 32, { fill: C.paper, c: C.blue, label: '회전식', size: 14 });
    s += link(380, 118, 380, 146);
    s += box(320, 146, 120, 32, { fill: C.paper, c: C.orange, label: '원심 · 축류', size: 14 });
    s += line(80, 178, 80, 196, { c: C.line, w: 1.4 }) + line(230, 178, 230, 196, { c: C.line, w: 1.4 });
    s += t(80, 214, '피스톤식\n다이어프램식', { a: 'm', size: 13 });
    s += t(230, 222, '스크루(나사)식\n베인식\n루츠 블로어', { a: 'm', size: 13 });
    s += line(380, 178, 380, 196, { c: C.line, w: 1.4 });
    s += t(380, 214, '대형 · 대용량\n맥동 없음', { a: 'm', size: 13, c: C.sub });
    s += t(240, 268, '방을 좁혀 누른다 ← → 날개로 속도를 준다', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 286, s);
  } };

WFIG1['w1-tank'] = { cap: '공기 탱크와 부속 — 모아 두고 맥동을 없애고 응축수를 아래로 뺀다',
  draw: function (F) {
    var C = F.C, t = F.t, box = F.box, line = F.line, arrow = F.arrow, circle = F.circle, callout = F.callout, s = '';
    s += box(170, 70, 110, 170, { fill: C.blueL, c: C.ink, r: 40, w: 2.2 });
    s += t(225, 155, '공기\n탱크', { a: 'm', b: 1, size: 16 });
    s += arrow(40, 210, 168, 210, { c: C.blue, w: 2.4 }) + t(40, 194, '압축기에서', { size: 13, c: C.blue });
    s += line(280, 100, 330, 100, { w: 2.2 }) + box(330, 88, 22, 24, { fill: C.paper, r: 2 }) + arrow(352, 100, 450, 100, { c: C.blue, w: 2.4 });
    s += t(450, 84, '현장으로', { a: 'e', size: 13, c: C.blue });
    s += callout(341, 100, 380, 132, '차단밸브', { size: 13 });
    s += line(205, 70, 205, 48, { w: 2 }) + circle(205, 36, 13, { fill: C.paper, w: 1.8 }) + line(205, 36, 212, 28, { w: 1.4 });
    s += callout(192, 36, 120, 30, '압력계', { size: 13, a: 'e' });
    s += line(245, 70, 245, 52, { w: 2 }) + box(236, 30, 18, 22, { fill: C.redL, c: C.red, r: 2 });
    s += callout(254, 40, 300, 30, '안전밸브', { size: 13 });
    s += line(280, 190, 310, 190, { w: 2 }) + box(310, 180, 34, 20, { fill: C.paper, r: 2, label: 'PS', size: 11 });
    s += callout(344, 190, 380, 210, '압력 스위치', { size: 13 });
    s += line(225, 240, 225, 262, { w: 2 }) + box(214, 262, 22, 14, { fill: C.grayM, r: 2 });
    s += callout(236, 269, 290, 268, '드레인 배출(응축수)', { size: 13 });
    s += t(100, 120, '맥동 제거\n압력 안정\n응축수 분리', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 290, s);
  } };

WFIG1['w1-dryers'] = { cap: '건조기 세 가지 — 식혀서(냉동) · 표면에 붙여서(흡착) · 녹여 들여서(흡수)',
  draw: function (F) {
    var C = F.C, t = F.t, box = F.box, line = F.line, arrow = F.arrow, circle = F.circle, path = F.path, s = '';
    var cols = [[20, '냉동식', C.blue, C.blueL], [170, '흡착식', C.green, C.greenL], [320, '흡수식', C.purple, C.purpleL]];
    cols.forEach(function (k) {
      var x = k[0];
      s += box(x, 40, 140, 150, { fill: k[3], c: k[2], r: 12, w: 1.8 });
      s += t(x + 70, 24, k[1], { a: 'm', b: 1, size: 16, c: k[2] });
    });
    /* 냉동식 — 냉각 코일 + 물방울 */
    s += path('M40 70 h100 v16 h-100 v16 h100 v16 h-100', { c: C.blue, w: 2 });
    [60, 90, 120].forEach(function (x) { s += path('M' + x + ' 140 q-6 10 0 14 q6 -4 0 -14', { c: C.blue, w: 1.4, fill: C.paper }); });
    s += t(90, 172, '식혀서 물로', { a: 'm', size: 13 });
    /* 흡착식 — 알갱이 + 붙은 점 */
    [[200, 80], [230, 78], [260, 84], [290, 80], [210, 110], [245, 112], [280, 108], [225, 140], [262, 142]].forEach(function (p) {
      s += circle(p[0], p[1], 11, { fill: C.paper, c: C.green, w: 1.6 });
      s += circle(p[0] + 8, p[1] - 8, 2.6, { fill: C.blue, c: C.blue, w: 0 });
    });
    s += t(240, 172, '표면에 붙여 (물리)', { a: 'm', size: 13 });
    /* 흡수식 — 흡수액 */
    s += box(338, 110, 104, 56, { fill: C.paper, c: C.purple, r: 4 });
    s += path('M338 120 q13 -8 26 0 t26 0 t26 0 t26 0', { c: C.purple, w: 1.6 });
    s += t(390, 142, '흡수액', { a: 'm', size: 13, c: C.purple });
    [360, 395, 425].forEach(function (x) { s += arrow(x, 66, x, 104, { c: C.blue, w: 1.4, head: 7 }); });
    s += t(390, 180, '녹여 들여 (화학)', { a: 'm', size: 13 });
    s += t(90, 216, '가장 흔함', { a: 'm', size: 13, c: C.sub });
    s += t(240, 216, '노점 최저 약 −70 ℃', { a: 'm', size: 13, c: C.sub });
    s += t(390, 216, '움직이는 부분 없음', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 236, s);
  } };
}());

/* ─── figs-u3.js ─── */
(function () {
/* 상자 F 조각 — U3 그림 3장 (포크 ②, 2026-12-07). 책 그림을 따라 그리지 않고 개념만 새로 짰다. */
WFIG1['w1-poppet-spool'] = { cap: '포핏식은 마개가 시트에서 수직으로 들리고, 스풀식은 막대가 축 방향으로 미끄러진다', draw: function (F) {
  var C = F.C, t = F.t, box = F.box, line = F.line, arrow = F.arrow, s = '';
  /* 왼쪽 — 포핏식 */
  s += t(125, 30, '포핏식', { a: 'm', b: 1, size: 17 });
  s += box(35, 50, 180, 120, { fill: C.grayL, c: C.line, r: 6 });
  s += box(35, 100, 72, 12, { fill: C.grayM, c: C.ink, r: 0, w: 1.4 }) + box(143, 100, 72, 12, { fill: C.grayM, c: C.ink, r: 0, w: 1.4 });
  s += F.poly([[100, 128], [150, 128], [140, 113], [110, 113]], { close: 1, fill: C.blueL, c: C.blue, w: 1.8 });
  s += line(125, 128, 125, 162, { c: C.blue, w: 3 });
  s += arrow(185, 152, 185, 118, { c: C.red, w: 2.4 });
  s += t(60, 145, 'IN', { a: 'm', b: 1, size: 14, c: C.sub }) + t(60, 75, 'OUT', { a: 'm', b: 1, size: 14, c: C.sub });
  s += t(125, 196, '· 수직으로 들려 열린다\n· 먼지에 강하고 오래 간다\n· 여는 힘이 많이 든다', { a: 'm', size: 13 });
  /* 오른쪽 — 스풀식 */
  s += t(355, 30, '스풀식', { a: 'm', b: 1, size: 17 });
  s += box(260, 80, 190, 50, { fill: C.paper, c: C.ink, r: 4, w: 1.8 });
  s += box(280, 84, 38, 42, { fill: C.blueL, c: C.blue, r: 2, w: 1.6 }) + box(362, 84, 38, 42, { fill: C.blueL, c: C.blue, r: 2, w: 1.6 });
  s += line(318, 105, 362, 105, { c: C.blue, w: 5 }) + line(262, 105, 280, 105, { c: C.blue, w: 5 }) + line(400, 105, 448, 105, { c: C.blue, w: 5 });
  s += line(300, 60, 300, 80, { w: 2 }) + line(380, 60, 380, 80, { w: 2 }) + line(340, 130, 340, 148, { w: 2 });
  s += t(300, 52, 'A', { a: 'm', b: 1, size: 13 }) + t(380, 52, 'B', { a: 'm', b: 1, size: 13 }) + t(354, 146, 'P', { a: 'm', b: 1, size: 13 });
  s += arrow(290, 160, 420, 160, { c: C.red, w: 2.4, both: true });
  s += t(355, 196, '· 축 방향으로 미끄러진다\n· 포트가 많은 밸브에 알맞다\n· 여는 힘이 작다', { a: 'm', size: 13 });
  return F.svg(480, 240, s);
} };

WFIG1['w1-special-cyl'] = { cap: '탠덤은 힘을, 텔레스코프는 행정을, 로드리스는 설치 길이를 해결한다', draw: function (F) {
  var C = F.C, t = F.t, box = F.box, line = F.line, s = '';
  /* 탠덤 */
  s += t(20, 65, '탠덤', { b: 1, size: 15 });
  s += box(110, 45, 120, 40, { fill: C.paper, c: C.ink, r: 3, w: 1.8 }) + box(230, 45, 120, 40, { fill: C.paper, c: C.ink, r: 3, w: 1.8 });
  s += box(150, 47, 8, 36, { fill: C.ink, c: C.ink, r: 0 }) + box(270, 47, 8, 36, { fill: C.ink, c: C.ink, r: 0 });
  s += line(158, 65, 270, 65, { w: 4 }) + line(278, 65, 395, 65, { w: 5 });
  s += t(470, 65, '힘 약 2배', { a: 'e', b: 1, size: 13, c: C.red });
  /* 텔레스코프 */
  s += t(20, 142, '텔레스코프', { b: 1, size: 15 });
  s += box(110, 120, 110, 44, { fill: C.paper, c: C.ink, r: 3, w: 1.8 });
  s += box(220, 126, 90, 32, { fill: C.blueL, c: C.blue, r: 3, w: 1.6 });
  s += box(310, 132, 70, 20, { fill: C.blueL, c: C.blue, r: 3, w: 1.6 });
  s += t(470, 142, '접으면 짧고\n펴면 길다', { a: 'e', b: 1, size: 13, c: C.blue });
  /* 로드리스 */
  s += t(20, 228, '로드리스', { b: 1, size: 15 });
  s += box(110, 215, 290, 26, { fill: C.paper, c: C.ink, r: 3, w: 1.8 });
  s += box(245, 217, 20, 22, { fill: C.ink, c: C.ink, r: 0 });
  s += box(220, 189, 70, 22, { fill: C.greenL, c: C.green, r: 4, w: 1.6, label: '테이블', size: 13 });
  s += line(255, 211, 255, 217, { c: C.green, w: 2, dash: '3 2' });
  s += F.arrow(200, 270, 310, 270, { c: C.green, w: 2, both: true });
  s += t(470, 228, '자리 절약', { a: 'e', b: 1, size: 13, c: C.green });
  return F.svg(480, 290, s);
} };

WFIG1['w1-cyl-mount'] = { cap: '풋 · 플랜지는 고정형, 클레비스 · 트러니언은 핀을 중심으로 흔들리는 요동형', draw: function (F) {
  var C = F.C, t = F.t, box = F.box, line = F.line, s = '';
  function cyl(x, y) {
    return box(x + 40, y + 22, 110, 36, { fill: C.paper, c: C.ink, r: 3, w: 1.8 }) + line(x + 150, y + 40, x + 200, y + 40, { w: 5 });
  }
  function swing(x, y) {        /* 흔들림 표시 — 로드 끝의 원호 */
    return F.path('M' + (x + 196) + ',' + (y + 18) + ' Q' + (x + 212) + ',' + (y + 40) + ' ' + (x + 196) + ',' + (y + 62), { c: C.orange, w: 1.8, dash: '4 3' });
  }
  var cells = [[10, 30, '풋형', '고정 — 가장 간단'], [245, 30, '플랜지형', '고정 — 가장 튼튼'],
               [10, 165, '클레비스형', '요동 — 꼬리 핀'], [245, 165, '트러니언형', '요동 — 몸통 핀']];
  cells.forEach(function (k) { s += t(k[0] + 110, k[1] + 6, k[2], { a: 'm', b: 1, size: 15 }) + cyl(k[0], k[1]) +
    t(k[0] + 110, k[1] + 96, k[3], { a: 'm', size: 13, c: C.sub }); });
  /* 풋 */
  s += box(55, 88, 14, 14, { fill: C.grayM, c: C.ink, r: 0, w: 1.4 }) + box(141, 88, 14, 14, { fill: C.grayM, c: C.ink, r: 0, w: 1.4 });
  s += line(35, 102, 215, 102, { w: 2.4 }) + F.hatch(35, 102, 180, 8, { gap: 8, c: C.line });
  /* 플랜지 */
  s += box(395, 42, 10, 56, { fill: C.grayM, c: C.ink, r: 0, w: 1.4 }) + line(410, 38, 410, 102, { w: 2.4 });
  /* 클레비스 — 꼬리 고리 + 핀 */
  s += line(50, 205, 32, 205, { w: 3 }) + F.circle(26, 205, 7, { fill: C.paper, c: C.ink, w: 1.8 }) + F.circle(26, 205, 2.5, { fill: C.orange, c: C.orange });
  s += swing(10, 165);
  /* 트러니언 — 몸통 가운데 핀 */
  s += F.circle(340, 205, 7, { fill: C.orange, c: C.ink, w: 1.6 }) + line(340, 178, 340, 186, { w: 3 }) + line(340, 224, 340, 232, { w: 3 });
  s += swing(245, 165);
  return F.svg(480, 290, s);
} };
}());

/* ─── figs-u4.js ─── */
(function () {
/* 상자 F 조각 — U4 그림 3장 (포크 ②, 2026-12-07). 책 그림을 따라 그리지 않고 개념만 새로 짰다. */
WFIG1['w1-pump-tree'] = { cap: '유압 펌프는 거의 다 용적형 — 기름을 칸에 가둬 밀어낸다', draw: function (F) {
  var C = F.C, t = F.t, box = F.box, line = F.line, s = '';
  s += box(170, 18, 140, 38, { fill: C.blueL, c: C.blue, label: '유압 펌프', size: 16 });
  s += line(240, 56, 145, 88, { c: C.line, w: 1.6 }) + line(240, 56, 375, 88, { c: C.line, w: 1.6 });
  s += box(55, 88, 180, 38, { fill: C.greenL, c: C.green, label: '용적형(용량형)', size: 15 });
  s += box(300, 88, 150, 38, { fill: C.grayL, c: C.line, label: '비용적형', size: 15 });
  s += line(145, 126, 80, 156, { c: C.line, w: 1.4 }) + line(145, 126, 205, 156, { c: C.line, w: 1.4 });
  s += box(20, 156, 120, 34, { fill: C.paper, c: C.green, label: '회전형', size: 14 });
  s += box(150, 156, 110, 34, { fill: C.paper, c: C.green, label: '왕복형', size: 14 });
  s += line(80, 190, 80, 206, { c: C.line, w: 1.4 }) + line(205, 190, 205, 206, { c: C.line, w: 1.4 });
  s += box(20, 206, 120, 72, { fill: C.paper, c: C.line, label: '기어\n베인\n나사', size: 14 });
  s += box(150, 206, 110, 72, { fill: C.paper, c: C.line, label: '피스톤\n(액시얼 ·\n레이디얼)', size: 13 });
  s += line(375, 126, 375, 156, { c: C.line, w: 1.4 });
  s += box(300, 156, 150, 34, { fill: C.paper, c: C.line, label: '원심 · 축류 · 혼류', size: 13 });
  s += t(375, 236, '압력이 오르면\n토출량이 뚝 떨어져\n유압에는 잘 안 쓴다', { a: 'm', size: 12, c: C.sub });
  return F.svg(480, 296, s);
} };

WFIG1['w1-pump-types'] = { cap: '기어 · 베인 · 피스톤 펌프를 단면으로 — 무엇이 기름을 가두는가', draw: function (F) {
  var C = F.C, t = F.t, box = F.box, line = F.line, s = '', i, a;
  /* 기어 */
  s += t(85, 34, '기어 펌프', { a: 'm', b: 1, size: 15 });
  s += box(22, 62, 126, 86, { fill: C.grayL, c: C.ink, r: 36, w: 1.8 });
  for (i = 0; i < 8; i++) {          /* 이 — 바깥으로 튀어나온 짧은 막대, 두 기어는 반 칸 엇갈려 맞물림 */
    a = i * Math.PI / 4;
    s += line(60 + 22 * Math.cos(a), 105 + 22 * Math.sin(a), 60 + 30 * Math.cos(a), 105 + 30 * Math.sin(a), { w: 5 });
    s += line(110 + 22 * Math.cos(a + 0.39), 105 + 22 * Math.sin(a + 0.39), 110 + 30 * Math.cos(a + 0.39), 105 + 30 * Math.sin(a + 0.39), { w: 5 });
  }
  s += F.circle(60, 105, 23, { fill: C.paper, c: C.ink, w: 1.6 }) + F.circle(110, 105, 23, { fill: C.paper, c: C.ink, w: 1.6 });
  s += F.circle(60, 105, 3, { fill: C.ink, c: C.ink }) + F.circle(110, 105, 3, { fill: C.ink, c: C.ink });
  s += t(85, 182, '싸고 튼튼\n폐입 현상 주의', { a: 'm', size: 13 });
  /* 베인 — 캠 링 안에 한쪽으로 치우친 로터 */
  var cx = 240, cy = 105, R = 48, rx = 230, rr = 28;
  s += t(240, 34, '베인 펌프', { a: 'm', b: 1, size: 15 });
  s += F.circle(cx, cy, R, { fill: C.paper, c: C.ink, w: 2 });
  for (i = 0; i < 8; i++) {
    a = i * Math.PI / 4;
    var dx = Math.cos(a), dy = Math.sin(a), px = rx - cx, py = 0;
    var b = px * dx + py * dy, k = -b + Math.sqrt(b * b - (px * px + py * py - R * R));   /* 로터 중심에서 링까지 거리 */
    s += line(rx + rr * dx, cy + rr * dy, rx + k * dx, cy + k * dy, { c: C.blue, w: 3 });
  }
  s += F.circle(rx, cy, rr, { fill: C.blueL, c: C.blue, w: 1.6 });
  s += t(240, 182, '조용 · 맥동 적음\n베인 닳아도 압력 유지', { a: 'm', size: 13 });
  /* 피스톤 — 사판 + 실린더 블록 */
  s += t(395, 34, '피스톤 펌프', { a: 'm', b: 1, size: 15 });
  s += line(338, 62, 356, 150, { c: C.orange, w: 5 });
  s += box(370, 70, 66, 70, { fill: C.grayL, c: C.ink, r: 4, w: 1.8 });
  s += box(352, 80, 40, 12, { fill: C.paper, c: C.ink, r: 2, w: 1.4 }) + box(356, 100, 36, 12, { fill: C.paper, c: C.ink, r: 2, w: 1.4 }) +
       box(360, 120, 32, 12, { fill: C.paper, c: C.ink, r: 2, w: 1.4 });
  s += line(436, 105, 468, 105, { w: 4 });
  s += t(322, 140, '사판', { a: 'm', size: 12, c: C.orange, b: 1 });
  s += t(395, 182, '효율 · 압력 최고\n흡입 능력은 약함', { a: 'm', size: 13 });
  return F.svg(480, 220, s);
} };

WFIG1['w1-pump-power'] = { cap: '전동기가 넣은 동력 중 효율만큼이 기름의 동력(p × Q)이 된다', draw: function (F) {
  var C = F.C, t = F.t, box = F.box, s = '';
  s += box(20, 40, 110, 50, { fill: C.grayL, c: C.ink, label: '전동기', size: 15 });
  s += F.arrow(130, 65, 180, 65, { c: C.ink, w: 2.4 });
  s += t(155, 48, '축동력', { a: 'm', size: 12, c: C.sub });
  s += box(180, 40, 110, 50, { fill: C.blueL, c: C.blue, label: '펌프', size: 15 });
  s += t(235, 104, '× 전효율', { a: 'm', size: 13, b: 1, c: C.red });
  s += F.arrow(290, 65, 340, 65, { c: C.blue, w: 2.4 });
  s += box(340, 40, 120, 50, { fill: C.greenL, c: C.green, label: '기름 동력\np × Q', size: 14 });
  s += box(20, 130, 440, 104, { fill: C.paper, c: C.line, r: 10 });
  s += t(40, 152, 'L [kW] = p × Q ÷ 612', { size: 16, b: 1, c: C.blue });
  s += t(40, 180, 'L [PS] = p × Q ÷ 450', { size: 16, b: 1, c: C.blue });
  s += t(40, 206, 'p : kgf/cm²   Q : L/min', { size: 13, c: C.sub });
  s += t(40, 226, '전효율 = 용적 효율 × 기계 효율', { size: 13, b: 1, c: C.red });
  return F.svg(480, 250, s);
} };
}());

/* ─── figs-u5.js ─── */
(function () {
/* 상자 F 조각 — 1과목 5단원 「유압 부속기기 · 작동유」 그림 3장 (포크 ③, 2026-12-07)
   links/fig.js 의 FIG(F)로 새로 그림. 교재 그림을 따라 그리지 않았다.
   필터 기호는 KS B 0054 / ISO 1219-1 꼴(마름모 + 가운데 점선) — symbols.js 「필터」와 같은 규칙. */

(function () {
/* 필터 기호 — (cx,cy) 가운데, 관로가 위아래로 지나갈 때 */
function w1u5Filter(F, cx, cy, s, c) {
  s = s || 16;
  return F.poly([[cx, cy - s], [cx + s, cy], [cx, cy + s], [cx - s, cy]], { close: 1, fill: F.C.paper, w: 1.8, c: c }) +
    F.line(cx - s, cy, cx + s, cy, { w: 1.4, dash: '4 3', c: c });
}

WFIG1['w1-strainer-filter'] = { cap: '스트레이너는 펌프가 빨아들이는 입(흡입) 쪽, 필터는 나가는 길(토출)과 돌아오는 길(귀환)에 단다',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, R = C.red, B = C.blue, s = '';
    /* 탱크 */
    s += F.box(40, 222, 400, 78, { fill: C.paper, c: C.ink, w: 2, r: 4 });
    s += F.box(42, 238, 396, 60, { fill: C.blueL, c: C.blueL, w: 0.1, r: 2 });
    s += t(60, 286, '오일 탱크', { size: 13, c: C.sub, b: 1 });
    /* 흡입관 + 스트레이너 */
    s += line(130, 186, 130, 248, { c: R, w: 2.4 });
    s += w1u5Filter(F, 130, 266, 14, C.green);
    s += F.callout(144, 266, 220, 270, '스트레이너 (흡입)', { c: C.green, b: 1, size: 15, ans: true });
    /* 펌프 */
    s += F.circle(130, 162, 24, { fill: C.paper, c: C.ink, w: 2 });
    s += F.poly([[130, 140], [120, 156], [140, 156]], { close: 1, fill: C.ink, w: 1, c: C.ink });
    s += t(92, 162, '펌프', { a: 'e', size: 14, b: 1 });
    /* 토출관 + 라인 필터 */
    s += line(130, 138, 130, 70, { c: R, w: 2.4 }) + line(130, 70, 184, 70, { c: R, w: 2.4 });
    s += F.g(w1u5Filter(F, 0, 0, 14, C.green), { x: 200, y: 70, r: 90 });
    s += F.arrow(216, 70, 296, 70, { c: R, w: 2.4 });
    s += F.callout(200, 84, 236, 118, '라인 필터 (토출)', { c: C.green, b: 1, size: 15, ans: true });
    /* 회로 */
    s += F.box(296, 44, 140, 52, { fill: C.grayL, c: C.ink, w: 1.6, r: 8, label: '밸브 · 실린더', size: 15 });
    /* 귀환관 + 리턴 필터 */
    s += line(400, 96, 400, 136, { c: B, w: 2.4 });
    s += w1u5Filter(F, 400, 152, 14, C.green);
    s += F.arrow(400, 166, 400, 262, { c: B, w: 2.4 });
    s += F.callout(386, 152, 316, 172, '리턴 필터 (귀환)', { c: C.green, b: 1, size: 15, a: 'e', ans: true });
    s += t(410, 214, '귀환', { size: 13, c: B, b: 1 });
    s += t(140, 206, '흡입', { size: 13, c: R, b: 1 });
    s += t(232, 52, '토출', { size: 13, c: R, b: 1, a: 'm' });
    return F.svg(480, 310, s);
  } };

WFIG1['w1-accum'] = { cap: '블래더형 어큐뮬레이터 — 기름이 밀려 들면 질소 주머니가 눌렸다가, 필요할 때 기름을 밀어낸다. 펌프 쪽엔 체크 밸브, 정비용 스톱 밸브',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, B = C.blue, s = '';
    /* ── 왼쪽: 단면 ── */
    s += t(120, 24, '속 모습', { a: 'm', b: 1, size: 15 });
    s += F.box(60, 40, 120, 220, { fill: C.blueL, c: C.ink, w: 2.4, r: 56 });
    s += F.path('M76,96 Q76,50 120,50 Q164,50 164,96 L164,150 Q164,186 120,186 Q76,186 76,150 Z',
      { fill: C.orangeL, c: C.orange, w: 2 });
    s += t(120, 120, '질소 가스', { a: 'm', b: 1, size: 15, c: C.orange });
    s += t(120, 140, '(블래더 속)', { a: 'm', size: 12, c: C.orange });
    s += t(120, 222, '기름', { a: 'm', b: 1, size: 15, c: B });
    s += F.box(110, 30, 20, 14, { fill: C.grayM, c: C.ink, w: 1.4, r: 2 });
    s += F.callout(130, 36, 186, 30, '가스\n주입구', { size: 12 });
    s += line(120, 260, 120, 290, { c: B, w: 3 });
    s += F.arrow(134, 296, 134, 268, { c: B, w: 1.8, head: 8 }) + F.arrow(106, 268, 106, 296, { c: B, w: 1.8, head: 8 });
    s += t(120, 310, '기름이 드나든다', { size: 12, c: B, a: 'm' });
    /* ── 오른쪽: 다는 법 ── */
    s += line(232, 18, 232, 290, { c: C.edge, w: 1.4 });
    s += t(360, 24, '다는 법', { a: 'm', b: 1, size: 15 });
    /* 펌프 */
    s += F.circle(276, 248, 20, { fill: C.paper, c: C.ink, w: 2 });
    s += F.poly([[276, 229], [267, 243], [285, 243]], { close: 1, fill: C.ink, w: 1, c: C.ink });
    s += t(276, 282, '펌프', { a: 'm', size: 13, b: 1 });
    /* 펌프 → 위로 → 체크 밸브 → 회로 */
    s += line(276, 228, 276, 186, { c: B, w: 2.2 });
    s += F.poly([[264, 170], [276, 186], [288, 170]], { w: 1.8 }) + F.circle(276, 168, 7, { fill: C.paper, c: C.ink, w: 1.8 });
    s += line(276, 161, 276, 80, { c: B, w: 2.2 }) + F.arrow(276, 80, 460, 80, { c: B, w: 2.2 });
    s += t(452, 64, '회로로', { a: 'e', size: 13, b: 1, c: B });
    s += F.callout(288, 172, 306, 206, '체크 밸브', { b: 1, size: 14, c: C.green, ans: true });
    /* 가지 → 스톱 밸브 → 어큐뮬레이터 */
    s += F.circle(390, 80, 3.5, { fill: C.ink, c: C.ink, w: 1 });
    s += line(390, 80, 390, 108, { c: B, w: 2.2 });
    s += F.poly([[380, 108], [400, 108], [380, 128], [400, 128]], { close: 1, fill: C.paper, w: 1.8 });
    s += F.callout(400, 114, 420, 100, '스톱\n밸브', { size: 12 });
    s += line(390, 128, 390, 160, { c: B, w: 2.2 });
    s += F.box(376, 160, 28, 76, { fill: C.paper, c: C.ink, w: 2, r: 14 });
    s += line(376, 198, 404, 198, { w: 1.6 });
    s += F.poly([[390, 168], [384, 180], [396, 180]], { close: 1, fill: C.ink, w: 1 });
    s += t(390, 254, '어큐뮬레이터', { a: 'm', b: 1, size: 14, c: C.green, ans: true });
    return F.svg(480, 320, s);
  } };

WFIG1['w1-oil-tank'] = { cap: '오일 탱크 — 격판으로 귀환 쪽과 흡입 쪽을 나눠, 돌아온 기름이 식고 거품 · 찌꺼기를 내려놓은 뒤 펌프로 가게 한다',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, R = C.red, B = C.blue, s = '';
    /* 다리 */
    s += F.box(64, 262, 16, 22, { fill: C.grayM, c: C.ink, w: 1.4, r: 2 }) + F.box(400, 262, 16, 22, { fill: C.grayM, c: C.ink, w: 1.4, r: 2 });
    /* 기름 + 탱크 */
    s += F.path('M42,122 L438,122 L438,254 L42,262 Z', { fill: C.blueL, c: 'none', w: 0.1 });
    s += F.path('M40,76 L440,76 L440,256 L40,264 Z', { fill: 'none', c: C.ink, w: 2.4 });
    s += line(42, 122, 438, 122, { c: B, w: 1.2, dash: '6 4' });
    s += t(434, 112, '유면', { a: 'e', size: 12, c: B });
    /* 격판 */
    s += F.box(234, 158, 10, 99, { fill: C.grayM, c: C.ink, w: 1.6, r: 1 });
    s += F.callout(244, 190, 300, 232, '격판(배플)', { b: 1, size: 14, c: C.green, ans: true });
    /* 흐름: 귀환 쪽 → 격판 위 → 흡입 쪽 */
    s += F.route([[352, 212], [300, 146], [180, 146], [128, 212]], { c: B, w: 1.8, head: 9, dash: '6 4', flow: true });
    /* 귀환관 (오른쪽) */
    s += line(372, 30, 372, 214, { c: B, w: 3 });
    s += t(380, 40, '귀환관', { size: 13, c: B, b: 1 });
    s += t(436, 236, '귀환관 끝은\n기름 속에', { size: 12, c: B, a: 'e' });
    /* 흡입관 + 스트레이너 (왼쪽) */
    s += line(110, 30, 110, 208, { c: R, w: 3 });
    s += w1u5Filter(F, 110, 224, 12, C.green);
    s += t(126, 238, '스트레이너', { size: 12, c: C.green, b: 1 });
    s += t(104, 40, '펌프로 ↑', { size: 12, c: R, b: 1, a: 'e' });
    /* 주유구 · 통기 청정기 */
    s += F.box(180, 62, 34, 14, { fill: C.grayM, c: C.ink, w: 1.4, r: 2 });
    s += F.callout(197, 62, 197, 40, '주유구(여과망)', { size: 13, a: 'm' });
    s += F.box(282, 56, 30, 20, { fill: C.grayM, c: C.ink, w: 1.4, r: 4 });
    s += F.callout(297, 56, 297, 40, '통기 청정기', { size: 13, a: 'm' });
    /* 드레인 */
    s += F.box(28, 254, 12, 12, { fill: C.grayM, c: C.ink, w: 1.4, r: 2 });
    s += t(90, 292, '← 낮은 쪽에 드레인 마개', { size: 12, c: C.sub, a: 's' });
    return F.svg(480, 300, s);
  } };
}());
}());

/* ─── figs-u6.js ─── */
(function () {
/* 상자 F 조각 — 1과목 6단원 「기호 규칙 · 회로 더 보기」 그림 3장 (포크 ③, 2026-12-07)
   links/fig.js 의 FIG(F)로 새로 그림. 교재 그림을 따라 그리지 않았다.
   밸브 칸 · 막힌 포트(T 자) 표기는 symbols.js · figs.js(KS B 0054 / ISO 1219-1) 와 같은 규칙. */
(function () {

WFIG1['w1-line-circle'] = { cap: '선의 모양과 원의 크기만 봐도 기호의 뜻이 반은 보인다',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, s = '';
    s += t(120, 26, '선', { a: 'm', b: 1, size: 17 });
    s += t(360, 26, '원', { a: 'm', b: 1, size: 17 });
    s += line(240, 14, 240, 296, { c: C.edge, w: 1.4 });
    /* 선 네 가지 */
    var rows = [
      ['실선', '주관로 · 신호선', function (y) { return line(24, y, 108, y, { w: 2.4 }); }],
      ['파선', '파일럿 · 드레인', function (y) { return line(24, y, 108, y, { w: 2.2, dash: '7 5' }); }],
      ['1점 쇄선', '포위선(한 덩어리)', function (y) { return line(24, y, 108, y, { w: 2, dash: '16 5 3 5' }); }],
      ['복선', '기계적 결합', function (y) { return line(24, y - 4, 108, y - 4, { w: 2 }) + line(24, y + 4, 108, y + 4, { w: 2 }); }]
    ];
    rows.forEach(function (r, i) {
      var y = 70 + i * 60;
      s += r[2](y);
      s += t(120, y - 10, r[0], { b: 1, size: 15, ans: true });
      s += t(120, y + 12, r[1], { size: 12, c: C.sub });
    });
    /* 원 다섯 가지 */
    var cy = [62, 116, 164, 208, 256];
    s += F.circle(290, cy[0], 22, { fill: C.paper, c: C.ink, w: 2 });
    s += t(326, cy[0], '큰 원 — 펌프 · 압축기 · 모터', { size: 13, b: 1 });
    s += F.circle(290, cy[1], 14, { fill: C.paper, c: C.ink, w: 2 });
    s += t(326, cy[1], '중간 원 — 계측기 · 회전 이음', { size: 13, b: 1 });
    s += F.circle(290, cy[2], 7, { fill: C.paper, c: C.ink, w: 2 });
    s += t(326, cy[2], '작은 원 — 체크 볼 · 롤러', { size: 13, b: 1 });
    s += line(270, cy[3], 310, cy[3], { w: 2 }) + line(290, cy[3] - 16, 290, cy[3], { w: 2 }) + F.circle(290, cy[3], 4, { fill: C.ink, c: C.ink, w: 1 });
    s += t(326, cy[3], '점 — 관로가 이어진 곳', { size: 13, b: 1 });
    s += F.path('M268,' + (cy[4] + 8) + ' A22,22 0 0 1 312,' + (cy[4] + 8) + ' Z', { fill: C.paper, c: C.ink, w: 2 });
    s += t(326, cy[4], '반원 — 요동형(각도 제한)', { size: 13, b: 1 });
    return F.svg(480, 300, s);
  } };

WFIG1['w1-circuit-layout'] = { cap: '회로도는 실제 자리와 상관없이 층을 나눠 그린다 — 에너지와 신호는 아래에서 위로',
  draw: function (F) {
    var C = F.C, t = F.t, s = '';
    var bands = [
      ['구동', '1.0 실린더', C.orangeL],
      ['제어', '1.1 방향제어밸브', C.blueL],
      ['신호 처리', '셔틀 · 2압 밸브(논리)', C.purpleL],
      ['신호 입력', '1.2 · 1.4 전진 / 1.3 후진\n(누름버튼 · 리밋 밸브)', C.greenL],
      ['에너지 공급', '0.1 압축기 · 0.2 서비스 유닛', C.grayL]
    ];
    bands.forEach(function (b, i) {
      var y = 22 + i * 56;
      s += F.box(96, y, 364, 46, { fill: b[2], c: C.grayM, w: 1.2, r: 8 });
      s += t(110, y + 23, b[0], { b: 1, size: 15, ans: i === 0 || i === 4 });
      s += t(214, y + 23, b[1], { size: 13, c: C.ink });
    });
    s += F.arrow(52, 286, 52, 30, { c: C.red, w: 3, head: 14 });
    s += t(38, 158, '에너지 · 신호', { a: 'm', b: 1, size: 13, c: C.red });
    s += F.g(t(0, 0, '아래 → 위', { a: 'm', b: 1, size: 13, c: C.red }), { x: 72, y: 158, r: -90 });
    return F.svg(480, 308, s);
  } };

WFIG1['w1-center43'] = { cap: '유압 4/3 방향제어밸브 — 가운데(중립) 칸만 떼어 본 모습. 위는 작업 포트 A · B, 아래는 P · T',
  draw: function (F) {
    var C = F.C, t = F.t, line = F.line, B = C.blue, s = '', S = 70, SW = 2;
    function tee(x, y, dir) {                      /* 포트에서 칸 안쪽(dir) 으로 짧게 + 가로 막대 */
      var y1 = y + 12 * dir;
      return line(x, y, x, y1, { w: SW }) + line(x - 7, y1, x + 7, y1, { w: SW });
    }
    function dot(x, y) { return F.circle(x, y, 3.2, { fill: C.ink, c: C.ink, w: 1 }); }
    function cell(x, y, kind) {
      var a = x + S * 0.3, b = x + S * 0.7, top = y, bot = y + S, mid = y + S / 2, o = '';
      o += F.box(x, y, S, S, { fill: C.paper, c: C.ink, w: SW, r: 0 });
      o += line(a, top - 12, a, top, { w: SW }) + line(b, top - 12, b, top, { w: SW }) +
           line(a, bot, a, bot + 12, { w: SW }) + line(b, bot, b, bot + 12, { w: SW });
      if (kind === 'closed') o += tee(a, top, 1) + tee(b, top, 1) + tee(a, bot, -1) + tee(b, bot, -1);
      if (kind === 'open') o += line(a, top, a, bot, { w: SW, c: B }) + line(b, top, b, bot, { w: SW, c: B }) +
        line(a, mid, b, mid, { w: SW, c: B }) + dot(a, mid) + dot(b, mid);
      if (kind === 'tandem') o += tee(a, top, 1) + tee(b, top, 1) +
        F.poly([[a, bot], [a, mid + 8], [b, mid + 8], [b, bot]], { w: SW, c: B });
      if (kind === 'abt') o += line(a, top, a, mid, { w: SW, c: B }) + line(b, top, b, bot, { w: SW, c: B }) +
        line(a, mid, b, mid, { w: SW, c: B }) + dot(b, mid) + tee(a, bot, -1);
      if (kind === 'pab') o += line(a, top, a, bot, { w: SW, c: B }) + line(b, top, b, mid, { w: SW, c: B }) +
        line(a, mid, b, mid, { w: SW, c: B }) + dot(a, mid) + tee(b, bot, -1);
      return o;
    }
    var list = [['closed', '올 클로즈'], ['open', '올 오픈'], ['tandem', '탠덤(PT)'], ['abt', 'ABT 접속'], ['pab', 'PAB 접속']];
    list.forEach(function (k, i) {
      var x = 22 + i * 92, y = 56;
      s += cell(x, y, k[0]);
      s += t(x + S / 2, y + S + 40, k[1], { a: 'm', b: 1, size: 14, ans: true });
    });
    /* 첫 칸에만 포트 이름 */
    s += t(22 + S * 0.3, 34, 'A', { a: 'm', b: 1, size: 13, c: C.sub }) + t(22 + S * 0.7, 34, 'B', { a: 'm', b: 1, size: 13, c: C.sub });
    s += t(22 + S * 0.3, 152, 'P', { a: 'm', b: 1, size: 13, c: C.sub }) + t(22 + S * 0.7, 152, 'T', { a: 'm', b: 1, size: 13, c: C.sub });
    s += t(240, 212, '파란 선 = 서로 통함 · ㅜ 막대 = 막힘', { a: 'm', size: 13, c: C.sub });
    return F.svg(480, 230, s);
  } };

}());
}());

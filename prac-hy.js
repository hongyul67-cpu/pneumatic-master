/* ══════════════════════════════════════════════════════════════
   공유압 마스터 — 실기 공개문제 [제2과제] 유압시스템 설계 및 구성  (prac-hy.js)
   틀 설명은 prac-data.js 맨 위. 1~18형 : 상자 D(2026-12-03)

   형마다 확인한 것 : 시험지 PDF 의 유압회로 · 변위단계선도 · 요구사항(쪽 그림으로 눈으로 봄)
                     정답 전기회로는 받은 「2022 유압 실기 문제&답」 스캔과 맞춰 봄(그림은 쓰지 않음).
                     스캔은 기본동작만 그렸고, 스텝 릴레이 K1~K4 · 리셋 K5 가 이 도구와 같다.
                     다른 점 하나 — 스캔은 전진 코일을 「바로 다음 스텝 b접점」으로 끈다(4/3 밸브는 가운데에서
                     실린더를 그 자리에 잡아 두니 그래도 된다). 이 도구는 공기압과 같은 규칙(반대 동작 스텝 b접점).

   ■ 공기압 틀에 더한 것 — prac-data.js 는 고치지 않고, 이 파일이 PRAC.ladder · PRAC.changeInfo 를 감싼다
     cyl[].v    : '42'(4/2 way) · '43t'(4/3 P-T 접속형 = 탠덤) · '43c'(4/3 올포트블록형) · '43f'(4/3 A-B-T 접속형)
     cyl[].gate : 'Y4' — 그 실린더 밸브 앞에 2/2 way NC 솔레노이드 밸브(2형 B). 그 실린더 첫 동작 스텝 a접점으로 켜고 리셋까지 둔다
     cyl[].poc  : true — 기본 회로에 이미 파일럿 조작 체크 밸브가 로드 쪽에 있다(3형 A)
     유압 바꾸기 종류(changes[].kind)
       전기회로가 바뀜 : timer · lamp(공기압과 같음) · pswitch{ls,ps,mpa} · enable{sw,h} · gateLamp{h}
       유압회로만 바뀜 : hspeed{cyl,dir,how:'meterIn'|'meterOut'} · pcFlow{cyl,dir} · bidir{cyl} · bleedOff{cyl,dir}
                        counterbalance{cyl,dir,mpa,meterIn} · poCheck{cyl} · pumpCheck · hpress{cyl,dir,mpa}
       (공기압의 speed · pressure 이름을 쓰지 않는다 — practical.html 의 공기압 전용 문제가 붙지 않게)
     changeInfo 가 돌려주는 것 중 공기압에 없는 것 : extra[{q,right,wrong}](테스트 문제 더) · lay(전기 바꾸기에도 배치도) · linkTxt
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var P = window.PRAC;

  /* ── 시험장 안내 (유압 수험자 유의사항 · 시험장 시설 목록의 전기유압실험세트를 줄여 씀) ── */
  P.exam.hy = {
    name: '[제2과제] 유압시스템 설계 및 구성', time: '1시간 30분',
    flow: ['유압기기를 회로도대로 골라 고정판에 배치(수평·수직은 자유, 리밋스위치는 방향 생각)',
           '유압호스로 연결하고 정리 · 회로 최고압력을 <b>4 ± 0.2 MPa</b> 로 설정',
           '전기 배선 — + 는 적색, - 는 청색 또는 흑색',
           '기본동작 → 연속동작 → 시스템 유지보수 순서로 감독위원에게 평가받음',
           '평가 종료 후 부품 정리 · <b>기름 제거</b> · 배관 · 전선 정리'],
    rules: ['평가는 전원을 켠 채 <b>2회</b> 동작시켜 두 번 다 정상이어야 인정',
            '평가 기회는 한 번. 다시 볼 때도 회로는 못 고치고 동작만 다시 해 본다',
            '<b>오작</b> : 기본/연속동작에서 유압회로와 다른 부품을 쓰거나, 기본동작이 변위단계선도와 다를 때',
            '유압 펌프는 <b>꺼 둔 상태가 기본</b> — 회로를 확인할 때만 켠다 · 배관은 공급 압력을 끊고 뺀다',
            '무부하 회로(P-T 접속형 밸브)이면 압력 설정에 주의 · 합선이면 바로 전원을 끈다'],
    kit: ['복동 실린더 2', '4/2 way 편측 솔레노이드 밸브 1 · 양측 솔레노이드 밸브 1',
          '4/3 way 양측 솔레노이드 밸브 3 — 올포트블록형 · P-T 접속형 · A-B-T 접속형 각 1',
          '2/2 way NC 솔레노이드 밸브 1 · 3/2 way NC 솔레노이드 밸브 1',
          '누름단추(자동복귀) 3 · 푸시락 단추(유지형) 2 · 릴레이 4C 형 9개(또는 3쌍 4C 형 3개)',
          '리밋스위치 4 · 압력 스위치(1C, 1~4 MPa) 1',
          '압력 릴리프 밸브 3 · 감압 밸브 1 · 체크 밸브 2 · 파일럿 조작 체크 밸브 1',
          '압력보상형 유량조절밸브 1 · 일방향 유량조절밸브 2 · 양방향 유량조절밸브 1 · 압력 게이지 2'],
    bring: '수험자 지참 : 드라이버(+,-) · 테스터기 · 장갑 · 보안경 · 작업복과 안전화 · 검은 볼펜'
  };

  var VNAME = { '42': '4/2 way', '43t': '4/3 way P-T 접속형', '43c': '4/3 way 올포트블록형', '43f': '4/3 way A-B-T 접속형' };
  function el(t, n, o) { var e = { t: t, n: n }; if (o) for (var k in o) e[k] = o[k]; return e; }
  function cylNames(s) { return String(s).split(/\s*·\s*/); }
  function firstStep(t, name) { for (var i = 0; i < t.seq.length; i++) if (t.seq[i][0] === name) return i; return -1; }

  /* ══ 래더 — 공기압 틀로 만들고 유압 몫만 덧붙인다 ═══════════════ */
  var baseLadder = P.ladder;
  P.ladder = function (t, change) {
    var L = baseLadder(t, change);
    if (t.kind !== 'hy') return L;
    var K = L.K.step, gateRows = [];
    t.cyl.forEach(function (c) {
      if (!c.gate) return;
      var i = firstStep(t, c.n);
      gateRows.push({ id: 'G-' + c.gate, par: null, ser: [el('no', K[i])], load: el('Y', c.gate), gate: c.n,
        why: c.n + ' 가 움직이는 동안(' + t.seq[i] + ' 스텝 ' + K[i] + ' 부터 리셋까지) 2/2 way 밸브 ' + c.gate +
             ' 를 열어 실린더 ' + c.n + ' 쪽으로 기름을 보낸다. 끄는 접점이 없어 리셋 때 떨어진다.' });
    });
    /* 솔레노이드 줄 바로 뒤(램프 줄 앞)에 끼운다 */
    var at = 0;
    while (at < L.out.length && L.out[at].load.t === 'Y') at++;
    Array.prototype.splice.apply(L.out, [at, 0].concat(gateRows));

    if (change && change.kind === 'pswitch') {
      var ps = change.ps || 'PS';
      L.ctrl.forEach(function (r) {
        var all = (r.ser || []).slice();
        (r.par || []).forEach(function (b) { all = all.concat(b); });
        all.forEach(function (e) {
          if (e.t === 'ls' && e.n === change.ls) { e.n = ps; e.chg = true; e.t = 'ls'; }
        });
        if (r.why) r.why = r.why.split(change.ls).join(ps + '(압력스위치)');
      });
    }
    if (change && change.kind === 'enable') {
      var sw = change.sw || 'S1', h = change.h || 'H1', st = L.t.start;
      L.ctrl.forEach(function (r) {
        if (r.id === 'cont') { r.par[0] = [el('sw', sw, { chg: true }), r.par[0][0]];
          r.why = '유지형 스위치 ' + sw + ' 가 눌려 있을 때만 ' + st.cont + ' 로 연속운전 릴레이 ' + L.K.cont + ' 가 붙는다. ' + r.why.replace(/^[^.]*\.\s*/, ''); }
        if (r.id === 'K1') { r.par[1] = [el('sw', sw, { chg: true }), r.par[1][0]];
          r.why = sw + ' 가 눌려 있을 때만 ' + st.basic + '(기본)로 첫 스텝 ' + K[0] + ' 가 켜진다. 연속은 ' + L.K.cont + ' 로. 리셋 릴레이 ' + L.K.reset + ' 의 b접점이 열리면 떨어진다.'; }
      });
      L.out.push({ id: 'lampS', par: null, ser: [el('sw', sw, { chg: true })], load: el('H', h, { chg: true }),
        why: '유지형 스위치 ' + sw + ' 를 누르면(눌린 채 유지) 램프 ' + h + ' 가 켜진다.' });
    }
    if (change && change.kind === 'gateLamp') {
      var g = L.out.filter(function (r) { return r.gate; })[0], hh = change.h || 'H1';
      L.out.push({ id: 'lampG', par: null, ser: [el('no', g.ser[0].n, { chg: true })], load: el('H', hh, { chg: true }),
        why: '2/2 way 밸브 ' + g.load.n + ' 와 같은 조건(' + g.ser[0].n + ' a접점)으로 켠다 — 밸브가 열려 있는 동안 켜지고, 리셋 때 함께 꺼진다.' });
    }
    return L;
  };

  /* ══ 바꾸기 설명 — 유압 몫 ══════════════════════════════════════ */
  var baseInfo = P.changeInfo;
  var MOVE = { '+': '전진', '-': '후진' };
  function sideIn(dir) { return dir === '+' ? '헤드 쪽 관로 — 전진 때 기름이 들어가는 쪽' : '로드 쪽 관로 — 후진 때 기름이 들어가는 쪽'; }
  function sideOut(dir) { return dir === '+' ? '로드 쪽 관로 — 전진 때 기름이 나가는 쪽' : '헤드 쪽 관로 — 후진 때 기름이 나가는 쪽'; }
  var KEEP = ' <b>전기회로는 그대로.</b>';
  P.changeInfo = function (t, ch) {
    if (t.kind !== 'hy') return baseInfo(t, ch);
    var d = MOVE[ch.dir] || '', c = ch.cyl, i;
    switch (ch.kind) {
      case 'pswitch':
        var cy = null; t.cyl.forEach(function (x) { if (x.ls.indexOf(ch.ls) >= 0) cy = x; });
        var front = cy.ls[1] === ch.ls;
        i = t.seq.indexOf(cy.n + (front ? '+' : '-'));
        return { title: ch.ls + ' 대신 압력스위치(' + ch.mpa + ' MPa)로 다음 동작', elec: true, lay: true,
          effect: '실린더 ' + cy.n + ' 의 ' + (front ? '헤드 쪽(전진 라인)' : '로드 쪽(후진 라인)') + ' 관로에 압력스위치를 달고 ' + ch.mpa + ' MPa 로 맞춘다. ' +
            '이 모의 회로에서는 행정 중 압력이 설정값 미만이다. 끝에 닿은 뒤 압력이 ' + ch.mpa + ' MPa까지 올라가면 스위치가 켜진다. ' +
            '전기회로는 <b>' + ch.ls + ' a접점 자리에 압력스위치 a접점</b>을 넣는 것뿐 — 다음 스텝 ' + (i + 2 <= t.seq.length ? 'K' + (i + 2) : '') + ' 를 켜는 조건이 바뀐다.',
          tip: '이 예는 작동 중 압력이 설정값보다 낮다고 가정한다. 실제로는 걸림이나 부하 증가 때문에 중간에도 켜질 수 있다. ' +
               '압력만으로 위치나 고정 상태를 판단하지 않는다. 이 모의 회로에서는 반대 동작 스텝까지 코일을 유지한다.' +
               (ch.srcNote ? '<br>' + ch.srcNote : ''),
          q: { right: ch.ls + ' a접점 자리에 압력스위치 a접점을 넣는다(다른 줄은 그대로)',
               wrong: [ch.ls + ' a접점 자리에 압력스위치 b접점을 넣는다',
                       '압력스위치 a접점을 ' + cy.n + ' 전진 코일과 직렬로 넣는다',
                       '압력스위치 a접점을 K1 줄의 ' + t.start.basic + ' 와 나란히 단다'] },
          extra: [{ q: '압력스위치는 어디에 다나?', fig: 1,
            right: '실린더 ' + cy.n + ' ' + (front ? sideIn('+') : sideIn('-')),
            wrong: ['실린더 ' + cy.n + ' ' + (front ? sideOut('+') : sideOut('-')), '파워 유닛의 탱크 복귀 관로', '메인 릴리프 밸브의 탱크 쪽'],
            ex: '이 모의 회로에서는 ' + cy.n + '에 기름을 공급하는 쪽의 압력 상승을 검출한다. 압력만으로 도달 위치가 확인되지는 않는다.' }] };
      case 'enable':
        return { title: '유지형 스위치 ' + (ch.sw || 'S1') + ' 로 운전 허락 + 램프 ' + (ch.h || 'H1'), elec: true,
          effect: '유지형(푸시락) 스위치 ' + (ch.sw || 'S1') + ' 를 누르면 램프 ' + (ch.h || 'H1') + ' 가 켜지고, 그때만 ' + t.start.basic + '(기본) · ' +
            t.start.cont + '(연속)이 먹는다. 그래서 ' + (ch.sw || 'S1') + ' a접점을 <b>램프 줄</b>에 하나, <b>' + t.start.basic + ' 가지 · ' + t.start.cont + ' 가지</b>에 직렬로 하나씩 넣는다.',
          tip: '유지형 스위치는 한 번 누르면 눌린 채로 있고, 다시 누르면 풀린다(시험장 푸시락 단추 2개).',
          q: { right: (ch.sw || 'S1') + ' a접점으로 램프를 켜고, ' + t.start.basic + ' · ' + t.start.cont + ' 가지에 ' + (ch.sw || 'S1') + ' a접점을 직렬로 넣는다',
               wrong: [(ch.sw || 'S1') + ' b접점으로 램프를 켜고, ' + t.start.basic + ' · ' + t.start.cont + ' 가지에 ' + (ch.sw || 'S1') + ' b접점을 넣는다',
                       (ch.sw || 'S1') + ' a접점을 리셋 릴레이 줄에 직렬로 넣는다',
                       (ch.sw || 'S1') + ' 를 ' + t.start.basic + ' · ' + t.start.cont + ' 와 나란히(병렬로) 단다'] } };
      case 'gateLamp':
        var gc = t.cyl.filter(function (x) { return x.gate; })[0], k = 'K' + (firstStep(t, gc.n) + 1);
        return { title: '2/2 way 밸브 ' + gc.gate + ' 가 작동하는 동안 램프 ' + (ch.h || 'H1') + ' 켜기', elec: true,
          effect: '램프 줄을 하나 더 만들어 ' + gc.gate + ' 와 <b>같은 접점(' + k + ' a)</b>으로 켠다. ' + gc.gate + ' 가 꺼질 때(리셋) 램프도 같이 꺼진다.',
          q: { right: gc.gate + ' 와 같은 ' + k + ' a접점으로 램프 줄을 더한다',
               wrong: ['램프를 ' + gc.gate + ' 코일과 직렬로 넣는다', '램프를 연속운전 릴레이 a접점으로 켠다', '램프를 첫 스텝 릴레이 K1 a접점으로 켠다'] } };
      case 'hspeed':
        var inn = ch.how === 'meterIn';
        return { title: '실린더 ' + c + ' ' + d + ' 속도 — 일방향 유량조절밸브(' + (inn ? '미터인' : '미터아웃') + ')', elec: false, link: 9,
          linkTxt: '유압 — 미터 인 · 미터 아웃 · 블리드 오프',
          effect: '일방향 유량조절밸브를 실린더 ' + c + ' 의 <b>' + (inn ? sideIn(ch.dir) : sideOut(ch.dir)) + '</b>에 단다. ' +
            '조이는 방향이 ' + (inn ? '들어가는' : '나가는') + ' 기름이고, 체크 밸브는 반대 동작 때 기름이 자유롭게 지나가게 둔다. ' +
            '기름은 눌러도 거의 줄지 않아 공기압과 달리 미터인으로도 속도가 고르다.' + KEEP,
          extra: [{ q: '실린더 ' + c + ' ' + d + ' 속도 — ' + (inn ? '미터인' : '미터아웃') + ' 일방향 유량조절밸브는 어디에 다나?', fig: 1,
            right: inn ? sideIn(ch.dir) : sideOut(ch.dir),
            wrong: [inn ? sideOut(ch.dir) : sideIn(ch.dir), '펌프 토출구 바로 뒤 공통 관로(모든 실린더 공통)', '메인 릴리프 밸브와 탱크 사이'] }] };
      case 'pcFlow':
        return { title: '실린더 ' + c + ' ' + d + ' 라인에 압력보상형 유량조절밸브', elec: false, link: 9, linkTxt: '유압 — 미터 인 · 미터 아웃 · 블리드 오프',
          effect: '압력보상형 유량조절밸브를 실린더 ' + c + ' 의 <b>' + sideIn(ch.dir) + '</b>에 단다(미터인 자리). ' +
            '보통 유량조절밸브는 앞뒤 압력 차이가 바뀌면 흐르는 양도 바뀌는데, 압력보상형은 그 차이를 스스로 일정하게 맞춰 <b>부하가 바뀌어도 속도가 같다</b>.' + KEEP,
          extra: [{ q: '압력보상형 유량조절밸브를 쓰는 까닭은?',
            right: '부하(압력)가 바뀌어도 흐르는 양을 일정하게 지키려고',
            wrong: ['기름이 거꾸로 흐르지 못하게 막으려고', '회로 최고 압력을 정하려고', '밸브가 가운데일 때 실린더를 그 자리에 고정하려고'] }] };
      case 'bidir':
        return { title: '실린더 ' + c + ' 공급 라인에 양방향 유량조절밸브', elec: false,
          effect: '양방향(체크 밸브 없는) 유량조절밸브를 실린더 ' + c + ' 방향제어밸브의 <b>P 포트로 가는 공급 관로</b>에 단다. ' +
            '전진 때도 후진 때도 ' + c + ' 로 가는 기름이 모두 여기를 지나므로 <b>전진 · 후진 속도가 함께</b> 조절된다. 다른 실린더는 영향을 받지 않는다.' + KEEP,
          extra: [{ q: '공급 라인의 양방향 유량조절밸브 하나로 실린더 ' + c + ' 의 전진 · 후진이 <b>모두</b> 느려지는 까닭은?',
            right: c + ' 밸브로 가는 기름은 방향과 상관없이 늘 이 밸브를 먼저 지나기 때문에',
            wrong: ['체크 밸브가 붙어 있어 한 방향만 조이기 때문에', '탱크로 돌아가는 기름만 조이기 때문에', '메인 릴리프 밸브 설정 압력을 낮추기 때문에'] }] };
      case 'bleedOff':
        return { title: '실린더 ' + c + ' ' + d + ' 속도 — 블리드오프 회로', elec: false, link: 11, linkTxt: '유압 — 동력 손실과 발열을 줄여라(블리드 오프)',
          effect: '실린더 ' + c + ' 의 ' + sideIn(ch.dir).split(' — ')[0] + '에서 <b>가지를 내어</b> 유량조절밸브를 거쳐 탱크로 보낸다(실린더와 나란히). ' +
            '조절밸브로 빠지는 만큼 실린더로 가는 기름이 줄어 느려진다. 남는 기름이 릴리프 밸브를 거치지 않아 열이 덜 나지만, 부하가 바뀌면 속도도 흔들린다.' + KEEP,
          extra: [{ q: '블리드오프 회로에서 유량조절밸브를 다는 자리는?', fig: 1,
            right: '실린더로 가는 관로에서 갈라져 탱크로 가는 가지(실린더와 나란히)',
            wrong: ['실린더로 들어가는 관로에 직렬로(미터인 자리)', '실린더에서 나오는 관로에 직렬로(미터아웃 자리)', '파워 유닛 릴리프 밸브의 탱크 쪽'] }] };
      case 'counterbalance':
        return { title: '실린더 ' + c + ' ' + d + ' 때 자중낙하방지(카운터밸런스 ' + ch.mpa + ' MPa)', elec: false,
          effect: '실린더 ' + c + ' 를 세워 두면 ' + d + ' 때 무게(자중)로 로드가 떨어지듯 빨리 나간다. 그래서 ' +
            '<b>' + sideOut(ch.dir) + '</b>에 릴리프 밸브(' + ch.mpa + ' MPa)를 달아 배압을 만들고, 압력게이지로 맞춘다. ' +
            '반대 동작 때는 기름이 그 릴리프 밸브를 돌아가도록 <b>체크 밸브를 나란히</b> 단다.' +
            (ch.meterIn ? ' 문제의 단서대로 ' + d + ' 쪽은 <b>미터인</b>(' + sideIn(ch.dir).split(' — ')[0] + ')으로 속도를 잡는다.' : '') + KEEP,
          extra: [{ q: '카운터밸런스 회로에서 릴리프 밸브(' + ch.mpa + ' MPa)를 다는 곳과 하는 일은?', fig: 1,
            right: sideOut(ch.dir).split(' — ')[0] + '에 달아 배압을 만들어 자중으로 떨어지지 않게 한다',
            wrong: [sideIn(ch.dir).split(' — ')[0] + '에 달아 ' + d + ' 속도를 빠르게 한다',
                    '펌프 토출구에 달아 회로 최고 압력을 ' + ch.mpa + ' MPa 로 정한다',
                    '탱크 복귀 관로에 달아 기름 온도를 낮춘다'] }] };
      case 'poCheck':
        return { title: '실린더 ' + c + ' 로드 쪽에 파일럿 조작 체크 밸브 — 로킹 회로', elec: false,
          effect: '파일럿 조작 체크 밸브를 실린더 ' + c + ' 의 <b>로드 쪽 관로</b>에, 파일럿 관로는 <b>헤드 쪽 관로</b>에 잇는다. ' +
            '후진 때는 로드 쪽으로 들어가는 기름이 체크 밸브를 그냥 지나고, 전진 때는 헤드 쪽 압력이 파일럿으로 체크 밸브를 열어 로드 쪽 기름이 빠진다. ' +
            '밸브가 멈춰 압력이 없으면 체크 밸브가 닫혀 <b>로드가 그 자리에 잠긴다</b>(외력에 밀리지 않음).' + KEEP,
          tip: '밸브가 가운데일 때 파일럿 쪽에 압력이 남아 있으면 덜 닫힌다 — 그래서 가운데에서 A · B 가 탱크로 통하는 A-B-T 접속형 밸브와 잘 맞는다.',
          extra: [{ q: '로드 쪽에 단 파일럿 조작 체크 밸브가 <b>로드 쪽 기름을 내보내는</b>(열리는) 때는?',
            right: '헤드 쪽에 압력이 걸려 전진할 때 — 그 압력이 파일럿으로 체크 밸브를 연다',
            wrong: ['언제나 — 파일럿 체크 밸브는 양쪽으로 다 흐른다', '밸브가 가운데(코일 모두 OFF)일 때만', '후진할 때 — 로드 쪽 압력이 체크 밸브를 연다'] }] };
      case 'pumpCheck':
        return { title: '파워 유닛 토출구에 체크 밸브(역류 방지)', elec: false,
          effect: '파워 유닛 <b>펌프 토출구(P) 바로 뒤</b>에 체크 밸브를 단다 — 기름은 펌프 → 회로로만 가고, 펌프가 멈췄을 때 회로의 기름이 펌프 쪽으로 거꾸로 흐르지 못한다.' + KEEP,
          extra: [{ q: '토출구에 단 체크 밸브의 방향은?',
            right: '펌프 → 회로 쪽으로만 흐르게(회로 기름이 펌프로 거꾸로 못 가게)',
            wrong: ['회로 → 펌프 쪽으로만 흐르게', '탱크 → 회로 쪽으로만 흐르게', '양쪽으로 다 흐르게 하고 압력만 낮춘다'] }] };
      case 'hpress':
        return { title: '실린더 ' + c + ' ' + d + ' 라인에 감압밸브(' + ch.mpa + ' MPa)', elec: false,
          effect: '감압밸브와 압력게이지를 실린더 ' + c + ' 의 <b>' + sideIn(ch.dir).split(' — ')[0] + '</b>(' + d + ' 라인)에 달고 ' + ch.mpa + ' MPa 로 맞춘다. ' +
            '그 실린더만 약하게 밀고, 다른 실린더는 회로 압력(4 MPa) 그대로다. 반대 동작 때 그 관로로 기름이 거꾸로 빠져야 하므로 체크 밸브가 붙은 감압밸브를 쓰거나 체크 밸브를 나란히 둔다.' + KEEP,
          extra: [{ q: '감압밸브와 릴리프 밸브의 차이로 맞는 것은?',
            right: '감압밸브는 그 뒤(2차) 압력을 설정값으로 낮추고, 릴리프 밸브는 회로 최고 압력을 정한다',
            wrong: ['감압밸브는 회로 최고 압력을 정하고, 릴리프 밸브는 한 가지 압력만 낮춘다', '둘 다 기름이 거꾸로 흐르지 못하게 막는다', '감압밸브는 흐르는 양을 조절해 속도를 바꾼다'] },
                  { q: '실린더 ' + c + ' 만 ' + ch.mpa + ' MPa 로 밀게 하려면 감압밸브를 어디에 다나?', fig: 1,
            right: '실린더 ' + c + ' ' + sideIn(ch.dir),
            wrong: ['실린더 ' + c + ' ' + sideOut(ch.dir), '펌프 토출구 바로 뒤 공통 관로', '탱크 복귀 관로'] }] };
      default:
        return baseInfo(t, ch);
    }
  };

  /* ══ 그림 : 유압 회로(간이 배치도) — practical.html layoutSVG 가 유압 형이면 이것을 부른다 ═══ */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var INK = '#1c2430', NEW = '#0f9d58', OIL = '#2f80ed', SUP = '#e5484d', DIM = '#6b7684';
  P.hyLayout = function (t, ch) {
    var bw = 236, n = t.cyl.length, W = 40 + bw * n, H = 380;
    var mk = {};                                    /* mk[cyl] = {head, rod, sup} 상자 글자 */
    function put(cn, side, txt) { mk[cn] = mk[cn] || {}; mk[cn][side] = txt; }
    var pump = null, psLs = null;
    if (ch) {
      var hs = function (dir) { return dir === '+' ? 'head' : 'rod'; }, os = function (dir) { return dir === '+' ? 'rod' : 'head'; };
      cylNames(ch.cyl || '').forEach(function (cn) {
        if (!cn) return;
        if (ch.kind === 'hspeed') put(cn, ch.how === 'meterIn' ? hs(ch.dir) : os(ch.dir), ch.how === 'meterIn' ? '미터인' : '미터아웃');
        if (ch.kind === 'pcFlow') put(cn, hs(ch.dir), '압력보상');
        if (ch.kind === 'bidir') put(cn, 'sup', '양방향 유량');
        if (ch.kind === 'bleedOff') put(cn, hs(ch.dir), '블리드오프→T');
        if (ch.kind === 'counterbalance') { put(cn, os(ch.dir), '카운터밸런스'); if (ch.meterIn) put(cn, hs(ch.dir), '미터인'); }
        if (ch.kind === 'poCheck') put(cn, 'rod', '파일럿 체크');
        if (ch.kind === 'hpress') put(cn, hs(ch.dir), '감압 ' + ch.mpa + 'MPa');
      });
      if (ch.kind === 'pumpCheck') pump = '체크 밸브';
      if (ch.kind === 'pswitch') psLs = ch.ls;
    }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" style="max-width:100%;min-width:' + Math.min(W, 500) + 'px" font-family="맑은 고딕,sans-serif" font-size="12">';
    var supY = 290, dropX = [];
    t.cyl.forEach(function (c, i) {
      var x = 30 + bw * i, cy = 30, hx = x + 30, rx = x + 106;
      /* 실린더 */
      s += '<text x="' + (x + 2) + '" y="' + (cy - 10) + '" font-size="16" font-weight="900">' + c.n + '</text>';
      s += '<rect x="' + (x + 20) + '" y="' + cy + '" width="96" height="30" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
      s += '<rect x="' + (x + 34) + '" y="' + (cy + 2) + '" width="6" height="26" fill="' + INK + '"/>';
      s += '<line x1="' + (x + 40) + '" y1="' + (cy + 15) + '" x2="' + (x + 150) + '" y2="' + (cy + 15) + '" stroke="' + INK + '" stroke-width="5"/>';
      [[0, x + 150], [1, x + 186]].forEach(function (p) {
        var ls = c.ls[p[0]], gone = psLs === ls;
        s += '<line x1="' + p[1] + '" y1="' + (cy - 6) + '" x2="' + p[1] + '" y2="' + (cy + 6) + '" stroke="' + (gone ? '#c4cad3' : INK) + '" stroke-width="2.4"/>';
        s += '<text x="' + p[1] + '" y="' + (cy - 10) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + (gone ? '#c4cad3' : INK) + '"' +
             (gone ? ' text-decoration="line-through"' : '') + '>' + ls + '</text>';
      });
      s += '<text x="' + (x + 168) + '" y="' + (cy + 31) + '" text-anchor="middle" font-size="10" fill="' + DIM + '">후진끝 · 전진끝</text>';
      /* 관로 — 헤드(왼쪽) · 로드(오른쪽) */
      var vy = 150, nb = c.v === '42' ? 2 : 3, bwid = 38, vw = nb * bwid, vx = x + 68 - vw / 2;
      /* 쉬는 자리 칸 — 4/3 은 가운데, 4/2 편측은 스프링 쪽(오른쪽), 4/2 양측은 왼쪽. 포트는 그 칸에 붙인다 */
      var r0 = nb === 3 ? vx + bwid : (c.sol === 1 ? vx + vw - bwid : vx), pA = r0 + 11, pB = r0 + 27, jy = vy - 14;
      s += '<path d="M' + hx + ' ' + (cy + 30) + 'V' + jy + 'H' + pA + 'V' + vy + 'M' + rx + ' ' + (cy + 30) + 'V' + (jy - 8) + 'H' + pB + 'V' + vy + '" stroke="' + OIL + '" stroke-width="2.6" fill="none"/>';
      s += '<text x="' + (hx - 4) + '" y="' + (cy + 46) + '" text-anchor="end" font-size="10" fill="' + DIM + '">헤드</text>';
      s += '<text x="' + (rx + 4) + '" y="' + (cy + 46) + '" font-size="10" fill="' + DIM + '">로드</text>';
      function box(cx, y, txt, col, dash) {
        var w = Math.max(56, txt.length * 11 + 10);
        return '<rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="22" rx="5" fill="' + (col === NEW ? '#effaf3' : '#f4f6f9') + '" stroke="' + col + '" stroke-width="2"' +
               (dash ? ' stroke-dasharray="4 3"' : '') + '/><text x="' + cx + '" y="' + (y + 15) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + col + '">' + esc(txt) + '</text>';
      }
      if (c.poc) s += box(rx, cy + 74, '파일럿 체크', DIM, true);
      var m = mk[c.n] || {};
      if (m.head) s += box(hx, cy + 56, m.head, NEW);
      if (m.rod) s += box(rx, cy + (c.poc ? 48 : 74), m.rod, NEW);
      if (psLs && c.ls.indexOf(psLs) >= 0) {
        var px = c.ls[1] === psLs ? hx : rx;
        s += box(px, cy + (px === hx ? 56 : 74), '압력스위치', NEW);
      }
      /* 방향제어밸브 */
      s += '<rect x="' + vx + '" y="' + vy + '" width="' + vw + '" height="30" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
      for (var b = 1; b < nb; b++) s += '<line x1="' + (vx + bwid * b) + '" y1="' + vy + '" x2="' + (vx + bwid * b) + '" y2="' + (vy + 30) + '" stroke="' + INK + '" stroke-width="2"/>';
      /* 왼쪽 칸 = 평행(전진), 오른쪽 칸 = 교차(후진) */
      var L0 = vx, R0 = vx + vw - bwid;
      s += '<path d="M' + (L0 + 11) + ' ' + (vy + 26) + 'V' + (vy + 5) + 'M' + (L0 + 27) + ' ' + (vy + 5) + 'V' + (vy + 26) + '" stroke="' + INK + '" stroke-width="1.6"/>';
      s += '<path d="M' + (L0 + 11) + ' ' + (vy + 5) + 'l-3 5h6zM' + (L0 + 27) + ' ' + (vy + 26) + 'l-3 -5h6z" fill="' + INK + '"/>';
      s += '<path d="M' + (R0 + 9) + ' ' + (vy + 26) + 'L' + (R0 + 29) + ' ' + (vy + 5) + 'M' + (R0 + 9) + ' ' + (vy + 5) + 'L' + (R0 + 29) + ' ' + (vy + 26) + '" stroke="' + INK + '" stroke-width="1.6"/>';
      if (nb === 3) {
        var C0 = vx + bwid, a = C0 + 11, bb = C0 + 27, top = vy + 5, bot = vy + 25;
        var stub = function (xx, yy, up) { return '<path d="M' + xx + ' ' + (up ? vy : vy + 30) + 'V' + yy + 'M' + (xx - 4) + ' ' + yy + 'h8" stroke="' + INK + '" stroke-width="1.6"/>'; };
        if (c.v === '43t') { s += stub(a, top, 1) + stub(bb, top, 1); s += '<path d="M' + a + ' ' + (vy + 30) + 'V' + (vy + 20) + 'H' + bb + 'V' + (vy + 30) + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>'; }
        if (c.v === '43c') { s += stub(a, top, 1) + stub(bb, top, 1) + stub(a, bot, 0) + stub(bb, bot, 0); }
        if (c.v === '43f') { s += stub(a, bot, 0); s += '<path d="M' + a + ' ' + vy + 'V' + (vy + 10) + 'H' + bb + 'M' + bb + ' ' + vy + 'V' + (vy + 30) + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/><circle cx="' + bb + '" cy="' + (vy + 10) + '" r="2.4" fill="' + INK + '"/>'; }
      }
      /* 코일 · 스프링 */
      var coil = function (xx, lab, right) {
        return '<rect x="' + xx + '" y="' + (vy + 6) + '" width="20" height="18" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>' +
               '<line x1="' + (xx + 2) + '" y1="' + (vy + 22) + '" x2="' + (xx + 18) + '" y2="' + (vy + 8) + '" stroke="' + INK + '" stroke-width="1.4"/>' +
               '<text x="' + (xx + 10) + '" y="' + (vy + 44) + '" text-anchor="middle" font-weight="800">' + esc(lab) + '</text>';
      };
      var spring = function (xx, dirSign) { return '<path d="M' + xx + ' ' + (vy + 15) + 'l' + (4 * dirSign) + ' -7 ' + (4 * dirSign) + ' 14 ' + (4 * dirSign) + ' -14 ' + (4 * dirSign) + ' 14 ' + (4 * dirSign) + ' -7" stroke="' + DIM + '" stroke-width="1.6" fill="none"/>'; };
      s += coil(vx - 22, c.y[0]);
      if (c.sol === 2) s += coil(vx + vw + 2, c.y[1]); else s += spring(vx + vw, 1) + '<text x="' + (vx + vw + 12) + '" y="' + (vy - 4) + '" text-anchor="middle" font-size="10" fill="' + DIM + '">스프링</text>';
      /* T(탱크) · P(공급) — 쉬는 칸 아래 */
      var pX = pA, tX = pB;
      s += '<path d="M' + tX + ' ' + (vy + 30) + 'V' + (vy + 40) + 'M' + (tX - 6) + ' ' + (vy + 36) + 'V' + (vy + 42) + 'H' + (tX + 6) + 'V' + (vy + 36) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
      var gy = vy + 78;
      if (c.gate) {
        s += '<path d="M' + pX + ' ' + (vy + 30) + 'V' + gy + '" stroke="' + SUP + '" stroke-width="2.4"/>';
        s += '<rect x="' + (pX - 18) + '" y="' + gy + '" width="36" height="22" fill="#fff" stroke="' + INK + '" stroke-width="2"/>';
        s += '<path d="M' + pX + ' ' + (gy + 22) + 'V' + (gy + 14) + 'M' + (pX - 4) + ' ' + (gy + 14) + 'h8" stroke="' + INK + '" stroke-width="1.5"/>';
        s += '<rect x="' + (pX - 38) + '" y="' + (gy + 2) + '" width="20" height="18" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/><line x1="' + (pX - 36) + '" y1="' + (gy + 18) + '" x2="' + (pX - 20) + '" y2="' + (gy + 4) + '" stroke="' + INK + '" stroke-width="1.4"/>';
        s += '<text x="' + (pX - 44) + '" y="' + (gy + 16) + '" text-anchor="end" font-weight="800">' + esc(c.gate) + '</text>';
        s += '<path d="M' + (pX + 18) + ' ' + (gy + 11) + 'l4 -6 4 12 4 -12 4 6" stroke="' + DIM + '" stroke-width="1.5" fill="none"/>';
        s += '<text x="' + (pX + 40) + '" y="' + (gy + 15) + '" font-size="10" fill="' + DIM + '">2/2 NC</text>';
        s += '<path d="M' + pX + ' ' + (gy + 22) + 'V' + supY + '" stroke="' + SUP + '" stroke-width="2.4"/>';
      } else {
        s += '<path d="M' + pX + ' ' + (vy + 30) + 'V' + supY + '" stroke="' + SUP + '" stroke-width="2.4"/>';
      }
      if (m.sup) s += box(pX, gy + 10, m.sup, NEW);
      /* 밸브 이름은 선을 다 그린 뒤 흰 테두리로 위에 */
      s += '<text x="' + (x + 68) + '" y="' + (vy + 64) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + INK + '" paint-order="stroke" stroke="#fff" stroke-width="5">' +
           VNAME[c.v] + ' ' + (c.sol === 2 ? '양측' : '편측') + '</text>';
      dropX.push(pX);
    });
    /* 공급 관로 · 파워 유닛(펌프 · 릴리프 4 MPa · 압력계) */
    var ux = W / 2 - 40;
    s += '<path d="M' + Math.min(dropX[0], ux) + ' ' + supY + 'H' + Math.max(dropX[dropX.length - 1], ux) + '" stroke="' + SUP + '" stroke-width="2.4"/>';
    s += '<path d="M' + ux + ' ' + supY + 'V' + (supY + 46) + '" stroke="' + SUP + '" stroke-width="2.4"/>';
    if (pump) s += '<rect x="' + (ux - 34) + '" y="' + (supY + 10) + '" width="68" height="22" rx="5" fill="#effaf3" stroke="' + NEW + '" stroke-width="2"/>' +
                   '<text x="' + ux + '" y="' + (supY + 25) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + NEW + '">' + pump + '</text>';
    s += '<circle cx="' + ux + '" cy="' + (supY + 58) + '" r="12" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M' + (ux - 5) + ' ' + (supY + 53) + 'l5 -6 5 6z" fill="' + INK + '"/>';
    s += '<circle cx="' + (ux + 34) + '" cy="' + (supY + 58) + '" r="10" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/><text x="' + (ux + 34) + '" y="' + (supY + 62) + '" text-anchor="middle" font-size="11" font-weight="800">M</text>';
    s += '<line x1="' + (ux + 12) + '" y1="' + (supY + 58) + '" x2="' + (ux + 24) + '" y2="' + (supY + 58) + '" stroke="' + INK + '" stroke-width="2"/>';
    s += '<text x="' + ux + '" y="' + (supY + 84) + '" text-anchor="middle" font-size="10.5" fill="' + DIM + '">유압 파워 유닛</text>';
    var rv = ux - 110;
    s += '<path d="M' + rv + ' ' + supY + 'H' + ux + '" stroke="' + SUP + '" stroke-width="2.4"/>';
    s += '<rect x="' + (rv - 12) + '" y="' + (supY + 12) + '" width="24" height="28" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/><path d="M' + rv + ' ' + supY + 'V' + (supY + 12) + 'M' + rv + ' ' + (supY + 40) + 'V' + (supY + 50) + 'M' + (rv - 6) + ' ' + (supY + 46) + 'V' + (supY + 52) + 'H' + (rv + 6) + 'V' + (supY + 46) + '" stroke="' + INK + '" stroke-width="1.6" fill="none"/>';
    s += '<path d="M' + (rv + 12) + ' ' + (supY + 26) + 'l3 -5 3 10 3 -10 3 5" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
    s += '<text x="' + (rv - 16) + '" y="' + (supY + 30) + '" text-anchor="end" font-size="10.5" font-weight="700">릴리프 4 MPa</text>';
    s += '<circle cx="' + (rv - 40) + '" cy="' + (supY - 16) + '" r="9" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><path d="M' + (rv - 40) + ' ' + (supY - 7) + 'V' + supY + 'H' + rv + 'M' + (rv - 45) + ' ' + (supY - 11) + 'l10 -10" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
    s += '<text x="' + (ux + 14) + '" y="' + (supY - 8) + '" font-size="11" fill="' + SUP + '" font-weight="700">공급(P)</text>';
    return s + '</svg>';
  };

  /* ══ 형 더하기 — 밸브 · 바꾸기에서 저절로 나오는 문제 몇 개를 붙인다 ══ */
  var CENTER = {
    '43t': 'P와 T가 통하고 A와 B는 각각 막힌다',
    '43c': 'P, T, A, B가 모두 막힌다',
    '43f': 'P가 막히고 A와 B가 T에 연결된다',
    spring: 'P와 A가 통하고 B와 T가 통한다'
  };
  function addHy(t) {
    t.kind = 'hy';
    var q = t.quiz = t.quiz || [], notes = [];
    t.cyl.forEach(function (c) {
      if (c.v !== '42') notes.push(c.n + ' 밸브는 <b>' + VNAME[c.v] + '</b> — 코일을 둘 다 끄면 가운데 칸으로 돌아온다: ' + CENTER[c.v] + '. ' +
        '이 예에서는 전진 코일을 후진 스텝까지 유지한다. 밸브의 중립 기호만으로 실제 하중의 고정 여부를 보장할 수 없다.');
      if (c.gate) notes.push(c.n + ' 밸브 앞에 <b>2/2 way NC 밸브 ' + c.gate + '</b>가 있다 — 꺼져 있으면 기름이 안 가므로 ' + c.n + ' 가 움직이는 동안(첫 스텝부터 리셋까지) 켠다.');
      if (c.poc) notes.push(c.n + ' 로드 쪽에는 처음부터 <b>파일럿 조작 체크 밸브</b>가 있다(로킹). 전기회로에는 영향 없다.');
    });
    t.note = notes.concat(t.note ? [t.note] : []).join('<br>');
    P.add(t);                         /* 먼저 더해야 start 기본값(PBS1 · PBS2 · 3사이클)이 채워진다 */
    /* 4/3 밸브 가운데 — 형마다 처음 나오는 4/3 하나 */
    var c43 = t.cyl.filter(function (c) { return c.v !== '42'; })[0];
    if (c43) {
      var opt = [CENTER[c43.v]].concat(['43t', '43c', '43f'].filter(function (k) { return k !== c43.v; }).map(function (k) { return CENTER[k]; }).slice(0, 2), [CENTER.spring]);
      q.push({ q: '실린더 ' + c43.n + ' 의 <b>' + VNAME[c43.v] + '</b> 밸브가 코일이 모두 꺼져 가운데 칸에 오면?', ch: opt, a: 0,
        ex: VNAME[c43.v] + '의 중립 기호에서 ' + CENTER[c43.v] + '. ' + ({'43t':'펌프의 기름이 탱크로 흐를 통로가 있다.', '43c':'이 밸브 안에서는 펌프에서 탱크로 가는 통로도 닫힌다.', '43f':'실린더 쪽 두 포트가 탱크와 통해 외력에 의해 움직일 수 있다.'})[c43.v] });
    }
    /* 전기회로를 바꾸는 유지보수 고르기 — 답이 하나일 때만 */
    var infos = t.changes.map(function (ch) { return { ch: ch, i: P.changeInfo(t, ch) }; });
    var el1 = infos.filter(function (x) { return x.i.elec; }), el0 = infos.filter(function (x) { return !x.i.elec; });
    var lab = function (x) { return x.ch.k + ') ' + x.i.title; };
    if (infos.length === 4 && (el1.length === 1 || el0.length === 1)) {
      var one = el1.length === 1 ? el1[0] : el0[0], rest = (el1.length === 1 ? el0 : el1);
      q.push({ q: '이 형의 시스템 유지보수 가~라 가운데 <b>' + (el1.length === 1 ? '전기회로를 바꿔야 하는' : '전기회로는 그대로 두는') + '</b> 것은?',
        ch: [lab(one)].concat(rest.map(lab)), a: 0,
        ex: el1.map(function(x){return x.ch.k+') '+x.i.title;}).join(' · ')+'에는 전기 접점이나 출력 변경이 필요하다. 나머지는 유압 부품이나 유로만 바꾼다.' });
    }
  }

  /* 실린더 짜기 — v: 밸브, y: 코일 */
  function cy(n, v, y, extra) {
    var o = { n: n, v: v, sol: y.length, y: y, ls: n === 'A' ? ['LS1', 'LS2'] : ['LS3', 'LS4'] };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  function tm(k, after) { return { k: k, kind: 'timer', after: after, sec: 3, t: 'T1' }; }


  var Q_SPRING = function (n, cyl, y, kOn, kOff) {
    return { q: n + '형 실린더 ' + cyl + ' 는 <b>편측</b> 밸브 — ' + cyl + '- 스텝(' + kOff + ')에서 코일 ' + y + ' 는 어떻게 하나?',
      ch: [kOff + ' b접점으로 ' + y + ' 를 끊는다 — 스프링이 밸브를 되돌려 ' + cyl + ' 가 후진', kOff + ' a접점으로 ' + y + ' 를 한 번 더 켠다',
           y + ' 는 그대로 두고 리셋 때 끈다', kOff + ' a접점으로 ' + cyl + ' 후진 코일을 따로 켠다'],
      a: 0, ex: y + ' = ' + kOn + ' a · ' + kOff + ' b. 편측 밸브에는 후진 코일이 없다 — 코일을 끄면 밸브가 스프링으로 복귀해 후진 유로가 열린다. 리셋까지 두면 ' + cyl + ' 가 늦게 돌아와 선도와 달라진다.' };
  };

  /* ── 1형 : A+ B+ B- A- · A 4/3 P-T · B 4/2 양측 ── */
  addHy({ id: 'hy1', no: 1, cyl: [cy('A', '43t', ['Y1', 'Y2']), cy('B', '42', ['Y3', 'Y4'])],
    seq: ['A+', 'B+', 'B-', 'A-'],
    changes: [tm('가', 'A+'), { k: '나', kind: 'bleedOff', cyl: 'A', dir: '+' },
      { k: '다', kind: 'pcFlow', cyl: 'B', dir: '+' }, { k: '라', kind: 'pumpCheck' }] });

  /* ── 2형 : A+ A- B+ B- · A 4/2 양측 · B 4/2 편측 + 2/2 NC(Y4) ──
     정답 스캔과 같음 : Y4 = K3 a(끄는 접점 없음) · Y3 = K3 · K4b · 리셋 K5 = LS3 · K4. */
  addHy({ id: 'hy2', no: 2, cyl: [cy('A', '42', ['Y1', 'Y2']), cy('B', '42', ['Y3'], { gate: 'Y4' })],
    seq: ['A+', 'A-', 'B+', 'B-'],
    changes: [tm('가', 'A-'), { k: '나', kind: 'gateLamp', h: 'H1' },
      { k: '다', kind: 'bidir', cyl: 'A' }, { k: '라', kind: 'counterbalance', cyl: 'A', dir: '+', mpa: 2, meterIn: true }],
    quiz: [{ q: '2형에서 2/2 way NC 밸브 <b>Y4</b> 를 <b>B+ 스텝(K3)부터 리셋까지</b> 켜 두는 까닭은?',
      ch: ['Y4 가 꺼지면 B 쪽으로 가는 기름 길이 막혀 B- 도 할 수 없으므로', 'Y4 가 켜져 있어야 A 가 후진 끝에 머물므로',
           'Y4 가 꺼지면 펌프가 무부하가 되어 압력이 안 오르므로', 'Y4 가 켜져 있어야 리셋 릴레이가 붙으므로'],
      a: 0, ex: 'Y4 는 B 밸브 P 포트 앞 공급 관로에 있다. B 가 전진할 때도 후진할 때도 기름이 이 길로 들어가야 하니 B 동작 내내 열어 둔다.' }] });

  /* ── 3형 : A+ B+ A- B- · A 4/2 편측(로드 쪽 파일럿 체크) · B 4/2 양측 ── */
  addHy({ id: 'hy3', no: 3, quiz: [{ q: '3형 유지보수 다)에서 LS2 대신 3 MPa 압력 스위치를 쓴다. A 전진 중에는 압력이 3 MPa 미만인 모의 회로다. K1 동작 후 K2가 켜지는 때는?', ch: ['A 헤드 쪽 압력이 올라 3 MPa에 도달할 때', 'A 전진을 시작해 헤드 쪽에 1 MPa이 걸릴 때', 'A가 후진 끝에 닿을 때', '관로 압력과 관계없이 펌프를 켜는 순간'], a: 0, ex: 'A 헤드 쪽 압력이 3 MPa에 이르면 압력 스위치의 a접점이 닫힌다. 실제로는 도중에 걸려도 압력이 올라갈 수 있어 이 신호가 위치를 보증하지 않는다.' }],
    cyl: [cy('A', '42', ['Y1'], { poc: true }), cy('B', '42', ['Y2', 'Y3'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [{ k: '가', kind: 'hspeed', cyl: 'A · B', dir: '+', how: 'meterIn' }, { k: '나', kind: 'hpress', cyl: 'B', dir: '+', mpa: 2 },
      { k: '다', kind: 'pswitch', ls: 'LS2', ps: 'PS', mpa: 3 }, { k: '라', kind: 'lamp', h: 'H1' }] });

  /* ── 4형 : A+ A- B+ B- · A 4/2 편측 · B 4/2 양측 ── */
  addHy({ id: 'hy4', no: 4, quiz: [Q_SPRING(4, 'A', 'Y1', 'K1', 'K2')],
    cyl: [cy('A', '42', ['Y1']), cy('B', '42', ['Y2', 'Y3'])],
    seq: ['A+', 'A-', 'B+', 'B-'],
    changes: [tm('가', 'A+'), { k: '나', kind: 'hspeed', cyl: 'A · B', dir: '-', how: 'meterIn' },
      { k: '다', kind: 'poCheck', cyl: 'A' }, { k: '라', kind: 'enable', sw: 'S1', h: 'H1' }] });

  /* ── 5형 : 4형과 같은 회로 · 같은 선도 ── */
  addHy({ id: 'hy5', no: 5, quiz: [Q_SPRING(5, 'A', 'Y1', 'K1', 'K2')],
    cyl: [cy('A', '42', ['Y1']), cy('B', '42', ['Y2', 'Y3'])],
    seq: ['A+', 'A-', 'B+', 'B-'],
    changes: [tm('가', 'A-'), { k: '나', kind: 'pcFlow', cyl: 'A', dir: '+' },
      { k: '다', kind: 'enable', sw: 'S1', h: 'H1' }, { k: '라', kind: 'counterbalance', cyl: 'B', dir: '+', mpa: 2, meterIn: true }],
    note: '유압회로 · 변위단계선도는 <b>4형과 똑같다</b>. 기본 · 연속동작 회로는 4형 그대로, 유지보수만 다르다.' });

  /* ── 6형 : A+ B+ A- B- · A 4/3 P-T · B 4/2 양측 ── */
  addHy({ id: 'hy6', no: 6, cyl: [cy('A', '43t', ['Y1', 'Y2']), cy('B', '42', ['Y3', 'Y4'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [tm('가', 'A+'), { k: '나', kind: 'bidir', cyl: 'A' },
      { k: '다', kind: 'pswitch', ls: 'LS2', ps: 'PS', mpa: 3 }, { k: '라', kind: 'enable', sw: 'S1', h: 'H1' }] });

  /* ── 7형 : A+ B+ A- B- · A 4/3 P-T · B 4/2 편측 ── */
  addHy({ id: 'hy7', no: 7, cyl: [cy('A', '43t', ['Y1', 'Y2']), cy('B', '42', ['Y3'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [{ k: '가', kind: 'enable', sw: 'S1', h: 'H1' }, { k: '나', kind: 'hpress', cyl: 'B', dir: '+', mpa: 2 },
      { k: '다', kind: 'poCheck', cyl: 'A' }, { k: '라', kind: 'pumpCheck' }] });

  /* ── 8형 : A+ B+ A- B- · A 4/3 P-T · B 4/3 올포트블록 ── */
  addHy({ id: 'hy8', no: 8, cyl: [cy('A', '43t', ['Y1', 'Y2']), cy('B', '43c', ['Y3', 'Y4'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [tm('가', 'A+'), { k: '나', kind: 'lamp', h: 'H1' },
      { k: '다', kind: 'hspeed', cyl: 'A · B', dir: '+', how: 'meterIn' }, { k: '라', kind: 'pswitch', ls: 'LS2', ps: 'PS', mpa: 3 }] });

  /* ── 9형 : 8형과 같은 회로 · 같은 선도 ── */
  addHy({ id: 'hy9', no: 9, cyl: [cy('A', '43t', ['Y1', 'Y2']), cy('B', '43c', ['Y3', 'Y4'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [tm('가', 'A+'), { k: '나', kind: 'hspeed', cyl: 'A · B', dir: '+', how: 'meterIn' },
      { k: '다', kind: 'counterbalance', cyl: 'B', dir: '+', mpa: 2 }, { k: '라', kind: 'pumpCheck' }],
    note: '유압회로 · 변위단계선도는 <b>8형과 똑같다</b>. 기본 · 연속동작 회로는 8형 그대로.' });

  /* ── 10형 : A+ B+ B- A- · A 4/2 편측 · B 4/3 A-B-T ── */
  addHy({ id: 'hy10', no: 10, cyl: [cy('A', '42', ['Y1']), cy('B', '43f', ['Y2', 'Y3'])],
    seq: ['A+', 'B+', 'B-', 'A-'],
    changes: [{ k: '가', kind: 'hspeed', cyl: 'A', dir: '-', how: 'meterIn' }, { k: '나', kind: 'enable', sw: 'S1', h: 'H1' },
      { k: '다', kind: 'poCheck', cyl: 'B' }, { k: '라', kind: 'pumpCheck' }] });

  /* ── 11형 : A+ A- B+ B- · A 4/3 올포트블록 · B 4/2 편측 ──
     문제지 라) 는 「LS4 를 제거하고 … <후진> 완료 후 압력스위치…」 — LS4 는 B 의 전진 끝이므로 전진 완료로 보고 짰다. */
  addHy({ id: 'hy11', no: 11, cyl: [cy('A', '43c', ['Y1', 'Y2']), cy('B', '42', ['Y3'])],
    seq: ['A+', 'A-', 'B+', 'B-'],
    changes: [{ k: '가', kind: 'bleedOff', cyl: 'A', dir: '+' }, tm('나', 'A+'),
      { k: '다', kind: 'hspeed', cyl: 'B', dir: '+', how: 'meterIn' },
      { k: '라', kind: 'pswitch', ls: 'LS4', ps: 'PS', mpa: 3,
        srcNote: '※ 문제지에는 「LS4 를 제거하고 … <b>후진</b> 완료 후」라고 적혀 있다. LS4 는 B 의 <b>전진</b> 끝이라 여기서는 전진 완료로 풀었다 — 시험 때 감독위원에게 확인할 것.' }] });

  /* ── 12형 : A+ A- B+ B- · A 4/3 P-T · B 4/2 양측 ── */
  addHy({ id: 'hy12', no: 12, cyl: [cy('A', '43t', ['Y1', 'Y2']), cy('B', '42', ['Y3', 'Y4'])],
    seq: ['A+', 'A-', 'B+', 'B-'],
    changes: [{ k: '가', kind: 'enable', sw: 'S1', h: 'H1' }, { k: '나', kind: 'bidir', cyl: 'A' },
      { k: '다', kind: 'counterbalance', cyl: 'B', dir: '+', mpa: 2, meterIn: true }, { k: '라', kind: 'pumpCheck' }] });

  /* ── 13형 : A+ B+ A- B- · A 4/2 편측 · B 4/2 양측 ── */
  addHy({ id: 'hy13', no: 13, cyl: [cy('A', '42', ['Y1']), cy('B', '42', ['Y2', 'Y3'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [tm('가', 'A+'), { k: '나', kind: 'hspeed', cyl: 'A · B', dir: '+', how: 'meterIn' },
      { k: '다', kind: 'hpress', cyl: 'B', dir: '+', mpa: 2 }, { k: '라', kind: 'poCheck', cyl: 'A' }] });

  /* ── 14형 : A+ B+ B- A- · A 4/3 P-T · B 4/2 양측 ── */
  addHy({ id: 'hy14', no: 14, cyl: [cy('A', '43t', ['Y1', 'Y2']), cy('B', '42', ['Y3', 'Y4'])],
    seq: ['A+', 'B+', 'B-', 'A-'],
    changes: [tm('가', 'B-'), { k: '나', kind: 'hspeed', cyl: 'A · B', dir: '+', how: 'meterIn' },
      { k: '다', kind: 'pswitch', ls: 'LS2', ps: 'PS', mpa: 3 }, { k: '라', kind: 'pumpCheck' }] });

  /* ── 15형 : A+ B+ B- A- · A 4/3 올포트블록 · B 4/2 편측 ── */
  addHy({ id: 'hy15', no: 15, cyl: [cy('A', '43c', ['Y1', 'Y2']), cy('B', '42', ['Y3'])],
    seq: ['A+', 'B+', 'B-', 'A-'],
    changes: [{ k: '가', kind: 'lamp', h: 'H1' }, { k: '나', kind: 'bleedOff', cyl: 'A', dir: '+' },
      { k: '다', kind: 'pswitch', ls: 'LS4', ps: 'PS', mpa: 3 }, { k: '라', kind: 'counterbalance', cyl: 'B', dir: '+', mpa: 2, meterIn: true }] });

  /* ── 16형 : A+ B+ A- B- · A 4/3 올포트블록 · B 4/2 편측 ── */
  addHy({ id: 'hy16', no: 16, cyl: [cy('A', '43c', ['Y1', 'Y2']), cy('B', '42', ['Y3'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [tm('가', 'A+'), { k: '나', kind: 'hspeed', cyl: 'A', dir: '+', how: 'meterIn' },
      { k: '다', kind: 'pswitch', ls: 'LS2', ps: 'PS', mpa: 3 }, { k: '라', kind: 'bleedOff', cyl: 'B', dir: '+' }] });

  /* ── 17형 : A+ B+ A- B- · A 4/2 편측 · B 4/3 A-B-T ── */
  addHy({ id: 'hy17', no: 17, cyl: [cy('A', '42', ['Y1']), cy('B', '43f', ['Y2', 'Y3'])],
    seq: ['A+', 'B+', 'A-', 'B-'],
    changes: [{ k: '가', kind: 'lamp', h: 'H1' }, { k: '나', kind: 'bidir', cyl: 'A' },
      { k: '다', kind: 'poCheck', cyl: 'B' }, { k: '라', kind: 'pumpCheck' }] });

  /* ── 18형 : A+ A- B+ B- · A 4/2 양측 · B 4/2 편측 ── */
  addHy({ id: 'hy18', no: 18, quiz: [Q_SPRING(18, 'B', 'Y3', 'K3', 'K4')],
    cyl: [cy('A', '42', ['Y1', 'Y2']), cy('B', '42', ['Y3'])],
    seq: ['A+', 'A-', 'B+', 'B-'],
    changes: [{ k: '가', kind: 'lamp', h: 'H1' }, tm('나', 'A+'),
      { k: '다', kind: 'hpress', cyl: 'A', dir: '+', mpa: 3 }, { k: '라', kind: 'counterbalance', cyl: 'B', dir: '+', mpa: 2, meterIn: true }] });
}());

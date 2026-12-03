/* ══════════════════════════════════════════════════════════════
   공유압 마스터 — 실기 공개문제 공통 틀  (prac-data.js)
   화면은 practical.html, 형별 자료는 prac-pn.js(공기압) · prac-hy.js(유압) 가 채운다.

   근거 : 큐넷 공유압기능사 실기 공개문제 (2022년 기능사 제1회부터 적용, 2021-12-29 재등재본)
          [1과제] 공기압시스템 설계 및 구성 1~18형 · [2과제] 유압시스템 설계 및 구성 1~18형
          2026-12-03 큐넷 공개문제 게시판(305건) · 출제기준 게시판(789건)을 다 훑었으나
          「공유압」 글이 없어 이보다 새 판은 찾지 못했다.
   저작권 : 시험지에 「무단 복제·배포 금지」 문구가 있다 → 원본 쪽 그림은 넣지 않는다.
            요구사항은 우리 말로 줄여 쓰고, 회로 · 선도 · 래더는 모두 이 파일의 자료로 직접 그린다.
            (받은 「문제&답」 스캔은 정답을 맞춰 보는 데만 썼다 — 누가 만든 답인지 모른다.)

   ─────────────────────────────────────────────────────────────
   ■ 형 하나를 더하는 법 (상자 C · D 는 이것만 보면 된다)

   PRAC.add({
     id    : 'pn4',                 // pn=공기압 · hy=유압, 뒤 숫자 = 형 번호. ?only=pn4 로 그 형만 연다
     kind  : 'pn',                  // 'pn' | 'hy'
     no    : 4,                     // 형 번호
     cyl   : [                      // 실린더 — 시험지 회로도 그대로
       { n:'A', sol:2, y:['Y1','Y2'], ls:['LS1','LS2'] },   // sol:2 양측(double) — y[0] 전진 코일, y[1] 후진 코일
       { n:'B', sol:1, y:['Y3'],      ls:['LS3','LS4'] },   // sol:1 편측(single) — 코일을 끊으면 스프링으로 후진
       { n:'C', sol:2, y:['Y4','Y5'], ls:['LS5','LS6'] }    // ls[0] = 후진 끝(처음에 눌려 있음) · ls[1] = 전진 끝
     ],
     seq   : ['A+','B+','B-','C+','C-','A-'],   // 변위단계선도를 왼쪽부터 읽은 순서. 한 칸에 하나씩만
     start : { basic:'PBS1', cont:'PBS2', cycles:3 },     // 기본동작 · 연속동작 단추와 사이클 수
     changes : [                     // 시스템 유지보수 가) 나) 다) 라) — 아래 「바꾸기 종류」 중 하나
       { k:'가', kind:'sensor', ls:['LS1','LS2'], to:'용량형' },
       { k:'나', kind:'sol', cyl:'B', to:2 },
       { k:'다', kind:'speed', cyl:'C', dir:'-', how:'quick' },
       { k:'라', kind:'lamp', h:'H1' }
     ],
     note  : '선택 — 이 형만의 주의점(배우기 첫 쪽에 나온다)',
     quiz  : [ { q:'…', ch:['정답','오답','오답','오답'], a:0, ex:'…' } ]   // 선택 — 더 묻고 싶은 것. a 는 정답 번호(0부터)
   });

   ■ 바꾸기 종류 (changes[].kind) — 전기회로를 어떻게 바꾸는지는 이 파일이 알아서 그린다
     sensor   { ls:['LS1','LS2'], to:'용량형'|'유도형' }   리밋스위치 → 근접센서
     sol      { cyl:'B', to:2, y:'Y6' }                     편측 → 양측 (y 를 안 주면 「B 후진 코일」로 표시)
              { cyl:'A', to:1 }                             양측 → 편측 (후진 코일 줄을 지운다)
     timer    { after:'A+', sec:3, t:'T1' }                 그 동작이 끝나고 sec 초 뒤에 다음 동작
     lamp     { h:'H1' }                                    연속동작 하는 동안 램프 ON, 끝나면 OFF
     interlock{ ls:'LS7', h:'H1' }                          별도 리밋스위치가 ON 이면 램프 ON · PBS2 로 운전 안 됨
     speed    { cyl:'C', dir:'+'|'-', how:'meterOut'|'meterIn'|'quick' }   속도 조절 — 전기회로는 그대로
     pressure { cyl:'B', dir:'+', mpa:0.3 }                 감압밸브로 압력 낮추기 — 전기회로는 그대로
     supply   { mpa:0.3 }                                   서비스 유닛 설정압력 바꾸기 — 전기회로 · 부품 그대로 (상자 C)
     interlock 에 what:'유지형 스위치' 를 주면 리밋스위치 대신 유지형(푸시락) 스위치로 쓴다 (상자 C)
     ※ 한 칸에 둘 이상이 함께 움직이면 seq 한 칸에 붙여 쓴다 : ['A+','B+C+','C-','B-','A-'] (상자 C)
       → 다음 스텝 조건은 감지기 둘을 직렬로, 그 스텝 릴레이가 코일 둘을 함께 켠다. timer.after 는 한 칸짜리 동작('A+')
     text     { title:'…', effect:'…', elec:false,          위에 없는 것 — 글로만 설명(전기회로 그림은 안 바뀜)
                q:{ right:'…', wrong:['…','…','…'] } }      q 를 주면 테스트에 「전기회로에서 할 일은?」 문제가 나온다
     ※ 종류마다 테스트 문제 보기(q)가 이 파일 changeInfo 안에 있다 — 오답은 같은 주제 안에서 만든다
       (발문에 「급속배기밸브」가 있는데 그 낱말 든 보기가 하나뿐이면 글자만 맞춰도 풀린다 — 실제로 겪은 함정)
     (위 종류마다 mod:function(L){…} 를 붙이면 래더를 직접 더 고칠 수 있다. L 은 아래 「래더 자료」)

   ■ 그림 이름 규칙 : 그림은 파일이 아니라 이 자료로 그때그때 그린다(img/prac/ 는 쓰지 않음).
     공기압 회로(간이 배치도) · 변위단계선도 · 제어 래더 · 출력 래더 네 가지.

   ■ 래더 자료 (PRAC.ladder(t, change) 가 돌려준다 — 그림과 문제가 모두 이것을 쓴다)
     { ctrl:[줄…], out:[줄…], K:{step:['K1'…], reset:'K7', cont:'K8'} }
     줄 = { id, par:[[소자…],[소자…]], ser:[소자…], load:소자, why:'이 줄이 하는 일' }
          par = 위쪽 병렬 묶음(조건 | 자기유지), ser = 그 아래 직렬, load = 맨 아래 코일
     소자 = { t, n, …, chg:true(바뀐 곳 표시) }
          접점 : pb(누름단추 a) · ls(리밋스위치 a) · lsb(리밋스위치 b) · sen(근접센서 a, s:'용량형')
                 no(릴레이 a) · nc(릴레이 b) · cno(카운터 a) · cnc(카운터 b) · tno(타이머 a)
          코일 : K(릴레이) · Y(솔레노이드) · H(램프) · C(카운터 계수, set) · R(카운터 리셋) · T(타이머, sec)

   ■ 함정 (1~3형을 하며 겪은 것)
     · 정답 스캔(1형)은 Y1 을 「K2 b접점」으로 끊는데, 이 도구는 「같은 실린더가 반대로 움직이는 스텝의 b접점」으로
       끊는다(2·3형 정답 스캔과 같은 규칙). 둘 다 동작은 같다. 규칙을 하나로 두어야 「양측→편측」 바꾸기가
       후진 코일 줄만 지우면 되는 것으로 설명된다.
     · 시험장 릴레이는 「4C 형 9개」 → 스텝 릴레이(동작 수) + 리셋 1 + 연속 1 이 9개를 넘지 않는지,
       릴레이마다 a · b 접점을 몇 개 쓰는지 배우기 「릴레이 점검」 쪽에서 센다. 4C = c접점 뭉치 4개라
       a+b 가 4를 넘는 것(1~3형의 K6 = 5개, 받은 정답 스캔도 같음)은 한 뭉치의 a · b 를 같이 쓰는 것으로 설명한다.
     · seq 에 같은 동작이 두 번 나오면(예: A+ 가 두 번) 선도 읽기 문제의 보기가 겹친다 — 화면이 걸러 내지만
       문제지 표기를 그대로 두고 note 에 적는다.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var P = window.PRAC = { types: [], byId: {} };

  P.add = function (t) {
    t.kind = t.kind || 'pn';
    t.title = t.title || ((t.kind === 'hy' ? '유압 ' : '공기압 ') + t.no + '형');
    t.start = Object.assign({ basic: 'PBS1', cont: 'PBS2', cycles: 3 }, t.start || {});
    t.changes = t.changes || [];
    P.types.push(t); P.byId[t.id] = t;
  };

  /* ── 시험장 안내 (수험자 유의사항 · 지급재료 · 시험장 시설 목록을 줄여 씀) ── */
  P.exam = {
    pn: {
      name: '[제1과제] 공기압시스템 설계 및 구성', time: '1시간 30분',
      flow: ['공기압기기를 회로도대로 골라 고정판에 배치(수평·수직은 자유, 리밋스위치는 방향 생각)',
             '호스를 알맞게 잘라 연결하고 정리 · 서비스 유닛 압력 0.5 ± 0.05 MPa',
             '전기 배선 — + 는 적색, - 는 청색 또는 흑색',
             '기본동작 → 연속동작 → 시스템 유지보수 순서로 감독위원에게 평가받음',
             '평가 종료 후 부품·호스·전선 정리(정리 상태로 감점될 수 있음)'],
      rules: ['평가는 전원을 켠 채 <b>2회</b> 동작시켜 두 번 다 정상이어야 인정 — 1회만 되면 불인정',
              '평가 기회는 한 번. 다시 볼 때도 회로는 못 고치고 동작만 다시 해 본다',
              '<b>오작</b> : 기본/연속동작에서 회로도와 다른 부품을 쓰거나, 기본동작이 변위단계선도와 다를 때',
              '호스는 공급 압력을 끊고 뺀다 · 합선이면 바로 전원을 끈다 · 실린더 움직이는 곳에 전선·호스가 닿지 않게'],
      kit: ['서비스 유닛 1 · 복동 실린더 3', '5/2 way 편측 솔레노이드 밸브 3 · 양측 솔레노이드 밸브 3',
            '일방향 유량조절밸브 4 · 급속배기밸브 1 · 감압밸브 1 · 압력게이지 붙은 압력조정기 1',
            '누름단추(자동복귀) 3 · 푸시락 단추(유지형) 2', '릴레이 4C 형 9개(또는 3쌍 4C 형 3개)',
            '리밋스위치 6 · 용량형 근접센서 2 · 유도형 근접센서 2', '전기 카운터 1 · 타이머 1 · 전원 DC 24 V'],
      bring: '수험자 지참 : 호스 절단기 · 드라이버(+,-) · 테스터기 · 장갑 · 보안경 · 작업복과 안전화 · 검은 볼펜'
    }
  };

  /* ── 작은 도우미 ─────────────────────────────────────── */
  var MOVE = { '+': '전진', '-': '후진' };
  /* 한 칸에 둘 이상이 함께 움직이면 seq 한 칸에 붙여 쓴다 — 'B+C+' (상자 C : 8 · 11 · 12 · 18형) */
  P.moves = function (m) { return String(m).match(/[A-Z][+-]/g) || []; };
  P.moveText = function (m) {
    var ms = P.moves(m);
    if (ms.length > 1) return ms.map(function (x) { return '실린더 ' + x[0] + ' ' + MOVE[x[1]]; }).join(' · ') + ' (함께 · ' + ms.join(' ') + ')';
    return '실린더 ' + m[0] + ' ' + MOVE[m[1]] + ' (' + m + ')';
  };
  P.cylOf = function (t, name) { for (var i = 0; i < t.cyl.length; i++) if (t.cyl[i].n === name) return t.cyl[i]; return null; };
  /* 그 동작이 끝났다고 알려 주는 감지기 — 전진 끝이면 ls[1], 후진 끝이면 ls[0]. 함께 움직이면 모두(직렬 = 다 끝나야) */
  P.doneSensors = function (t, m) { return P.moves(m).map(function (x) { var c = P.cylOf(t, x[0]); return c.ls[x[1] === '+' ? 1 : 0]; }); };
  P.doneSensor = function (t, m) { return P.doneSensors(t, m).join(' · '); };
  /* 그 동작을 일으키는 코일 — 편측 실린더의 후진은 코일이 없다(끊으면 스프링이 돌려보낸다). 함께 움직이면 한 칸짜리 동작을 넘길 것 */
  P.coilFor = function (t, m) {
    if (P.moves(m).length > 1) return P.moves(m).map(function (x) { return P.coilFor(t, x); }).filter(Boolean).join(' · ') || null;
    var c = P.cylOf(t, m[0]);
    if (m[1] === '+') return c.y[0];
    return c.sol === 2 ? c.y[1] : null;
  };
  /* 동작 m(한 칸짜리)이 들어 있는 seq 칸 번호(0부터) */
  P.stepOf = function (t, m) { for (var i = 0; i < t.seq.length; i++) if (P.moves(t.seq[i]).indexOf(m) >= 0) return i; return -1; };

  function el(t, n, o) { var e = { t: t, n: n }; if (o) for (var k in o) e[k] = o[k]; return e; }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }

  /* ══ 래더 만들기 — 스텝(순차) 회로 ══════════════════════════════
     스텝 릴레이 K1…Kn 이 동작 하나씩을 맡는다.
       K1      = (연속 K8 | 시작 PBS1 | 자기유지 K1) · 리셋 K7 b
       Ki      = (앞 동작 끝 감지 | 자기유지 Ki) · 앞 스텝 K(i-1) a     ← 앞 스텝이 살아 있어야만 켜진다
       K7(리셋)= 마지막 동작 끝 감지 · Kn a   → K1 을 끊으면 사슬처럼 모두 떨어진다
       K8(연속)= (PBS2 | 자기유지 K8) · C1 b  · 카운터 C1 은 Kn 으로 한 번씩 세고 PBS2 로 리셋
     출력 : 그 동작의 코일을 자기 스텝 a접점으로 켜고,
            같은 실린더가 다음에 반대로 움직이는 스텝의 b접점으로 끈다(없으면 끄는 접점 없음 — 리셋 때 떨어진다).
  */
  P.ladder = function (t, change) {
    var T = copy(t);
    if (change && change.kind === 'sol') {
      var c0 = P.cylOf(T, change.cyl);
      if (change.to === 2) {
        var maxY = 0;
        T.cyl.forEach(function (c) { c.y.forEach(function (y) { var m = /^Y(\d+)$/.exec(y); if (m) maxY = Math.max(maxY, +m[1]); }); });
        c0.sol = 2; c0.y = [c0.y[0], change.y || ('Y' + (maxY + 1))]; c0._new = c0.y[1];
      }
      else { c0.sol = 1; c0._gone = c0.y[1]; c0.y = [c0.y[0]]; }
    }
    var n = T.seq.length, K = [], i;
    for (i = 1; i <= n; i++) K.push('K' + i);
    var KR = 'K' + (n + 1), KC = 'K' + (n + 2), C = 'C1';
    var st = T.start;
    var ctrl = [], out = [];

    function sensorEl(name) {
      if (change && change.kind === 'sensor' && change.ls.indexOf(name) >= 0) return el('sen', name, { s: change.to, chg: true });
      return el('ls', name);
    }

    ctrl.push({ id: 'cont', par: [[el('pb', st.cont)], [el('no', KC)]], ser: [el('cnc', C)], load: el('K', KC),
      why: st.cont + ' 를 누르면 연속운전 릴레이 ' + KC + ' 가 붙어 스스로 유지한다. 카운터 ' + C + ' 가 다 세면(b접점이 열려) 떨어진다.' });
    ctrl.push({ id: 'cnt', par: null, ser: [el('no', K[n - 1])], load: el('C', C, { set: st.cycles }),
      why: '마지막 스텝 ' + K[n - 1] + ' 가 켜질 때마다 1 사이클로 센다. 설정값 ' + st.cycles + '.' });
    ctrl.push({ id: 'rst', par: null, ser: [el('pb', st.cont)], load: el('R', C),
      why: st.cont + ' 를 누를 때 카운터를 0 으로 되돌린다(다시 연속운전을 시작할 수 있게).' });
    ctrl.push({ id: 'K1', par: [[el('no', KC)], [el('pb', st.basic)], [el('no', K[0])]], ser: [el('nc', KR)], load: el('K', K[0]),
      why: st.basic + '(기본) 또는 ' + KC + '(연속) 로 첫 스텝 ' + K[0] + ' 가 켜진다. 리셋 릴레이 ' + KR + ' 의 b접점이 열리면 떨어진다.' });
    function both(ss) { return ss.length > 1 ? ss.join(' 와 ') + ' 가 <b>모두</b>' : ss[0] + ' 가'; }
    for (i = 2; i <= n; i++) {
      var prevM = T.seq[i - 2], sns = P.doneSensors(T, prevM);
      ctrl.push({ id: K[i - 1], par: [sns.map(sensorEl), [el('no', K[i - 1])]], ser: [el('no', K[i - 2])], load: el('K', K[i - 1]),
        why: P.moves(prevM).join(' ') + ' 가 끝나 ' + both(sns) + ' 눌리면 ' + K[i - 1] + ' 가 켜진다. 앞 스텝 ' + K[i - 2] + ' 가 살아 있을 때만.' +
          (sns.length > 1 ? ' (함께 움직인 둘 다 끝나야 하므로 감지기를 <b>직렬</b>로.)' : '') });
    }
    var lastM = T.seq[n - 1], lastS = P.doneSensors(T, lastM);
    ctrl.push({ id: 'reset', par: null, ser: lastS.map(sensorEl).concat([el('no', K[n - 1])]), load: el('K', KR),
      why: '마지막 동작 ' + P.moves(lastM).join(' ') + ' 가 끝나 ' + both(lastS) + ' 눌리면 ' + KR + ' 가 켜져 ' + K[0] + ' 를 끊는다 → 모든 스텝이 차례로 떨어진다.' });

    /* 출력 — 한 칸에 둘이 함께 움직이면 같은 스텝 a접점으로 코일 둘을 따로 켠다 */
    var outs = [];
    for (i = 1; i <= n; i++) P.moves(T.seq[i - 1]).forEach(function (m) {
      var y = P.coilFor(T, m);
      if (!y) return;
      var off = null;
      for (var j = i + 1; j <= n; j++) if (P.moves(T.seq[j - 1]).some(function (x) { return x[0] === m[0]; })) { off = j; break; }
      var ser = [el('no', K[i - 1])];
      if (off) ser.push(el('nc', K[off - 1]));
      var cy = P.cylOf(T, m[0]);
      var isNew = cy._new && cy._new === y;
      if (isNew) ser.forEach(function (e) { e.chg = true; });
      outs.push({ id: 'Y-' + y, ser: ser, par: null, load: el('Y', y, isNew ? { chg: true } : null), m: m, on: K[i - 1], off: off ? K[off - 1] : null,
        why: m + ' : ' + y + ' 를 ' + K[i - 1] + ' a접점으로 켜고' +
          (off ? ', ' + P.moves(T.seq[off - 1]).filter(function (x) { return x[0] === m[0]; })[0] + ' 스텝 ' + K[off - 1] + ' 의 b접점으로 끈다.' : ' 리셋 때까지 둔다.') });
    });
    /* 편측으로 바꾸면 전진 코일이 후진 스텝까지 켜져 있어야 한다 → 끄는 접점이 바로 그 후진 스텝이므로 그대로 맞는다 */
    if (change && change.kind === 'sol' && change.to === 1) {
      outs.forEach(function (r) { if (r.m[0] === change.cyl) r.load.chg = true; });
    }
    outs.sort(function (a, b) { return String(a.load.n).localeCompare(String(b.load.n), 'ko', { numeric: true }); });
    out = outs;

    var L = { ctrl: ctrl, out: out, K: { step: K, reset: KR, cont: KC, cnt: C }, t: T };

    /* 바꾸기 — 래더가 달라지는 종류 */
    if (change && change.kind === 'timer') {
      var at = P.stepOf(T, change.after), tn = change.t || 'T1';
      var nextK = K[at + 1], doneSs = P.doneSensors(T, T.seq[at]), doneS = doneSs.join(' · ');
      var r = ctrl.filter(function (x) { return x.id === nextK; })[0];
      r.par[0] = [el('tno', tn, { chg: true })];
      r.why = tn + ' 가 다 세면(' + change.sec + '초) ' + nextK + ' 가 켜진다. 앞 스텝 ' + K[at] + ' 가 살아 있을 때만.';
      var pos = ctrl.indexOf(r);
      ctrl.splice(pos, 0, { id: 'tmr', par: null, ser: doneSs.map(function (x) { return el('ls', x, { chg: true }); }).concat([el('no', K[at], { chg: true })]), load: el('T', tn, { sec: change.sec, chg: true }),
        why: change.after + ' 가 끝나 ' + doneS + ' 가 눌리면 타이머 ' + tn + ' 가 세기 시작한다(' + change.sec + '초).' });
    }
    if (change && change.kind === 'lamp') {
      var h = change.h || 'H1';
      out.push({ id: 'lamp', par: [[el('no', KC, { chg: true })], [el('cno', C, { chg: true }), el('no', K[0], { chg: true })]], ser: [], load: el('H', h, { chg: true }),
        why: '연속운전 ' + KC + ' 가 붙어 있는 동안 켜진다. 마지막 사이클은 카운터가 다 세어 ' + KC + ' 가 먼저 떨어지므로, ' +
             '(' + C + ' a · ' + K[0] + ' a) 가지로 그 사이클이 끝날 때(' + KR + ' 가 ' + K[0] + ' 를 끊을 때)까지 붙잡는다.' });
    }
    if (change && change.kind === 'interlock') {
      var lsx = change.ls || 'LS7', hx = change.h || 'H1';
      ctrl[0].ser.unshift(el('lsb', lsx, { chg: true }));
      ctrl[0].why = lsx + ' 가 ON 이면 b접점이 열려 ' + st.cont + ' 를 눌러도 ' + KC + ' 가 붙지 않는다.';
      out.push({ id: 'lampx', par: null, ser: [el('ls', lsx, { chg: true })], load: el('H', hx, { chg: true }),
        why: lsx + ' 가 ON 이면 램프 ' + hx + ' 가 켜진다.' });
    }
    if (change && typeof change.mod === 'function') change.mod(L);
    return L;
  };

  /* ══ 바꾸기 설명 — 문제지 요구사항을 우리 말로 + 무엇이 바뀌나 ══ */
  var SPEED = { meterOut: '일방향 유량조절밸브(미터아웃)', meterIn: '일방향 유량조절밸브(미터인)', quick: '급속배기밸브' };
  P.changeInfo = function (t, ch) {
    var c, d;
    switch (ch.kind) {
      case 'sensor':
        return { title: ch.ls.join(' · ') + ' 를 ' + ch.to + ' 센서로 바꾸기', elec: true,
          effect: '전기회로의 ' + ch.ls.join(' · ') + ' 리밋스위치 접점이 <b>' + ch.to + ' 근접센서</b> 접점으로 바뀐다. ' +
            '센서는 전원이 있어야 감지하므로 갈색(+24V) · 청색(0V) 을 전원에 따로 잇고, 흑색(신호)을 리밋스위치가 있던 자리에 잇는다. ' +
            '스텝 순서 · 다른 줄은 그대로다.',
          tip: ch.to === '유도형' ? '유도형은 <b>금속만</b> 감지한다 — 실린더의 감지편(도그)이 금속이어야 한다.'
                                  : '용량형은 금속 · 비금속을 <b>모두</b> 감지한다 — 가까이 오는 것은 다 잡으니 설치 거리를 맞춘다.',
          q: { right: '그 접점 자리를 센서 접점으로 바꾸고, 센서에 +24V · 0V 전원선을 따로 잇는다',
               wrong: ['센서 신호선만 리밋스위치 자리에 잇는다 — 전원선은 필요 없다',
                       '센서는 b접점이므로 그 자리를 모두 b접점으로 바꿔 넣는다',
                       '전기회로는 그대로 — 센서는 공기압 회로에 다는 부품이다'] } };
      case 'sol':
        c = P.cylOf(t, ch.cyl);
        if (ch.to === 2) return { title: '실린더 ' + ch.cyl + ' 를 편측 → 양측 솔레노이드 밸브로', elec: true,
          effect: '양측 밸브는 스프링이 없어 <b>후진 코일</b>을 따로 켜야 돌아온다. 그래서 실린더 ' + ch.cyl + ' 의 후진 스텝에 ' +
            '후진 코일 줄을 하나 더 만든다. 전진 코일 ' + c.y[0] + ' 는 후진 스텝 b접점으로 이미 끊기고 있으니 그대로 — 두 코일이 같이 켜지지 않는다.',
          q: { right: '실린더 ' + ch.cyl + ' 후진 코일 줄을 새로 만들어 후진 스텝 릴레이의 a접점으로 켠다',
               wrong: ['전기회로는 그대로 — 후진은 공기가 알아서 되돌린다',
                       '후진 코일을 전진 코일 ' + c.y[0] + ' 과 같은 줄에 나란히(병렬로) 단다',
                       '후진 코일을 연속운전 릴레이의 a접점으로 켠다'] } };
        return { title: '실린더 ' + ch.cyl + ' 를 양측 → 편측 솔레노이드 밸브로', elec: true,
          effect: '편측 밸브는 코일을 끊으면 스프링이 되돌린다. 후진 코일 ' + c.y[1] + ' 줄을 지우고, 전진 코일 ' + c.y[0] +
            ' 가 <b>후진 스텝이 올 때까지 계속 켜져 있어야</b> 한다. 이 도구의 규칙(반대 동작 스텝 b접점으로 끄기)대로 짰다면 ' +
            c.y[0] + ' 줄은 이미 그렇게 되어 있다.',
          q: { right: '후진 코일 ' + c.y[1] + ' 줄을 지우고, 전진 코일 ' + c.y[0] + ' 가 후진 스텝까지 켜져 있게 한다',
               wrong: ['전진 코일 ' + c.y[0] + ' 줄을 지우고 후진 코일 ' + c.y[1] + ' 만 남긴다',
                       '전기회로는 그대로 — 쓰지 않는 코일 단자만 비워 둔다',
                       '전진 코일 ' + c.y[0] + ' 를 바로 다음 스텝 릴레이의 b접점으로 끊는다'] } };
      case 'timer':
        return { title: ch.after + ' 가 끝나고 ' + ch.sec + '초 뒤에 다음 동작', elec: true,
          effect: '타이머(여자지연) ' + (ch.t || 'T1') + ' 줄을 더한다 — ' + P.doneSensor(t, ch.after) + ' 와 그 스텝 릴레이로 타이머를 켜고, ' +
            '다음 스텝 릴레이의 전환 조건을 ' + P.doneSensor(t, ch.after) + ' 대신 <b>타이머 a접점</b>으로 바꾼다.',
          q: { right: '타이머 줄을 더하고, 다음 스텝 릴레이의 전환 조건을 타이머 a접점으로 바꾼다',
               wrong: ['타이머를 K1 줄에 넣어 시작 단추가 ' + ch.sec + '초 늦게 먹게 한다',
                       '다음 스텝 릴레이의 전환 조건을 타이머 b접점으로 바꾼다',
                       '전기회로는 그대로 — 유량조절밸브를 조여 ' + ch.sec + '초를 맞춘다'] } };
      case 'lamp':
        return { title: '연속동작 하는 동안 램프 ' + (ch.h || 'H1') + ' 켜기', elec: true,
          effect: '출력 쪽에 램프 줄을 더한다. 연속 릴레이 a접점으로 켜고, 마지막 사이클이 끝날 때까지 붙잡는 가지(카운터 a · K1 a)를 나란히 둔다.',
          q: { right: '램프 줄을 더해 연속운전 릴레이 a접점(과 마지막 사이클을 붙잡는 가지)으로 켠다',
               wrong: ['램프를 ' + t.start.cont + ' 누름단추와 직렬로 단다',
                       '램프를 카운터 a접점 하나로 켠다',
                       '램프를 첫 스텝 릴레이 K1 의 a접점 하나로 켠다'] } };
      case 'interlock':
        return { title: '별도 ' + (ch.what || '리밋스위치') + ' ' + (ch.ls || 'LS7') + ' · 램프로 운전 막기', elec: true,
          effect: (ch.ls || 'LS7') + ' 의 a접점으로 램프 ' + (ch.h || 'H1') + ' 를 켜고, b접점을 연속운전 릴레이 줄에 직렬로 넣는다 — ' +
            'ON 이면 PBS2 를 눌러도 연속운전이 시작되지 않는다.' +
            (ch.what === '유지형 스위치' ? ' 유지형(푸시락) 스위치는 한 번 누르면 눌린 채로 있고 다시 눌러야 풀린다 — 손을 떼도 ON 이 유지되니 자기유지 줄이 필요 없다.' : ''),
          q: { right: (ch.ls || 'LS7') + ' a접점으로 램프를 켜고, ' + (ch.ls || 'LS7') + ' b접점을 연속운전 릴레이 줄에 직렬로 넣는다',
               wrong: [(ch.ls || 'LS7') + ' a접점을 연속운전 릴레이 줄에 직렬로 넣는다',
                       (ch.ls || 'LS7') + ' b접점으로 램프를 켜고, a접점을 K1 줄에 넣는다',
                       (ch.ls || 'LS7') + ' 를 ' + t.start.cont + ' 와 나란히 달아 카운터를 리셋하게 한다'] } };
      case 'speed':
        d = ch.dir === '+' ? '전진' : '후진';
        var side = ch.how === 'meterIn' ? (ch.dir === '+' ? '헤드 쪽(전진 때 공기가 들어가는 쪽)' : '로드 쪽(후진 때 공기가 들어가는 쪽)')
                                         : (ch.dir === '+' ? '로드 쪽(전진 때 공기가 빠져나가는 쪽)' : '헤드 쪽(후진 때 공기가 빠져나가는 쪽)');
        return { title: '실린더 ' + ch.cyl + ' ' + d + ' 속도 — ' + SPEED[ch.how], elec: false, side: side,
          effect: ch.how === 'quick'
            ? '급속배기밸브를 실린더 ' + ch.cyl + ' 의 <b>' + side + '</b> 포트에 바짝 붙여 단다. 빠지는 공기가 밸브까지 먼 길을 돌지 않고 바로 나가 ' + d + '이 빨라진다. <b>전기회로는 그대로.</b>'
            : SPEED[ch.how] + '를 실린더 ' + ch.cyl + ' 의 <b>' + side + '</b> 관로에 단다. ' +
              (ch.how === 'meterOut' ? '나가는 공기를 조여 속도를 고르게 한다(공압에서 많이 쓰는 방식).' : '들어가는 공기를 조인다.') +
              ' 체크 밸브 방향은 반대 동작 때 공기가 자유롭게 지나가게. <b>전기회로는 그대로.</b>',
          link: ch.how === 'quick' ? 4 : 3, q: AIRONLY };
      case 'pressure':
        d = ch.dir === '-' ? '후진' : '전진';
        return { title: '감압밸브로 실린더 ' + ch.cyl + ' ' + d + ' 압력을 ' + ch.mpa + ' MPa 로', elec: false,
          effect: '감압밸브를 실린더 ' + ch.cyl + ' 로 가는 공기 길에만 넣고(예: 그림처럼 ' + d + ' 쪽 관로) 압력계를 보며 ' + ch.mpa + ' ± 0.05 MPa 로 맞춘다. ' +
            '공용 공급 관로에 넣으면 다른 실린더까지 압력이 떨어지니 안 된다. <b>전기회로는 그대로.</b>',
          q: AIRONLY };
      case 'supply':                 /* 상자 C — 서비스 유닛 설정압력 바꾸기(4 · 6 · 8 · 10 · 13 · 16형) */
        return { title: '서비스 유닛 설정압력을 ' + ch.mpa + ' MPa 로', elec: false,
          effect: '서비스 유닛 압력조절기 손잡이를 위로 당겨 풀고, 압력계를 보며 돌려 <b>' + ch.mpa + ' ± 0.05 MPa</b> 로 맞춘 뒤 눌러 잠근다. ' +
            '공급 전체 압력이 내려가므로 <b>모든 실린더</b>의 힘이 약해진다 — 한 실린더만 낮추는 감압밸브 문제와 다르다. 부품을 더 달지 않고, <b>전기회로도 그대로.</b>',
          tip: '바늘을 목표보다 조금 아래로 내렸다가 <b>올리면서</b> 맞추면 정확하다. 맞춘 뒤 실린더를 한 번 움직여 보고 압력계를 다시 본다.',
          q: { right: '할 일 없음 — 서비스 유닛 압력만 다시 맞춘다',
               wrong: ['압력이 낮아져 늦게 닿으니 모든 스텝 사이에 타이머를 넣는다',
                       '압력스위치를 달아 ' + ch.mpa + ' MPa 아래가 되면 K1 을 끊는다',
                       '힘이 약해지니 연속동작 사이클 수를 줄인다'] } };
      default:
        return { title: ch.title || '', effect: ch.effect || '', elec: !!ch.elec, q: ch.q || null };
    }
  };
  /* 「전기회로에서 할 일은?」 문제 — 보기는 모두 같은 주제 안에서 만든다(발문 낱말과 같은 보기 하나만 정답이 되지 않게) */
  var AIRONLY = { right: '할 일 없음 — 공기압 회로만 바꾼다',
    wrong: ['그 실린더 코일 줄에 타이머를 넣어 천천히 켜지게 한다',
            '그 실린더 동작 앞에 스텝 릴레이를 하나 더 넣는다',
            '그 실린더 밸브 코일을 연속운전 릴레이 a접점으로 켠다'] };

  /* ══ 릴레이 점검 — 시험장 릴레이는 4C 형 9개 ══ */
  P.relayUse = function (L) {
    var use = {};
    function walk(r) {
      var all = [];
      (r.par || []).forEach(function (b) { all = all.concat(b); });
      all = all.concat(r.ser || []);
      all.forEach(function (e) {
        if (e.t === 'no' || e.t === 'nc') { use[e.n] = use[e.n] || { a: 0, b: 0 }; use[e.n][e.t === 'no' ? 'a' : 'b']++; }
      });
    }
    L.ctrl.forEach(walk); L.out.forEach(walk);
    return use;
  };
}());

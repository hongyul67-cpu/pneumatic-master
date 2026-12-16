/* ══════════════════════════════════════════════════════════════
   공유압 마스터 — 실기 공개문제 [제1과제] 공기압시스템 설계 및 구성
   틀 설명은 prac-data.js 맨 위. 1~3형 : 상자 B(2026-12-03) · 4~18형 : 상자 C(2026-12-03)

   형마다 확인한 것 : 시험지 PDF 의 회로도 · 변위단계선도 · 요구사항(쪽 그림으로 눈으로 봄)
                     정답 전기회로는 받은 「2022 공압 실기 문제&답」 스캔과 맞춰 봄(그림은 쓰지 않음)
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var STD = function () {          /* 1~4 · 18형 — A 양측 · B 편측 · C 양측 */
    return [
      { n: 'A', sol: 2, y: ['Y1', 'Y2'], ls: ['LS1', 'LS2'] },
      { n: 'B', sol: 1, y: ['Y3'],       ls: ['LS3', 'LS4'] },
      { n: 'C', sol: 2, y: ['Y4', 'Y5'], ls: ['LS5', 'LS6'] }
    ];
  };
  /* 아래 셋은 상자 C(4~18형) — 시험지 공기압 회로도에서 밸브 종류 · 코일 번호를 그대로 옮김 */
  var DDD = function () {          /* 5 · 6 · 7 · 8형 — 셋 다 양측 */
    return [
      { n: 'A', sol: 2, y: ['Y1', 'Y2'], ls: ['LS1', 'LS2'] },
      { n: 'B', sol: 2, y: ['Y3', 'Y4'], ls: ['LS3', 'LS4'] },
      { n: 'C', sol: 2, y: ['Y5', 'Y6'], ls: ['LS5', 'LS6'] }
    ];
  };
  var DDS = function () {          /* 9 · 10 · 11 · 12형 — A · B 양측, C 편측 */
    return [
      { n: 'A', sol: 2, y: ['Y1', 'Y2'], ls: ['LS1', 'LS2'] },
      { n: 'B', sol: 2, y: ['Y3', 'Y4'], ls: ['LS3', 'LS4'] },
      { n: 'C', sol: 1, y: ['Y5'],       ls: ['LS5', 'LS6'] }
    ];
  };
  var DSS = function () {          /* 13 · 14 · 15 · 17형 — A 양측, B · C 편측 */
    return [
      { n: 'A', sol: 2, y: ['Y1', 'Y2'], ls: ['LS1', 'LS2'] },
      { n: 'B', sol: 1, y: ['Y3'],       ls: ['LS3', 'LS4'] },
      { n: 'C', sol: 1, y: ['Y4'],       ls: ['LS5', 'LS6'] }
    ];
  };
  var SSS = function () {          /* 16형 — 셋 다 편측 */
    return [
      { n: 'A', sol: 1, y: ['Y1'], ls: ['LS1', 'LS2'] },
      { n: 'B', sol: 1, y: ['Y2'], ls: ['LS3', 'LS4'] },
      { n: 'C', sol: 1, y: ['Y3'], ls: ['LS5', 'LS6'] }
    ];
  };
  /* 자주 나오는 유지보수 */
  var SUP = function (k) { return { k: k, kind: 'supply', mpa: 0.3 }; };
  var HOLD = function (k) { return { k: k, kind: 'interlock', what: '유지형 스위치', ls: 'SW1', h: 'H1' }; };

  /* ── 1형 : A+ B+ B- C+ C- A- ──
     정답 스캔과 같은 점 : 스텝 K1~K6 · 리셋 K7(LS1·K6) · 연속 K8 · C1 은 K6 으로 셈 · PB2 로 리셋.
     다른 점 : 스캔은 Y1 을 K2 b, Y5 를 K6 b 로 끊는다 — 이 도구는 3형 스캔과 같은 규칙(K6 b · 끊는 접점 없음). */
  PRAC.add({
    id: 'pn1', kind: 'pn', no: 1, cyl: STD(),
    seq: ['A+', 'B+', 'B-', 'C+', 'C-', 'A-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '용량형' },
      { k: '나', kind: 'sol', cyl: 'B', to: 2 },
      { k: '다', kind: 'speed', cyl: 'C', dir: '-', how: 'quick' },
      { k: '라', kind: 'lamp', h: 'H1' }
    ],
    note: 'A 가 맨 먼저 나가서 B · C 가 일을 다 할 때까지 붙잡고 있다가 맨 끝에 돌아온다. ' +
          'A 가 나가 있는 동안 B 가 한 번 왕복, 그다음 C 가 한 번 왕복한다.',
    quiz: [
      { q: '1형에서 실린더 A 가 <b>전진한 채로 기다리는 동안</b> 일어나는 동작을 순서대로 바르게 적은 것은?',
        ch: ['B+ → B- → C+ → C-', 'B+ → C+ → B- → C-', 'C+ → C- → B+ → B-', 'B+ → B- → A- → C+'],
        a: 0, ex: '선도에서 A 는 2 에서 6 까지 위(전진)에 머문다. 그사이 B 가 2→3 전진 · 3→4 후진, C 가 4→5 전진 · 5→6 후진.' }
    ]
  });

  /* ── 2형 : A+ B+ B- A- C+ C- ──
     정답 스캔과 같음 : Y1=K1·K4b · Y2=K4 · Y3=K2·K3b · Y4=K5·K6b · Y5=K6 · 리셋 K7(LS5·K6). */
  PRAC.add({
    id: 'pn2', kind: 'pn', no: 2, cyl: STD(),
    seq: ['A+', 'B+', 'B-', 'A-', 'C+', 'C-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS3', 'LS4'], to: '유도형' },
      { k: '나', kind: 'timer', after: 'A+', sec: 3, t: 'T1' },
      { k: '다', kind: 'sol', cyl: 'A', to: 1 },
      { k: '라', kind: 'speed', cyl: 'C', dir: '+', how: 'meterOut' }
    ],
    note: '1형과 앞 세 동작(A+ B+ B-)은 같고, <b>A 가 먼저 돌아온 뒤</b> C 가 왕복한다. ' +
          '그래서 사이클 끝을 알리는 감지기가 1형(LS1)과 달리 C 의 후진 끝 LS5 다.',
    quiz: [
      { q: '2형에서 한 사이클이 끝났다고 리셋 릴레이 K7 에 알려 주는 감지기는?',
        ch: ['LS5', 'LS1', 'LS6', 'LS3'],
        a: 0, ex: '마지막 동작이 C- 이므로, C 가 후진 끝에 닿아 LS5 가 눌리면 사이클이 끝난 것이다. (1형은 마지막이 A- 라 LS1.)' }
    ]
  });

  /* ── 3형 : A+ B+ B- C+ C- A- (1형과 같은 선도) ──
     정답 스캔과 같음 : Y1=K1·K6b · Y2=K6 · Y3=K2·K3b · Y4=K4·K5b · Y5=K5. */
  PRAC.add({
    id: 'pn3', kind: 'pn', no: 3, cyl: STD(),
    seq: ['A+', 'B+', 'B-', 'C+', 'C-', 'A-'],
    changes: [
      { k: '가', kind: 'sol', cyl: 'B', to: 2 },
      { k: '나', kind: 'interlock', ls: 'LS7', h: 'H1' },
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '-', how: 'meterOut' },
      { k: '라', kind: 'pressure', cyl: 'B', dir: '+', mpa: 0.3 }
    ],
    note: '변위단계선도 · 공기압 회로는 <b>1형과 똑같다</b>. 다른 것은 시스템 유지보수 네 가지뿐 — ' +
          '그래서 기본 · 연속동작 회로는 1형 그대로 쓰면 된다.',
    quiz: [
      { q: '3형의 기본동작 전기회로를 1형과 비교하면?',
        ch: ['같다', '스텝 릴레이가 하나 더 필요하다', '리셋 감지기가 LS5 로 바뀐다', '연속운전 릴레이가 필요 없다'],
        a: 0, ex: '전기회로는 변위단계선도(동작 순서)와 밸브 종류로 정해진다. 둘 다 1형과 같으니 회로도 같고, 유지보수 요구만 다르다.' }
    ]
  });

  /* ══ 4~18형 — 상자 C ══════════════════════════════════════════
     형마다 시험지 쪽 그림(회로도 · 변위단계선도)을 눈으로 보고, 받은 「문제&답」 스캔의 스텝 릴레이 · 리셋 · 출력과 맞춰 봄.
     4~18형 스캔은 모두 이 도구의 규칙(반대 동작 스텝 b접점으로 끄기)과 같았다.
     한 칸에 둘 이상이 함께 움직이는 형(8 · 11 · 12 · 18)은 seq 한 칸에 붙여 쓴다 — 스캔도 감지기를 직렬로 묶었다. */

  /* ── 4형 : A+ B+ C+ C- B- A- ── 스캔 : Y1=K1·K6b · Y2=K6 · Y3=K2·K5b · Y4=K3·K4b · Y5=K4 · 리셋 K7(LS1·K6) */
  PRAC.add({
    id: 'pn4', kind: 'pn', no: 4, cyl: STD(),
    seq: ['A+', 'B+', 'C+', 'C-', 'B-', 'A-'],
    changes: [
      { k: '가', kind: 'sol', cyl: 'A', to: 1 },
      { k: '나', kind: 'sensor', ls: ['LS3', 'LS4'], to: '유도형' },
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '+', how: 'meterOut' },
      SUP('라')
    ],
    note: 'A → B → C 차례로 나갔다가 <b>거꾸로</b> C → B → A 차례로 돌아온다(나중에 나간 것이 먼저 돌아옴). 밸브는 1~3형과 같다.',
    quiz: [
      { q: '4형에서 세 실린더가 <b>돌아오는 순서</b>는?',
        ch: ['C → B → A', 'A → B → C', 'B → C → A', 'C → A → B'],
        a: 0, ex: '선도 4→5 에서 C-, 5→6 에서 B-, 6→7 에서 A-. 나간 순서(A → B → C)의 거꾸로다.' }
    ]
  });

  /* ── 5형 : A+ B+ C+ B- C- A- ── 스캔 : Y1=K1·K6b · Y3=K2·K4b · Y5=K3·K5b · Y2=K6 · Y4=K4 · Y6=K5 · 리셋 K7(LS1·K6) */
  PRAC.add({
    id: 'pn5', kind: 'pn', no: 5, cyl: DDD(),
    seq: ['A+', 'B+', 'C+', 'B-', 'C-', 'A-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '용량형' },
      { k: '나', kind: 'timer', after: 'A+', sec: 3, t: 'T1' },
      { k: '다', kind: 'speed', cyl: 'C', dir: '-', how: 'quick' },
      { k: '라', kind: 'pressure', cyl: 'B', dir: '+', mpa: 0.3 }
    ],
    note: '밸브 셋이 <b>모두 양측</b>이라 코일이 Y1~Y6 여섯 개다. 셋이 차례로 나간 뒤 B 가 C 보다 <b>먼저</b> 돌아온다.',
    quiz: [
      { q: '5형에서 B 와 C 중 <b>먼저 후진</b>하는 것은?',
        ch: ['B', 'C', 'B 와 C 가 함께', '둘 다 A 가 돌아온 뒤에'],
        a: 0, ex: '선도 4→5 에서 B 가 내려가고(B-), 5→6 에서 C 가 내려간다(C-). 그다음 6→7 에서 A-.' }
    ]
  });

  /* ── 6형 : A+ B+ C+ C- A- B- ── 스캔 : Y1=K1·K5b · Y2=K5 · Y3=K2·K6b · Y4=K6 · Y5=K3·K4b · Y6=K4 · 리셋 K7(LS3·K6) */
  PRAC.add({
    id: 'pn6', kind: 'pn', no: 6, cyl: DDD(),
    seq: ['A+', 'B+', 'C+', 'C-', 'A-', 'B-'],
    changes: [
      { k: '가', kind: 'sol', cyl: 'A', to: 1 },
      HOLD('나'),
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '-', how: 'meterOut' },
      SUP('라')
    ],
    note: '마지막 동작이 <b>B-</b> 라서 사이클 끝을 알리는 감지기가 LS1 이 아니라 <b>LS3</b> 이다. 나) 는 리밋스위치 대신 <b>유지형(푸시락) 스위치</b>로 운전을 막는다.',
    quiz: [
      { q: '6형에서 한 사이클의 <b>맨 마지막에</b> 돌아오는 실린더는?',
        ch: ['B', 'A', 'C', 'A 와 B 가 함께'],
        a: 0, ex: '선도 4→5 C-, 5→6 A-, 6→7 B-. 그래서 리셋 릴레이 K7 은 B 후진 끝 LS3 로 켠다.' }
    ]
  });

  /* ── 7형 : A+ B+ C+ A- B- C- ── 스캔 : Y1=K1·K4b · Y2=K4 · Y3=K2·K5b · Y4=K5 · Y5=K3·K6b · Y6=K6 · 리셋 K7(LS5·K6) */
  PRAC.add({
    id: 'pn7', kind: 'pn', no: 7, cyl: DDD(),
    seq: ['A+', 'B+', 'C+', 'A-', 'B-', 'C-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '용량형' },
      { k: '나', kind: 'sol', cyl: 'B', to: 1 },
      { k: '다', kind: 'speed', cyl: 'A', dir: '+', how: 'meterOut' },
      { k: '라', kind: 'pressure', cyl: 'C', dir: '+', mpa: 0.3 }
    ],
    note: 'A → B → C 로 나가고 <b>나간 순서 그대로</b> A → B → C 로 돌아온다.',
    quiz: [
      { q: '7형에서 세 실린더가 <b>돌아오는 순서</b>는?',
        ch: ['A → B → C', 'C → B → A', 'B → A → C', 'A → C → B'],
        a: 0, ex: '선도 4→5 A-, 5→6 B-, 6→7 C-. 나간 순서와 같다(4형은 거꾸로였다).' }
    ]
  });

  /* ── 8형 : A+ B+ C+ [A- B- C-] (4스텝) ──
     스캔 : 스텝 K1~K4 · 리셋 K5(LS1·LS3·LS5 직렬 · K4) · 연속 K6 · Y1=K1·K4b · Y3=K2·K4b · Y5=K3·K4b · Y2=Y4=Y6=K4 */
  PRAC.add({
    id: 'pn8', kind: 'pn', no: 8, cyl: DDD(),
    seq: ['A+', 'B+', 'C+', 'A-B-C-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS3', 'LS4'], to: '유도형' },
      { k: '나', kind: 'timer', after: 'A+', sec: 3, t: 'T1' },
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '-', how: 'meterOut' },
      SUP('라')
    ],
    note: '하나씩 나간 셋이 4→5 구간에서 <b>셋이 함께</b> 돌아온다. 그래서 스텝이 4개뿐이고(K1~K4), K4 하나가 후진 코일 Y2 · Y4 · Y6 를 함께 켠다. ' +
          '사이클 끝은 LS1 · LS3 · LS5 가 <b>모두</b> 눌렸을 때 — 세 감지기를 직렬로 잇는다.',
    quiz: [
      { q: '8형에서 리셋 릴레이 K5 를 켜는 감지기 조건은?',
        ch: ['LS1 · LS3 · LS5 가 모두 눌림(직렬)', 'LS1 · LS3 · LS5 중 하나라도 눌림(병렬)', 'LS1 하나만 눌림', 'LS2 · LS4 · LS6 가 모두 눌림(직렬)'],
        a: 0, ex: '셋이 함께 후진하지만 닿는 때는 조금씩 다르다. 셋 다 후진 끝(LS1 · LS3 · LS5)에 닿아야 사이클이 끝난 것이므로 직렬로 잇는다. 병렬이면 가장 빠른 하나만 닿아도 리셋된다.' }
    ]
  });

  /* ── 9형 : A+ B+ C+ A- B- C- (7형과 같은 선도) ── 스캔 : Y1=K1·K4b · Y2=K4 · Y3=K2·K5b · Y4=K5 · Y5=K3·K6b · 리셋 K7(LS5·K6) */
  PRAC.add({
    id: 'pn9', kind: 'pn', no: 9, cyl: DDS(),
    seq: ['A+', 'B+', 'C+', 'A-', 'B-', 'C-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '용량형' },
      { k: '나', kind: 'sol', cyl: 'B', to: 1 },
      { k: '다', kind: 'speed', cyl: 'C', dir: '-', how: 'quick' },
      { k: '라', kind: 'pressure', cyl: 'B', dir: '+', mpa: 0.3 }
    ],
    note: '선도는 <b>7형과 같다</b>. 다른 것은 C 가 <b>편측</b> 밸브(Y5 하나)라는 것 — C 후진은 Y5 를 끄면 스프링이 해 준다.',
    quiz: [
      { q: '9형에서 실린더 C 를 <b>후진</b>시키는 방법은?',
        ch: ['Y5 를 끈다 — 스프링이 밸브를 되돌린다', '후진 코일 Y6 를 켠다', 'Y5 를 한 번 더 켠다', 'Y4 를 켠다'],
        a: 0, ex: '9형의 C 밸브는 편측(오른쪽이 스프링)이다. 후진 코일이 없으니 Y5 를 C- 스텝(K6) b접점으로 끊으면 후진한다.' }
    ]
  });

  /* ── 10형 : A+ A- B+ C+ C- B- ── 스캔 : Y1=K1·K2b · Y2=K2 · Y3=K3·K6b · Y4=K6 · Y5=K4·K5b · 리셋 K7(LS3·K6) */
  PRAC.add({
    id: 'pn10', kind: 'pn', no: 10, cyl: DDS(),
    seq: ['A+', 'A-', 'B+', 'C+', 'C-', 'B-'],
    changes: [
      { k: '가', kind: 'timer', after: 'C+', sec: 3, t: 'T1' },
      { k: '나', kind: 'sol', cyl: 'A', to: 1 },
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '+', how: 'meterOut' },
      SUP('라')
    ],
    note: 'A 가 <b>혼자 한 번 왕복</b>한 뒤, B 가 나가 있는 동안 C 가 왕복하고 B 가 돌아온다. 가) 타이머는 C 전진이 끝난 뒤 <b>다음 동작(C-)</b>을 3초 늦춘다.',
    quiz: [
      { q: '10형 유지보수 가) 의 타이머 때문에 3초 늦게 시작하는 동작은?',
        ch: ['C- (C 후진)', 'B+ (B 전진)', 'A- (A 후진)', 'B- (B 후진)'],
        a: 0, ex: '「C 의 전진이 완료되면 3초 후에 다음 동작」 — 선도에서 C+ 다음 칸이 C- 다. LS6 와 K4 로 타이머를 켜고, K5 의 전환 조건을 타이머 a접점으로 바꾼다.' }
    ]
  });

  /* ── 11형 : A+ [B+ C+] C- B- A- (5스텝) ──
     스캔 : K3 = LS4·LS6 직렬 · 리셋 K6(LS1·K5) · 연속 K7 · Y1=K1·K5b · Y2=K5 · Y3=K2·K4b · Y4=K4 · Y5=K2·K3b */
  PRAC.add({
    id: 'pn11', kind: 'pn', no: 11, cyl: DDS(),
    seq: ['A+', 'B+C+', 'C-', 'B-', 'A-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS3', 'LS4'], to: '유도형' },
      { k: '나', kind: 'sol', cyl: 'A', to: 1 },
      HOLD('다'),
      { k: '라', kind: 'speed', cyl: 'B · C', dir: '-', how: 'meterOut' }
    ],
    note: '2→3 구간에서 <b>B 와 C 가 함께</b> 나간다 — 스텝 K2 하나가 Y3 · Y5 를 같이 켠다. 다음 스텝 K3 은 LS4 와 LS6 가 <b>모두</b> 눌려야 켜진다(직렬).',
    quiz: [
      { q: '11형에서 스텝 릴레이 <b>K3</b> 를 켜는 전환 조건은?',
        ch: ['LS4 와 LS6 직렬 — B · C 둘 다 전진 끝', 'LS4 와 LS6 병렬 — 둘 중 먼저 닿은 것', 'LS4 하나 — B 전진 끝', 'LS6 하나 — C 전진 끝'],
        a: 0, ex: 'B+ C+ 가 함께 움직이므로 둘 다 끝나야 다음 동작(C-)으로 간다. 하나만 보면 늦은 실린더가 아직 가는 중에 다음 스텝이 켜질 수 있다.' }
    ]
  });

  /* ── 12형 : A+ [A- B+] B- C+ C- (5스텝) ──
     스캔 : K3 = LS1·LS4 직렬 · 리셋 K6(LS5·K5) · Y1=K1·K2b · Y2=K2 · Y3=K2·K3b · Y4=K3 · Y5=K4·K5b */
  PRAC.add({
    id: 'pn12', kind: 'pn', no: 12, cyl: DDS(),
    seq: ['A+', 'A-B+', 'B-', 'C+', 'C-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '용량형' },
      { k: '나', kind: 'timer', after: 'A+', sec: 3, t: 'T1' },
      { k: '다', kind: 'speed', cyl: 'B', dir: '+', how: 'meterOut' },
      { k: '라', kind: 'pressure', cyl: 'C', dir: '+', mpa: 0.3 }
    ],
    note: '2→3 구간에서 <b>A 가 돌아오는 동시에 B 가 나간다</b> — 스텝 K2 가 Y2 · Y3 를 함께 켠다. ' +
          '(시험지 요구사항 표에 「기본/응용동작」이라고 적힌 곳이 있지만 연속동작 3사이클 문제와 같은 뜻이다.)',
    quiz: [
      { q: '12형 유지보수 나) 타이머를 넣으면, 2→3 구간에서 3초 늦게 시작하는 동작은?',
        ch: ['A- 와 B+ 둘 다', 'B+ 만', 'A- 만', 'B- 만'],
        a: 0, ex: 'A- 와 B+ 는 같은 스텝 K2 가 함께 켠다. 타이머가 K2 를 3초 늦게 켜므로 둘 다 늦는다.' }
    ]
  });

  /* ── 13형 : A+ B+ C+ B- C- A- (5형과 같은 선도) ── 스캔 : Y1=K1·K6b · Y2=K6 · Y3=K2·K4b · Y4=K3·K5b · 리셋 K7(LS1·K6) */
  PRAC.add({
    id: 'pn13', kind: 'pn', no: 13, cyl: DSS(),
    seq: ['A+', 'B+', 'C+', 'B-', 'C-', 'A-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '유도형' },
      { k: '나', kind: 'sol', cyl: 'B', to: 2 },
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '-', how: 'meterOut' },
      SUP('라')
    ],
    note: '선도는 <b>5형과 같다</b>. B · C 가 편측이라 출력 줄이 넷(Y1~Y4)뿐이다.',
    quiz: [
      { q: '13형 유지보수 나) 로 B 밸브를 양측으로 바꾸면, 새 후진 코일(Y5)은 어느 스텝 릴레이의 a접점으로 켜나?',
        ch: ['K4', 'K2', 'K5', 'K6'],
        a: 0, ex: 'B- 는 선도 4→5 구간 — 스텝 K4 가 맡는다. 그래서 새 후진 코일을 K4 a접점으로 켠다.' }
    ]
  });

  /* ── 14형 : A+ B+ C+ C- A- B- (6형과 같은 선도) ── 스캔 : Y1=K1·K5b · Y2=K5 · Y3=K2·K6b · Y4=K3·K4b · 리셋 K7(LS3·K6) */
  PRAC.add({
    id: 'pn14', kind: 'pn', no: 14, cyl: DSS(),
    seq: ['A+', 'B+', 'C+', 'C-', 'A-', 'B-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS3', 'LS4'], to: '유도형' },
      { k: '나', kind: 'sol', cyl: 'A', to: 1 },
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '+', how: 'meterOut' },
      { k: '라', kind: 'pressure', cyl: 'B', dir: '+', mpa: 0.3 }
    ],
    note: '선도는 <b>6형과 같다</b>(마지막이 B- 라 리셋 감지기는 LS3). B · C 는 편측.',
    quiz: [
      { q: '14형에서 A 를 편측 밸브로 바꾸면(유지보수 나), 전진 코일 Y1 은 <b>언제까지</b> 켜져 있어야 하나?',
        ch: ['A- 스텝 K5 가 켜질 때까지', 'B+ 스텝 K2 가 켜질 때까지', 'C- 스텝 K4 가 켜질 때까지', '리셋 릴레이 K7 이 켜질 때까지'],
        a: 0, ex: '이 예의 편측 밸브는 코일을 끊으면 후진 위치로 복귀한다. A 는 선도 5→6(K5)에서 돌아와야 하므로 Y1 을 K5 b접점으로 끊는다 — 원래 회로 그대로다.' }
    ]
  });

  /* ── 15형 : A+ B+ B- A- C+ C- (2형과 같은 선도) ── 스캔 : Y1=K1·K4b · Y2=K4 · Y3=K2·K3b · Y4=K5·K6b · 리셋 K7(LS5·K6) */
  PRAC.add({
    id: 'pn15', kind: 'pn', no: 15, cyl: DSS(),
    seq: ['A+', 'B+', 'B-', 'A-', 'C+', 'C-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '용량형' },
      { k: '나', kind: 'timer', after: 'A+', sec: 3, t: 'T1' },
      { k: '다', kind: 'interlock', ls: 'LS7', h: 'H1' },
      { k: '라', kind: 'speed', cyl: 'B · C', dir: '-', how: 'meterOut' }
    ],
    note: 'A 가 나간 동안 B 가 왕복하고, A 가 돌아온 뒤 C 가 왕복한다. B · C 는 편측.',
    quiz: [
      { q: '15형과 <b>변위단계선도가 같은</b> 형은?',
        ch: ['2형', '1형', '3형', '10형'],
        a: 0, ex: '15형은 A+ B+ B- A- C+ C- — 2형과 같다(1 · 3형은 A 가 맨 끝에 돌아오는 A+ B+ B- C+ C- A-).' }
    ]
  });

  /* ── 16형 : A+ C+ C- A- B+ B- ── 스캔 : Y1=K1·K4b · Y2=K5·K6b · Y3=K2·K3b · 리셋 K7(LS3·K6) */
  PRAC.add({
    id: 'pn16', kind: 'pn', no: 16, cyl: SSS(),
    seq: ['A+', 'C+', 'C-', 'A-', 'B+', 'B-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '유도형' },
      { k: '나', kind: 'sol', cyl: 'B', to: 2 },
      { k: '다', kind: 'speed', cyl: 'C', dir: '-', how: 'quick' },
      SUP('라')
    ],
    note: '밸브 셋이 <b>모두 편측</b> — 코일이 Y1 · Y2 · Y3 하나씩뿐이고 후진은 모두 스프링이 한다. ' +
          '순서도 B 보다 <b>C 가 먼저</b> 움직인다(A 가 나간 동안 C 왕복 → A 복귀 → B 왕복). 코일 번호가 다른 형과 다르니 회로도를 잘 볼 것(B = Y2, C = Y3).',
    quiz: [
      { q: '16형의 기본 출력 회로(유지보수 전)에는 솔레노이드 코일 줄이 몇 개인가?',
        ch: ['3개 — 전진 코일만', '6개 — 전진 · 후진 코일', '4개', '2개'],
        a: 0, ex: '편측 밸브 셋이라 코일이 Y1 · Y2 · Y3 뿐이다. 나) 로 B 를 양측으로 바꾸면 B 후진 코일 줄이 하나 늘어 4개가 된다.' }
    ]
  });

  /* ── 17형 : A+ B+ C+ C- B- A- (4형과 같은 선도) ── 스캔 : Y1=K1·K6b · Y2=K6 · Y3=K2·K5b · Y4=K3·K4b · 리셋 K7(LS1·K6) */
  PRAC.add({
    id: 'pn17', kind: 'pn', no: 17, cyl: DSS(),
    seq: ['A+', 'B+', 'C+', 'C-', 'B-', 'A-'],
    changes: [
      HOLD('가'),
      { k: '나', kind: 'sol', cyl: 'A', to: 1 },
      { k: '다', kind: 'speed', cyl: 'B · C', dir: '-', how: 'meterOut' },
      { k: '라', kind: 'pressure', cyl: 'C', dir: '+', mpa: 0.3 }
    ],
    note: '선도는 <b>4형과 같다</b>(나간 순서의 거꾸로 돌아옴). B · C 는 편측.',
    quiz: [
      { q: '17형과 <b>변위단계선도가 같은</b> 형은?',
        ch: ['4형', '5형', '6형', '7형'],
        a: 0, ex: '17형은 A+ B+ C+ C- B- A- — 4형과 같다. 5형은 B- 가 C- 보다 먼저, 6형은 B- 가 맨 끝, 7형은 A- B- C- 순서.' }
    ]
  });

  /* ── 18형 : A+ A- B+ [B- C+] C- (5스텝) ──
     스캔 : K5 = LS3·LS6 직렬 · 리셋 K6(LS5·K5) · 연속 K7 · Y1=K1·K2b · Y2=K2 · Y3=K3·K4b · Y4=K4·K5b · Y5=K5 */
  PRAC.add({
    id: 'pn18', kind: 'pn', no: 18, cyl: STD(),
    seq: ['A+', 'A-', 'B+', 'B-C+', 'C-'],
    changes: [
      { k: '가', kind: 'sensor', ls: ['LS1', 'LS2'], to: '용량형' },
      { k: '나', kind: 'sol', cyl: 'B', to: 2 },
      HOLD('다'),
      { k: '라', kind: 'speed', cyl: 'A', dir: '+', how: 'meterOut' }
    ],
    note: 'A · B · C 가 차례로 한 번씩 왕복하는데, 4→5 구간에서 <b>B 가 돌아오는 동시에 C 가 나간다</b>. ' +
          'B 는 편측이라 K4 가 켜지면 Y3 이 끊겨(스프링) 돌아가고, 같은 K4 가 Y4 를 켜 C 를 내보낸다.',
    quiz: [
      { q: '18형에서 스텝 릴레이 <b>K5</b> 를 켜는 전환 조건은?',
        ch: ['LS3 와 LS6 직렬 — B 후진 끝 · C 전진 끝', 'LS4 와 LS5 직렬 — B 전진 끝 · C 후진 끝', 'LS3 하나 — B 후진 끝', 'LS6 하나 — C 전진 끝'],
        a: 0, ex: '4→5 구간의 B- 와 C+ 가 둘 다 끝나야 다음 동작(C-)으로 간다. 그래서 B 후진 끝 LS3 와 C 전진 끝 LS6 를 직렬로.' }
    ]
  });
}());

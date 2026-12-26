// 코바늘 인형 도안 계산. 조각마다 공이나 원통 모양을 단별 코수로 바꾼다.
// 한 단에 6코씩 늘리고 줄이는 짧은뜨기 원형뜨기만 쓴다. 결과는 pattern.js의 조각과 같은 모양이다.
(function (root) {
  const DOLLS = { bear: '곰 인형', bunny: '토끼 인형', cat: '고양이 인형' };
  const TALL = [['12', '작게 12cm'], ['18', '보통 18cm'], ['26', '크게 26cm']];
  // 솜이 새지 않게 촘촘히 뜨는 기준. 표준 옷 게이지보다 가는 바늘을 쓴다. [코바늘 mm, 10cm 코수]
  const HOOK = { fingering: [2.5, 28], dk: [3, 22], worsted: [3.5, 18], bulky: [5, 13], super: [7, 9] };

  // counts: 단마다 코수. 겉에서 본 옆모습(profile)도 함께 만들어 그림과 영상에 쓴다.
  function piece(id, name, counts, o) {
    const p = { id, name, cast: counts[0], total: counts.length, rep: 1, copies: 1, ribRows: 0, topRib: 0, cables: [], motif: null, note: '', circular: true, crochet: true, tint: 0, counts, steps: [], ...o };
    p.rows = counts.map(n => ({ segs: [[0, n]], marks: [] }));
    p.x0 = 0; p.x1 = Math.max(...counts); p.sts = counts.reduce((a, n) => a + n, 0); p.byColor = { [p.tint]: p.sts }; p.last = [counts[counts.length - 1]];
    p.color = () => p.tint; p.stitch = () => 'x';
    if (p.copies > 1) p.note = `같은 것을 ${p.copies}개 떠요.`;
    return p;
  }
  const up = k => Array.from({ length: k }, (_, i) => 6 * (i + 1));
  const flat = (n, r) => Array(Math.max(0, r)).fill(n);
  // 지름이 d코, 높이가 h단인 달걀 모양. end까지 줄이고 end가 0이면 완전히 닫는다.
  function ball(k, h, end) {
    const a = 6 * k / Math.PI / 2, b = h / 2, half = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b))) / 2;
    const straight = Math.max(1, Math.round(half - 2 * k));
    const down = []; for (let m = k - 1; m >= Math.max(1, end); m--) down.push(6 * m);
    return [...up(k), ...flat(6 * k, straight), ...down];
  }
  function steps(p, close) {
    const c = p.counts; let r = 1;
    while (r <= c.length) {
      const n = c[r - 1], was = c[r - 2];
      if (r === 1) { p.steps.push({ from: 1, to: 1, one: 1, t: `실을 손가락에 감아 고리를 만들고 그 안에 짧은뜨기 ${n}코를 떠요. 실 끝을 당겨 고리를 조여요.` }); r++; continue; }
      if (n === was) {
        let e = r; while (e < c.length && c[e] === n) e++;
        p.steps.push({ from: r, to: e, one: 1, t: `늘리거나 줄이지 않고 한 코에 한 코씩 떠요. ${e > r ? '단마다' : '모두'} ${n}코예요.` }); r = e + 1; continue;
      }
      const m = Math.min(n, was) / 6;
      p.steps.push({ from: r, to: r, one: 1, t: (n > was ? (m === 1 ? '모든 코에 2코씩 떠요.' : `${m - 1}코 뜨고 다음 코에 2코 뜨기를 6번 반복해요.`) : (m === 1 ? '2코를 한 코로 모아 뜨기를 6번 해요.' : `${m - 1}코 뜨고 다음 2코를 한 코로 모으기를 6번 반복해요.`)) + ` 모두 ${n}코예요.` }); r++;
    }
    p.steps.push({ from: c.length, to: c.length, t: close });
    return p;
  }

  function make(o, YARNS) {
    const H = +o.tall || 18, [hook, st] = HOOK[o.yarn], base = YARNS[o.yarn], gs = o.gSt || st, gr = o.gRow || Math.round(gs * 1.05);
    const K = cm => Math.max(1, Math.round(cm * gs / 10 * Math.PI / 6)), R = cm => Math.max(1, Math.round(cm * gr / 10)), dia = n => n * 10 / gs / Math.PI;
    const kind = o.item, notes = [], finish = [], pieces = [];
    const kh = K(H * .5);
    if (kh < 5) throw new Error('이 실은 이 크기를 뜨기에 너무 굵어요. 더 가는 실이나 큰 크기를 골라 주세요.');
    const two = o.colors.length > 1 && kind !== 'cat', stuffClose = '솜을 조금 더 넣고, 실을 20cm 남겨 자른 뒤 남은 6코에 통과시켜 조여요.';
    const add = (id, name, counts, close, x = {}) => { const p = steps(piece(id, name, counts, x), close); p.dim = { w: dia(p.x1), h: x.h, rib: 0 }; pieces.push(p); return p; };
    const headC = ball(kh, R(H * .43), 0), eyeR = kh + Math.ceil((headC.length - 2 * kh + 1) / 2), gap = Math.max(4, Math.round(6 * kh * .13));
    add('head', '머리', headC, `눈을 달았는지 확인해요(${eyeR}단과 ${eyeR + 1}단 사이, ${gap}코 간격). ${stuffClose}`, { h: H * .43, ball: 1 });
    // 눈은 닫기 전에 달아야 해서, 줄이기 시작하는 단에 미리 알려 준다
    const dec = pieces[0].steps.find(s => s.from > kh && s.from === s.to && headC[s.from - 1] < headC[s.from - 2]); if (dec) dec.t += ` 닫히기 전에 눈을 ${eyeR}단과 ${eyeR + 1}단 사이에 ${gap}코 간격으로 달고, 줄이면서 솜을 채워요.`;
    const kb = Math.max(4, K(H * .42)), neck = Math.max(2, Math.round(kb * .55));
    add('body', '몸통', ball(kb, R(H * .44), neck), `솜을 단단히 채우고, 꿰맬 실을 40cm 남겨 잘라요. 위쪽 ${6 * neck}코는 닫지 않아요.`, { h: H * .44, ball: 1 });
    const ka = Math.max(1, K(H * .13)), kl = Math.max(2, K(H * .19));
    add('arm', '팔', [...up(ka), ...flat(6 * ka, R(H * .3) - ka)], '아래쪽 반만 솜을 넣고, 실을 25cm 남겨 잘라요. 위쪽은 납작하게 눌러요.', { copies: 2, h: H * .3 });
    add('leg', '다리', [...up(kl), ...flat(6 * kl, R(H * .2) - Math.floor(kl / 2))], '솜을 채우고, 실을 25cm 남겨 잘라요. 위쪽은 닫지 않아요.', { copies: 2, h: H * .22 });
    if (kind === 'bear') {
      const ke = Math.max(2, K(H * .16)); add('ear', '귀', [...up(ke), ...flat(6 * ke, Math.max(1, Math.round(ke * .6)))], '솜 없이 반으로 납작하게 눌러요. 실을 25cm 남겨 잘라요.', { copies: 2, h: H * .1 });
    } else if (kind === 'bunny') {
      const ke = Math.max(2, K(H * .12)); add('ear', '귀', [...up(ke), ...flat(6 * ke, R(H * .28) - ke)], '솜 없이 납작하게 눌러요. 실을 25cm 남겨 잘라요.', { copies: 2, h: H * .28 });
    } else {
      const ke = Math.max(3, K(H * .17)); add('ear', '귀', up(ke).flatMap((n, i) => i ? [n, n] : [n]), '솜 없이 세모로 납작하게 눌러요. 실을 25cm 남겨 잘라요.', { copies: 2, h: H * .13 });
    }
    if (kind === 'bear') add('muzzle', '주둥이', up(Math.max(2, Math.round(H * .085 * gr / 10))), '실을 30cm 남겨 잘라요. 가운데에 진한 실로 코와 입을 수놓아요.', { tint: two ? 1 : 0, h: 1, disc: 1 });
    if (kind === 'bunny') { const kt = Math.max(2, K(H * .12)); add('tail', '꼬리', ball(kt, R(H * .12), 0), stuffClose, { tint: two ? 1 : 0, h: H * .12, ball: 1 }); }
    if (kind === 'cat') add('tail', '꼬리', flat(6, R(H * .38)), '솜 없이 실을 25cm 남겨 잘라요.', { h: H * .38 });

    const head = pieces[0], body = pieces[1];
    finish.push(`몸통의 열린 ${6 * neck}코를 머리 아래 가운데에 대고 한 코씩 떠서 꿰매요. 다 닫히기 전에 목에 솜을 더 넣으면 고개가 처지지 않아요.`);
    if (kind === 'bear') finish.push('주둥이를 두 눈 사이 바로 아래에 대고 둘레를 꿰매요. 솜을 아주 조금 넣으면 볼록해져요.', `귀는 머리 양쪽 위, ${Math.max(2, Math.round(kh * .4))}단에서 ${Math.round(kh * .4) + Math.round(H * .16 * gr / 10)}단 사이쯤에 비스듬히 꿰매요.`);
    else finish.push('눈 사이 한 단 아래에 진한 실로 코와 입을 수놓아요.', kind === 'bunny' ? '귀는 아랫부분을 반으로 접어 머리 꼭대기 양쪽에 꿰매요.' : '귀는 머리 양쪽 위에 세모로 세워 꿰매고, 볼에 수염을 세 줄씩 수놓아요.');
    finish.push('팔은 목 바로 아래 양옆에, 다리는 몸통 아래 앞쪽에 앉은 모양이 되게 꿰매요.');
    if (kind !== 'bear') finish.push('꼬리는 몸통 뒤 아래쪽에 꿰매요. 앉혔을 때 받쳐 주는 자리면 좋아요.');
    finish.push('남은 실 끝은 인형 속으로 넣어 숨겨요.');
    notes.push('세 살이 안 된 아이에게 줄 때는 단추나 플라스틱 눈 대신 실로 눈을 수놓아 주세요.');
    if (o.yarn === 'super') notes.push('아주 굵은 실은 코 사이가 벌어지기 쉬워요. 처음이라면 중간 실이 편해요.');

    const w = 10 / gs, per = {}; let sts = 0;
    for (const p of pieces) { const n = p.sts * p.copies; per[p.tint] = (per[p.tint] || 0) + n; sts += n; }
    // 짧은뜨기 한 코에 드는 실은 코 너비의 7배쯤으로 어림하고 15% 여유를 더한다
    const L = 7 * w, yarn = Object.entries(per).map(([c, n]) => { const m = n * L * 1.15 / 100, g = m / base.m100 * 100; return { c: +c, m: Math.ceil(m / 5) * 5, g: Math.ceil(g / 5) * 5, balls: Math.ceil(g / 50) }; });
    const r1 = v => Math.round(v * 10) / 10, vol = 4.19 * ((H * .25) ** 2 * H * .215 + (H * .21) ** 2 * H * .22) * 1.25;
    const y = { ...base, needle: hook, rib: hook };
    return { doll: 1, pieces, finish, notes, yarn, sts, gs, gr, y, L, cab: 0, tex: 'stock', ctx: { stripe: 0, nColors: 1, nStripe: 2 },
      dims: [['앉은키', H], ['몸통 너비', r1(dia(body.x1))], ['머리 너비', r1(dia(head.x1))]],
      extra: [['솜', `약 ${Math.max(5, Math.ceil(vol * .03 / 5) * 5)}g`], ['인형 눈 2개', `${Math.max(5, Math.round(H * .45))}mm 단추도 돼요`], ['돗바늘', '조각을 이어 붙일 때 써요']] };
  }
  const api = { DOLLS, TALL, HOOK, make };
  if (typeof module !== 'undefined') module.exports = api; else root.KnitDoll = api;
})(this);

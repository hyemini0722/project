// 도안 계산 엔진. 화면과 분리되어 있어서 브라우저와 node 양쪽에서 쓸 수 있다.
// 좌표: x는 겉면에서 본 왼쪽→오른쪽, 단은 1부터. 홀수 단이 겉면 단, 코잡기는 단수에 넣지 않는다.
(function (root) {
  const DOLL = typeof module !== 'undefined' ? require('./doll.js') : root.KnitDoll; // 코바늘 인형
  // 게이지 범위와 바늘 굵기는 Craft Yarn Council 표준 안의 값. m100은 100g당 실 길이(대표값).
  const YARNS = {
    fingering: { name: '가는 실 (핑거링)', st: 28, row: 38, needle: 3, rib: 2.5, m100: 400, tip: '섬세하고 가볍지만 오래 걸려요.' },
    dk: { name: '중간보다 가는 실 (DK)', st: 22, row: 30, needle: 4, rib: 3.5, m100: 230, tip: '옷을 뜨기에 가장 무난해요.' },
    worsted: { name: '중간 실 (워스티드·아란)', st: 18, row: 25, needle: 5, rib: 4.5, m100: 190, tip: '도톰하고 빨리 떠져서 첫 옷으로 좋아요.' },
    bulky: { name: '굵은 실 (벌키)', st: 14, row: 20, needle: 6.5, rib: 6, m100: 120, tip: '금방 뜨지만 옷이 무거워져요.' },
    super: { name: '아주 굵은 실 (슈퍼벌키)', st: 10, row: 14, needle: 10, rib: 9, m100: 75, tip: '목도리나 모자에 잘 맞아요.' },
  };
  // 여성 44~88은 1981년 의류 치수 규격의 가슴둘레(55 = 85cm, 3cm 간격)
  const SIZES = {
    women: [['44', 82], ['55', 85], ['66', 88], ['77', 91], ['88', 94], ['99', 100]],
    men: [['90', 90], ['95', 95], ['100', 100], ['105', 105], ['110', 110]],
    kids: [['키 90', 53], ['키 100', 57], ['키 110', 61], ['키 120', 65], ['키 130', 68], ['키 140', 71.5], ['키 150', 76]],
  };
  // [가슴, 화장(목 뒤~손목), 기본 총장, 어깨너비, 위팔, 진동]
  const BODY = {
    women: [[73.5, 67, 57, 36.5, 25, 16], [83.5, 69, 58, 37.5, 26, 17], [94, 72, 58.5, 40, 28, 18.5], [104, 74, 59.5, 42.5, 30.5, 20], [114, 74.5, 60, 44.5, 34.5, 21], [124.5, 77, 60.5, 45.5, 39.5, 22]],
    men: [[89, 81.5, 60, 40, 30.5, 22], [99, 84, 64.5, 42.5, 33, 23.5], [109, 87, 67, 45, 38, 25], [119, 89.5, 71, 46, 39.5, 26], [129.5, 92, 73.5, 49.5, 42, 28]],
    kids: [[53, 45.5, 32.5, 23.5, 17.5, 10.5], [58.5, 49.5, 36, 25, 19, 12], [63.5, 52, 39, 26, 20.5, 12.5], [67, 56, 43, 27, 21.5, 14], [71, 61, 47, 28.5, 22, 15.5], [76, 66, 50, 30.5, 23, 16.5]],
  };
  const HEADS = [['아기', 45], ['유아', 49], ['어린이', 52], ['성인 여성', 55], ['성인 남성', 58]];
  const FLATS = { coaster: [11, 11], headband: [9, 46], scarf: [20, 170], blanket: [90, 110], cushion: [45, 45], bag: [32, 34], neck: [24, 58], shawl: [50, 180], legs: [30, 36], wrist: [18, 18], cup: [22, 9], cloth: [24, 24], pouch: [20, 28] };
  // 두 끝을 꿰매 통으로 만드는 소품은 늘어나는 무늬가 어울린다
  const TEXOF = { neck: 'rib2', legs: 'rib2', wrist: 'rib1', cup: 'rib2', cloth: 'garter', shawl: 'garter' };
  const KINDS = [['인형', ['bear', 'bunny', 'cat']], ['옷', ['sweater', 'cardigan', 'vest']], ['두르고 쓰는 것', ['hat', 'scarf', 'shawl', 'neck', 'headband', 'wrist', 'legs']], ['소품과 집', ['bag', 'pouch', 'cup', 'coaster', 'cloth', 'cushion', 'blanket']]];
  const NAMES = { ...DOLL.DOLLS, sweater: '스웨터', cardigan: '카디건', vest: '조끼', hat: '비니', scarf: '목도리', shawl: '큰 숄', neck: '넥워머', headband: '헤어밴드', wrist: '손목 토시', legs: '발토시', bag: '가방', pouch: '파우치', cup: '컵 옷', coaster: '컵받침', cloth: '행주', cushion: '쿠션 커버', blanket: '담요' };
  const ITEMS = Object.fromEntries(KINDS.flatMap(([, l]) => l.map(k => [k, NAMES[k]])));
  const TEX = { stock: '메리야스뜨기', garter: '가터뜨기', rib1: '1×1 고무뜨기', rib2: '2×2 고무뜨기', moss: '멍석뜨기' };
  const GARMENT = { sweater: 1, cardigan: 1, vest: 1 };

  const mod = (a, b) => ((a % b) + b) % b;
  const even = v => Math.max(2, 2 * Math.round(v / 2));
  function body(group, chest) {
    const t = BODY[group];
    let i = 0;
    while (i < t.length - 2 && chest > t[i + 1][0]) i++;
    const f = Math.max(0, Math.min(1, (chest - t[i][0]) / (t[i + 1][0] - t[i][0])));
    const v = t[i].map((a, k) => a + (t[i + 1][k] - a) * f);
    return { wrist: v[1], len: v[2], cross: v[3], arm: v[4], depth: v[5] };
  }
  // 고무단이 딱 떨어지는 코수로 맞춤
  function fit(n, tex) {
    if (tex === 'rib1' || tex === 'moss') return 2 * Math.round((n - 1) / 2) + 1;
    return 2 * Math.round(n / 2);
  }
  // n번을 pairs개의 두 단 묶음에 고르게 나눔. 반환: 간격(단) 목록
  function spread(n, pairs) {
    if (n <= 0) return [];
    const q = Math.floor(pairs / n), rem = pairs - q * n;
    return Array.from({ length: n }, (_, i) => 2 * (i < n - rem ? q : q + 1));
  }
  function gaps(list) {
    const o = [];
    for (const g of list) o.length && o[o.length - 1][0] === g ? o[o.length - 1][1]++ : o.push([g, 1]);
    return o.map(([g, n]) => `${g}단마다 ${n}번`).join(', ');
  }
  function ribText(n, t) {
    if (t === 'rib1') return n % 2 ? '겉뜨기 1, 안뜨기 1을 반복하고 마지막은 겉뜨기 1' : '겉뜨기 1, 안뜨기 1을 반복';
    const r = n % 4;
    return '겉뜨기 2, 안뜨기 2를 반복' + ['', '하고 마지막은 겉뜨기 1', '하고 마지막은 겉뜨기 2', '하고 마지막은 겉뜨기 2, 안뜨기 1'][r];
  }
  function texText(t) {
    return {
      stock: '홀수 단은 겉뜨기, 짝수 단은 안뜨기로 떠요',
      garter: '모든 단을 겉뜨기로 떠요',
      rib1: '1×1 고무뜨기 무늬를 이어서, 뒷면은 보이는 대로 떠요',
      rib2: '2×2 고무뜨기 무늬를 이어서, 뒷면은 보이는 대로 떠요',
      moss: '겉뜨기 1, 안뜨기 1을 매 단 엇갈리게 떠요',
    }[t];
  }
  // 옷과 비니의 끝단. ribT는 끝단에 쓰는 뜨개 모양이고, 접는 단과 말리는 단은 그만큼 더 길게 뜬다.
  const HEMS = { rib2: '겉 2, 안 2', rib1: '겉 1, 안 1', garter: '겉뜨기만', rev: '안뜨기가 보이게', moss: '엇갈린 겉안', roll: '그대로 말리게', fold: '접어서 꿰매기' };
  const hemOf = o => { const h = HEMS[o.hem] ? o.hem : o.tex === 'rib1' || o.tex === 'moss' ? 'rib1' : 'rib2'; return o.item === 'hat' && h === 'rib2' ? 'rib1' : h; };
  function hemText(h, y, n, rows, ring) {
    const at = `${h === 'roll' ? y.needle : y.rib}mm 바늘로 `;
    if (h === 'rib1' || h === 'rib2') return ring ? `1×1 고무뜨기를 ${rows}단 떠요. 원통뜨기라 늘 겉면만 보고 떠요.` : `${at}고무단을 ${rows}단 떠요. ${ribText(n, h)}, 뒷면은 보이는 대로 떠요.`;
    if (h === 'garter') return `${at}${rows}단 떠요. ${ring ? '홀수 단은 겉뜨기, 짝수 단은 안뜨기예요' : '앞뒤 모두 겉뜨기만 해요'}.`;
    if (h === 'rev') return `${at}${rows}단 떠요. ${ring ? '매 단 안뜨기만 해요' : '홀수 단은 안뜨기, 짝수 단은 겉뜨기예요'}.`;
    if (h === 'moss') return `${at}${rows}단 떠요. 겉뜨기 1, 안뜨기 1을 매 단 엇갈리게 떠요.`;
    const st = ring ? '겉뜨기만' : '메리야스뜨기를';
    if (h === 'roll') return `${at}${st} ${rows}단 떠요. 저절로 말리는 부분이라 말리는 만큼 더 길게 잡았어요.`;
    return `${at}${st} ${rows - 2}단 떠요. 안으로 접힐 부분이에요. ${rows - 1}단은 겉면에서 모두 안뜨기해 접히는 줄을 만들고, ${rows}단은 모두 ${ring ? '겉뜨기' : '안뜨기'}해요.`;
  }
  function texAt(t, x, row) {
    if (t === 'rev') return 'p';
    if (t === 'garter') return row % 2 ? 'k' : 'p';
    if (t === 'rib1') return mod(x, 2) ? 'p' : 'k';
    if (t === 'rib2') return mod(x, 4) < 2 ? 'k' : 'p';
    if (t === 'moss') return mod(x + row, 2) ? 'k' : 'p';
    return 'k';
  }

  class Piece {
    constructor(id, name, cast, total, o) {
      Object.assign(this, { id, name, cast, total, rep: 1, copies: 1, ribRows: 0, topRib: 0, border: 0, tex: 'stock', ribTex: 'rib2', steps: [], ops: {}, cables: [], motif: null, note: '' }, o);
    }
    op(row, f) { (this.ops[row] = this.ops[row] || []).push(f); return this; }
    // edge: 조각의 어느 가장자리에서 줄이는지. 덮어씌우기는 단이 시작되는 쪽에서만 할 수 있다.
    bo(row, seg, edge, k) {
      return this.op(row, s => { const g = s.segs[seg < 0 ? s.segs.length + seg : seg]; for (let i = 0; i < k; i++) s.marks.push([edge === 'R' ? --g[1] : g[0]++, 'bo']); });
    }
    dec(row, seg, edge) {
      return this.op(row, s => { const g = s.segs[seg < 0 ? s.segs.length + seg : seg]; if (edge === 'R') { g[1]--; s.marks.push([g[1] - 1, 'decR']); } else { g[0]++; s.marks.push([g[0], 'decL']); } });
    }
    inc(row) {
      return this.op(row, s => { const g = s.segs[0]; g[0]--; g[1]++; s.marks.push([g[0], 'inc'], [g[1] - 1, 'inc']); });
    }
    split(row, a, b) {
      return this.op(row, s => { const g = s.segs[0]; for (let x = a; x < b; x++) s.marks.push([x, 'bo']); s.segs = [[g[0], a], [b, g[1]]]; });
    }
    build(ctx) {
      const s = { segs: [[0, this.cast]], marks: [] };
      this.rows = [];
      let sts = 0; const byColor = {};
      let x0 = 0, x1 = this.cast;
      for (let r = 1; r <= this.total; r++) {
        s.marks = [];
        (this.ops[r] || []).forEach(f => f(s));
        const segs = s.segs.map(g => g.slice());
        for (const [a, b] of segs) {
          if (b <= a) throw new Error(`${this.name} ${r}단에서 코가 모자라요`);
          x0 = Math.min(x0, a); x1 = Math.max(x1, b);
          if (!ctx.stripe && !this.motif) { sts += b - a; byColor[0] = (byColor[0] || 0) + b - a; continue; }
          for (let x = a; x < b; x++) { sts++; const c = this.color(x, r, ctx); byColor[c] = (byColor[c] || 0) + 1; }
        }
        this.rows.push({ segs, marks: s.marks });
      }
      this.x0 = x0; this.x1 = x1; this.sts = sts; this.byColor = byColor;
      this.last = this.rows[this.total - 1].segs.map(g => g[1] - g[0]);
      return this;
    }
    isRib(r) { return r <= this.ribRows || r > this.total - this.topRib; }
    stitch(x, r) {
      if (this.isRib(r)) return this.ribTex === 'fold' ? (r === this.ribRows - 1 ? 'p' : 'k') : texAt(this.ribTex, x, r);
      if (this.border && (r <= this.border * 1.5 || r > this.total - this.border * 1.5 || x < this.border || x >= this.cast - this.border)) return texAt('garter', x, r);
      for (const c of this.cables) if (x >= c && x < c + 10) {
        const i = x - c; if (i < 2 || i > 7) return 'p';
        const k = mod(r - this.ribRows - 1, 8); return k === 4 ? (i < 5 ? 'cL' : 'cR') : 'k';
      }
      return texAt(this.tex, x, r);
    }
    color(x, r, ctx) {
      if (this.isRib(r)) return 0;
      const m = this.motif;
      if (m) { const h = m.rows.length, y = h - 1 - (r - m.row), i = x - m.x; if (y >= 0 && y < h && i >= 0 && i < m.rows[0].length) { const c = +m.rows[y][i]; if (c) return Math.min(c, ctx.nColors - 1); } }
      if (ctx.stripe) return Math.floor((r - this.ribRows - 1) / ctx.stripe) % ctx.nStripe;
      return 0;
    }
  }

  function make(o) {
    if (DOLL.DOLLS[o.item]) return DOLL.make(o, YARNS);
    const y = YARNS[o.yarn], gs = o.gSt || y.st, gr = o.gRow || y.row;
    const S = cm => cm * gs / 10, R = cm => even(cm * gr / 10);
    const cmS = n => n * 10 / gs, cmR = n => n * 10 / gr;
    const garment = !!GARMENT[o.item], notes = [], pieces = [], finish = [], dims = [];
    const ctx = { stripe: o.stripe ? R(o.stripeCm || 3) : 0, nColors: Math.max(1, o.colors.length), nStripe: Math.max(2, Math.min(o.stripeN || 2, o.colors.length)) };
    if (ctx.stripe && ctx.nColors < 2) ctx.stripe = 0;
    let tex = o.tex, cab = 0, extraSts = 0;
    const hem = garment || o.item === 'hat' ? hemOf(o) : '', ribT = garment ? (hem === 'rib1' || hem === 'moss' ? 'rib1' : 'rib2') : tex === 'rib1' || tex === 'moss' ? 'rib1' : 'rib2';
    const hemRows = n => ({ garter: R(3), moss: R(3), rev: R(2), roll: R(3), fold: Math.max(6, R(3)) }[hem] || n), hemEx = hem === 'roll' ? R(2) : hem === 'fold' ? hemRows() - 2 : 0;
    const onto = hem === 'roll' ? '이어서 ' : `${y.needle}mm 바늘로 바꿔 `, neckRib = hem === 'rib1' ? '1×1' : '2×2', foldTxt = w => `${w}의 안뜨기 줄을 따라 안쪽으로 접고, 코의 뒤쪽 실만 떠서 느슨하게 꿰매요.`;
    const r1 = v => Math.round(v * 10) / 10;

    if (o.motif) { const m = o.motif, h = Math.max(1, Math.round(m.length * gr / gs)); o = { ...o, motif: Array.from({ length: h }, (_, i) => m[Math.min(m.length - 1, Math.floor((i + 0.5) * m.length / h))]) }; }
    const motifOn = (p, bottom, center, room) => {
      if (!o.motif || ctx.nColors < 2) return;
      let m = o.motif; const w = m[0].length, h = m.length;
      if (w > p.cast - 4 || bottom < p.ribRows + 1 || h > room) { notes.push('배색 그림이 이 실 굵기에는 너무 커서 뺐어요. 더 가는 실을 고르면 들어가요.'); return; }
      p.motif = { rows: m, x: Math.floor(center - w / 2), row: bottom };
    };
    const stepsEnd = (p, where) => p.steps.push({ from: p.total, to: p.total, t: `${p.total}단까지 뜬 뒤 ${where}모든 코를 덮어씌워 마무리해요.` });
    const castStep = (p, needle) => p.steps.push({ from: 0, to: 0, t: `${needle}mm 바늘로 ${p.cast}코를 잡아요.` });

    if (garment) {
      const b = body(o.group, o.chest), kid = o.group === 'kids', k = kid ? 0.7 : 1;
      const ease = { slim: 4, regular: 10, loose: 20 }[o.fit] * k;
      const W0 = (o.chest + ease) / 2;
      const len = b.len + { crop: -10, regular: 0, long: 12 }[o.length] * k + (o.addLen || 0);
      const vest = o.item === 'vest', card = o.item === 'cardigan';
      const armD = b.depth + (vest ? 3 : { slim: 2.5, regular: 4, loose: 6 }[o.fit]) * k;
      let B = fit(S(W0), ribT); while (cmS(B) * 2 < o.chest + 2) B += 2;
      const rib = hemRows(R(kid ? 4 : 5)), T = R(len) + hemEx, armR = R(armD);
      // 목둘레 코수는 몸판과 홀짝을 맞춰 양 어깨가 같아지게 한다
      let neck = Math.round(S(b.cross * (kid ? 0.55 : 0.47))); if (mod(neck, 2) !== mod(B, 2)) neck++;
      const armStart = T - armR + 1;
      // 조끼 진동: 몸판 폭을 어깨너비까지 줄임
      let ah = 0, ahBo = 0, ahRows = 0;
      if (vest) {
        ah = Math.max(2, Math.round((B - S(b.cross - 1)) / 2));
        ahBo = Math.ceil(ah / 2); ahRows = 2 + 2 * (ah - ahBo);
        while (ahRows > armR * 0.4 && ahBo < ah) { ahBo++; ahRows -= 2; }
      }
      const armhole = (p, L, Rr) => {
        if (!vest) return;
        if (Rr) p.bo(armStart, -1, 'R', ahBo);
        if (L) p.bo(armStart + 1, 0, 'L', ahBo);
        for (let i = 0; i < ah - ahBo; i++) { if (Rr) p.dec(armStart + 2 + 2 * i, -1, 'R'); if (L) p.dec(armStart + 2 + 2 * i, 0, 'L'); }
      };
      const shoulder = (B - 2 * ah - neck) / 2;
      if (shoulder < 3) throw new Error('이 치수로는 어깨가 너무 좁아져요. 가슴둘레를 다시 확인해 주세요.');
      if (o.cables && !card && o.neck === 'round') { cab = Math.max(0, Math.min(o.cables, Math.floor((neck - 2) / 12))); if (cab < o.cables) notes.push(cab ? `이 실 굵기에서는 꽈배기가 ${cab}줄까지 들어가요.` : '이 실 굵기에서는 꽈배기를 넣을 자리가 없어서 뺐어요.'); }
      else if (o.cables) notes.push('꽈배기는 지금은 라운드넥 스웨터와 조끼, 네모난 소품에만 넣을 수 있어서 뺐어요.');

      const bodyText = (p, upTo) => {
        p.steps.push({ from: 1, to: rib, t: hemText(hem, y, p.cast, rib) });
        p.steps.push({ from: rib + 1, to: upTo, t: `${onto}${upTo}단까지 곧게 떠요. ${texText(tex)}.${p.ex || ''}` });
      };
      const armText = p => {
        if (vest) {
          const one = p.half ? '진동 쪽에서' : '양쪽에서';
          p.steps.push({ from: armStart, to: armStart + 1, t: `진동 시작. ${p.half ? `진동 쪽 단이 시작될 때 ${ahBo}코를 덮어씌워요.` : `${armStart}단과 ${armStart + 1}단이 시작될 때 각각 ${ahBo}코씩 덮어씌워요.`}` });
          if (ah > ahBo) p.steps.push({ from: armStart + 2, to: armStart + 1 + 2 * (ah - ahBo), t: `${one} 겉면 단마다 1코씩 ${ah - ahBo}번 줄여요.` });
        }
      };
      // 라운드 목둘레: 가운데를 덮어씌우고 양쪽을 두 단마다 줄임
      const round = (n, dRows, max) => {
        let side = Math.min(Math.round(n * max), dRows - 2), two = Math.floor(side / 4), one = side - 2 * two;
        while (two + one > dRows / 2 - 1 && one >= 2) { two++; one -= 2; }
        return { side, two, one };
      };
      const shapeTxt = q => [q.two && `2코씩 ${q.two}번 덮어씌우고`, q.one && `1코씩 ${q.one}번 줄여요`].filter(Boolean).join(', ').replace(/덮어씌우고$/, '덮어씌워요');

      const mkBody = (id, name, front) => {
        const p = new Piece(id, name, B, T, { ribRows: rib, ribTex: hem, hemEx, tex });
        const v = front && o.neck === 'v';
        let d = R(front ? (v ? (kid ? 13 : 18) : (kid ? 5.5 : 7.5)) : 2);
        if (!front) d = Math.max(4, d);
        if (v) d = Math.max(d, even(neck) + 2);
        const n0 = T - d + 1;
        let add = 0;
        if (front && cab) {
          add = 2 * cab; const c0 = Math.floor(B / 2), pitch = 12, start = c0 - Math.floor((cab * 10 + (cab - 1) * 2) / 2);
          for (let i = 0; i < cab; i++) p.cables.push(start + i * pitch);
          p.op(rib + 1, s => { s.segs[0][0] -= cab; s.segs[0][1] += cab; });
          p.ex = ` 첫 단에서 가운데 부분에 고르게 ${add}코를 늘려 ${B + add}코로 만들고(꽈배기가 당기는 만큼), 꽈배기 ${cab}줄은 도안 그림의 자리대로 8단마다 한 번 꼬아요.`;
        }
        armhole(p, 1, 1);
        const L = ah + shoulder - (add / 2), Rx = L + neck + add;
        let shape;
        if (v) {
          const n = Math.floor(neck / 2), g = spread(n, d / 2 - 1);
          p.split(n0, L + n, Rx - n);
          let r = n0; for (const q of g) { r += q; p.dec(r, 0, 'R').dec(r, 1, 'L'); }
          shape = `${neck % 2 ? '가운데 1코를 쉼코로 두고' : '가운데에서'} 양쪽으로 나눠, 목 쪽에서 1코씩 ${gaps(g)} 줄여요.`;
        } else {
          const q = round(neck, d, front ? 0.32 : 0.12);
          p.split(n0, L + q.side, Rx - q.side);
          let r = n0;
          for (let i = 0; i < q.two; i++) { r += 2; p.bo(r, 0, 'R', 2).bo(r + 1, 1, 'L', 2); }
          for (let i = 0; i < q.one; i++) { r += 2; p.dec(r, 0, 'R').dec(r, 1, 'L'); }
          shape = `가운데 ${neck + add - 2 * q.side}코를 덮어씌우고 양쪽으로 나눠요. 목 쪽에서 두 단마다 ${shapeTxt(q)}.`;
        }
        castStep(p, hem === 'roll' ? y.needle : y.rib);
        const until = vest ? Math.min(armStart, n0) - 1 : n0 - 1, both = vest && n0 < armStart + ahRows;
        bodyText(p, until);
        if (!vest && armStart <= until) p.steps[p.steps.length - 1].t += ` ${armStart}단 양 끝에 실로 표시해 두면 나중에 소매 달 자리가 돼요.`;
        else if (!vest) p.markLate = 1;
        if (vest) { armText(p); const f = armStart + ahRows; if (f <= n0 - 1) p.steps.push({ from: f, to: n0 - 1, t: `${n0 - 1}단까지 곧게 떠요.` }); }
        p.steps.push({ from: n0, to: T, t: `목둘레${both ? ' (진동과 동시에 진행)' : ''}. ${shape} 반대쪽 어깨는 새 실을 걸어 대칭으로 떠요.${p.markLate ? ` 도중에 ${armStart}단 양 끝에 실로 표시해 두세요(소매 달 자리).` : ''}` });
        if (both) p.steps.sort((a, b) => a.from - b.from);
        stepsEnd(p, `양 어깨 ${shoulder}코씩, `);
        p.n0 = n0; p.neckD = d; p.arm = armStart;
        p.dim = { w: cmS(B), h: cmR(T - hemEx), rib: cmR(rib - hemEx), neck: cmS(neck), nd: cmR(d), arm: cmR(armR), sh: cmS(shoulder) };
        return p;
      };
      const back = mkBody('back', '뒤판', false); back.cables = [];
      let front, bandN = 0;
      if (!card) {
        front = mkBody('front', '앞판', true);
        if (o.motif) { const h = o.motif.length, bottom = Math.max(rib + 3, front.n0 - R(4) - h); motifOn(front, bottom, front.cast / 2, front.n0 - 1 - bottom); if (cab && front.motif) { front.motif = null; notes.push('꽈배기와 배색 그림이 겹쳐서 꽈배기만 넣었어요.'); } }
        pieces.push(front, back);
      } else {
        if (o.motif) notes.push('카디건은 앞이 갈라져서 배색 그림은 넣지 않았어요.');
        const bandCm = kid ? 2.5 : 3; let band = Math.round(S(bandCm)); if (mod(band, 2) !== mod(neck, 2)) band++;
        const fn = (neck - band) / 2, F = shoulder + fn, v = o.neck === 'v';
        let d = R(v ? (kid ? 13 : 18) : (kid ? 5.5 : 7.5)); if (v) d = Math.max(d, 2 * fn + 2);
        const n0 = T - d + 1;
        const mk = (id, name, edge) => { // edge: 여밈이 있는 쪽
          const p = new Piece(id, name, F, T, { ribRows: rib, ribTex: hem, hemEx, tex, half: edge });
          let txt;
          if (v) { const g = spread(fn, d / 2 - 1); let r = n0; for (const q of g) { r += q; p.dec(r, 0, edge); } txt = `여밈 쪽에서 1코씩 ${gaps(g)} 줄여요.`; }
          else {
            const q = round(fn, d, 0.62), off = edge === 'R' ? 0 : 1; p.bo(n0 + off, 0, edge, fn - q.side);
            let r = n0; for (let i = 0; i < q.two; i++) { r += 2; p.bo(r + off, 0, edge, 2); } for (let i = 0; i < q.one; i++) { r += 2; p.dec(r, 0, edge); }
            txt = `여밈 쪽 단이 시작될 때 ${fn - q.side}코를 덮어씌워요(${n0 + off}단). 이어서 두 단마다 ${shapeTxt(q)}.`;
          }
          castStep(p, hem === 'roll' ? y.needle : y.rib); bodyText(p, n0 - 1);
          p.steps[p.steps.length - 1].t += ` ${armStart}단에서 옆선 쪽 끝에 실로 표시해 두세요(소매 달 자리).`;
          p.steps.push({ from: n0, to: T, t: '목둘레. ' + txt }); stepsEnd(p, `어깨 ${shoulder}코, `);
          p.n0 = n0; p.dim = { w: cmS(F), h: cmR(T - hemEx), rib: cmR(rib - hemEx), nd: cmR(d), arm: cmR(armR), sh: cmS(shoulder) };
          return p;
        };
        // 겉면에서 볼 때 여밈이 오른쪽이면 입었을 때 오른쪽 앞판
        pieces.push(back, mk('fr', '오른쪽 앞판', 'R'), mk('fl', '왼쪽 앞판', 'L'));
        bandN = fit(((v ? n0 : n0 - 1) - hemEx) * 0.75, 'rib2'); front = pieces[1];
      }
      if (!vest) {
        const full = Math.max(8, b.wrist - W0 / 2 + (o.addSleeve || 0)), sl = full * { long: 1, three: 0.68, short: 0.32 }[o.sleeve];
        const cuff = hemRows(R(o.sleeve === 'short' ? 2.5 : kid ? 4 : 5)), sT = Math.max(R(sl) + hemEx, cuff + 6);
        const top = 2 * Math.round(S(cmR(armR)));
        let c = o.sleeve === 'long' ? b.arm * 0.6 + 5 * k : o.sleeve === 'three' ? b.arm + 3 * k : cmS(top) * 0.88;
        let C = fit(S(c), ribT); while (C > top) C -= 2;
        const pairs = (sT - cuff) / 2 - 1; let n = Math.min(Math.round((top - C) / 2), pairs);
        const p = new Piece('sleeve', '소매', C, sT, { ribRows: cuff, ribTex: hem, hemEx, tex, copies: 2 });
        const g = spread(n, pairs); let r = cuff - 1; for (const q of g) { r += q; p.inc(r); }
        const firstInc = cuff - 1 + (g[0] || 0);
        castStep(p, hem === 'roll' ? y.needle : y.rib);
        p.steps.push({ from: 1, to: cuff, t: hemText(hem, y, C, cuff) });
        p.steps.push({ from: cuff + 1, to: sT, t: `${hem === 'roll' ? '이어서' : `${y.needle}mm 바늘로 바꿔`} 떠요. ${texText(tex)}. ` + (n ? `${firstInc}단에서 첫 코늘림을 하고, 양 끝에서 1코씩 모두 ${n}번 늘려요. 간격은 ${gaps(g)}, 늘린 뒤에는 ${C + 2 * n}코예요.` : '늘림 없이 곧게 떠요.') });
        stepsEnd(p, '느슨하게 '); p.note = '같은 것을 2장 떠요.';
        p.dim = { w: cmS(C + 2 * n), h: cmR(sT - hemEx), rib: cmR(cuff - hemEx), cuff: cmS(C) };
        pieces.push(p);
      }
      const nd = front.n0 ? T - front.n0 + 1 : 0;
      const neckN = 4 * Math.round((neck + nd * 0.75 * 2 + (card ? 0 : o.neck === 'v' ? 0 : neck * 0.3)) / 4) + (card ? 2 : 0);
      finish.push('모든 조각을 치수에 맞춰 핀으로 고정하고 물을 뿌리거나 스팀을 쐬어 말려요(블로킹).');
      finish.push('앞판과 뒤판의 어깨를 겉면끼리 맞대고 꿰매요.');
      if (hem === 'fold' && card) finish.push(foldTxt('밑단') + ' 앞단은 접은 두 겹에서 함께 주워요.');
      if (card && o.neck === 'v') {
        const total = 2 * bandN + even(neck);
        finish.push(`${y.rib}mm 줄바늘로 오른쪽 앞단, 뒷목, 왼쪽 앞단을 따라 약 ${4 * Math.round(total / 4) + 2}코를 이어 줍고 ${neckRib} 고무뜨기를 ${R(3)}단 떠서 마무리해요. 폭 가운데 단에서 한쪽에 단춧구멍 5개를 고르게 내요.`);
        extraSts += total * R(3);
      } else {
        finish.push(`${y.rib}mm 줄바늘로 목둘레에서 약 ${neckN}코를 주워 ${neckRib} 고무뜨기를 ${R(2.5)}단 뜨고, 머리가 들어가도록 느슨하게 덮어씌워요.${o.neck === 'v' && !card ? ' V 끝점에서는 겉면 단마다 가운데 3코를 1코로 모아 떠요.' : ''}`);
        extraSts += neckN * R(2.5);
        if (card) { finish.push(`앞단마다 ${y.rib}mm 바늘로 약 ${bandN}코씩 주워(4단에서 3코꼴) ${neckRib} 고무뜨기를 ${R(kid ? 2.5 : 3)}단 떠요. 한쪽에는 가운데 단에서 단춧구멍 ${kid ? 5 : 6}개를 고르게 내요.`); extraSts += 2 * bandN * R(3); }
      }
      if (vest) { const a = 4 * Math.round((2 * armR * 0.75 + 2 * ahBo) / 4); finish.push('옆선을 꿰매요.', `진동마다 ${y.rib}mm 줄바늘로 약 ${a}코를 주워 ${neckRib} 고무뜨기를 ${R(2.5)}단 뜨고 덮어씌워요.`); extraSts += 2 * a * R(2.5); }
      else finish.push('소매 윗변의 가운데를 어깨선에 맞추고, 표시해 둔 두 자리 사이에 꿰매 달아요.', '소매 옆선부터 몸판 옆선까지 한 번에 꿰매요.');
      if (hem === 'fold') finish.push(foldTxt(card ? '소매 끝' : vest ? '밑단' : '밑단과 소매 끝'));
      finish.push('남은 실 끝을 안쪽으로 숨겨요.');
      dims.push(['가슴둘레', card ? r1(cmS(2 * B)) : r1(cmS(2 * B))], ['총장', r1(cmR(T - hemEx))]);
      if (!vest) { const s = pieces[pieces.length - 1]; dims.push(['화장', r1(cmS(B) / 2 + s.dim.h)], ['소매통', r1(s.dim.w)]); } else dims.push(['어깨너비', r1(cmS(B - 2 * ah))], ['진동', r1(cmR(armR))]);
    } else if (o.item === 'hat') {
      if (o.motif) notes.push('비니는 위로 갈수록 좁아져서 배색 그림은 넣지 않았어요.');
      if (o.cables) notes.push('비니에는 꽈배기를 아직 넣을 수 없어서 뺐어요.');
      const want = S(o.head * 0.9); let best = [1e9];
      for (let w = 6; w <= 10; w++) { let s = Math.max(4, 2 * Math.round(want / w / 2)); const e = Math.abs(w * s - want) + Math.abs(w - 8) * 0.1; if (e < best[0]) best = [e, w, s]; }
      const [, w, s] = best, crown = 2 * (s - 1), H = R(o.head * 0.38), rib = hemRows(R(o.head * 0.1)), T = Math.max(H + hemEx, rib + crown + 4), c0 = T - crown + 1;
      if (tex === 'rib2') { tex = 'rib1'; notes.push('비니는 1×1 고무뜨기로 바꿨어요. 정수리를 나누는 코수에 딱 맞아요.'); }
      const p = new Piece('hat', `비니 (${w}등분 중 한 칸)`, s, T, { ribRows: rib, ribTex: hem, hemEx, tex, rep: w, circular: true });
      for (let i = 0; i < s - 1; i++) p.dec(c0 + 2 * i, 0, 'L');
      const tx = { stock: '매 단 겉뜨기만', garter: '홀수 단은 겉뜨기, 짝수 단은 안뜨기', rib1: '1×1 고무뜨기 그대로', moss: '겉뜨기 1, 안뜨기 1을 매 단 엇갈리게' }[tex];
      p.steps.push({ from: 0, to: 0, t: `${hem === 'roll' ? y.needle : y.rib}mm 40cm 줄바늘로 ${w * s}코를 잡아 꼬이지 않게 원형으로 이어요. ${s}코마다 마커를 걸면 ${w}칸이 돼요.` },
        { from: 1, to: rib, t: hemText(hem, y, w * s, rib, 1) },
        { from: rib + 1, to: c0 - 1, t: `${onto}${c0 - 1}단까지 떠요. ${tx} 떠요.` },
        { from: c0, to: T, t: `정수리. ${c0}단부터 두 단마다, 각 칸의 마지막 2코를 겉뜨기로 모아 떠요. 한 번에 ${w}코씩 모두 ${s - 1}번 줄어 ${w}코가 남아요. 코가 적어지면 장갑바늘로 바꿔요.` },
        { from: T, to: T, t: `실을 20cm 남기고 잘라 남은 ${w}코에 두 번 통과시켜 꽉 조여요.` });
      p.dim = { w: cmS(w * s), h: cmR(T - hemEx), rib: cmR(rib - hemEx) }; pieces.push(p);
      if (hem === 'fold') finish.push(foldTxt('끝단'));
      finish.push('실 끝을 안쪽으로 숨기고, 가볍게 물에 적셔 모양을 잡아 말려요.');
      dims.push(['둘레 (늘어나기 전)', r1(cmS(w * s))], ['높이', r1(cmR(T - hemEx))]);
    } else {
      let [w, h] = [o.w, o.h]; const it = o.item;
      if (it === 'cushion') { w -= 2; h -= 2; }
      const border = tex === 'stock' && (it === 'scarf' || it === 'blanket' || it === 'coaster' || it === 'shawl' || it === 'cloth') ? Math.max(3, Math.round(S(2))) : 0;
      let n = fit(S(w), tex === 'stock' ? 'rib2' : tex); const T = R(h);
      if (n < 6) throw new Error('폭이 너무 좁아요.');
      if (o.cables) { cab = Math.max(0, Math.min(o.cables, Math.floor((n - 2 * border + 2) / 12))); if (cab < o.cables) notes.push(cab ? `이 폭에서는 꽈배기가 ${cab}줄까지 들어가요.` : '이 폭에는 꽈배기를 넣을 자리가 없어서 뺐어요.'); n += 2 * cab; }
      const top = it === 'bag' ? R(3) : 0;
      const p = new Piece('panel', { cushion: '앞면과 뒷면', bag: '가방 몸판', legs: '발토시', wrist: '손목 토시' }[it] || ITEMS[it], n, T, { tex, border, topRib: top, ribTex: ribT, copies: /^(cushion|bag|legs|wrist)$/.test(it) ? 2 : 1 });
      if (cab) { const st = Math.round((n - (cab * 10 + (cab - 1) * 2)) / 2); for (let i = 0; i < cab; i++) p.cables.push(st + i * 12); }
      if (o.motif && !cab) { const mh = o.motif.length, long = it === 'scarf' || it === 'shawl', bottom = long ? R(6) + 1 : Math.max(3, Math.round((T - top - mh) / 2)); motifOn(p, bottom, n / 2, T - top - bottom); }
      castStep(p, y.needle);
      const bt = border ? ` 처음과 마지막 ${Math.floor(border * 1.5)}단, 양 끝 ${border}코는 말리지 않게 늘 겉뜨기(가터뜨기)로 떠요.` : '';
      p.steps.push({ from: 1, to: T - top, t: `${T - top}단까지 곧게 떠요. ${texText(tex)}.${bt}${cab ? ` 꽈배기 ${cab}줄은 도안 그림의 자리대로 8단마다 한 번 꼬아요.` : ''}` });
      if (top) p.steps.push({ from: T - top + 1, to: T, t: `${y.rib}mm 바늘로 바꿔 입구 고무단을 ${top}단 떠요. ${ribText(n, ribT)}.` });
      stepsEnd(p, ''); if (p.copies > 1) p.note = '같은 것을 2장 떠요.' + (p.motif ? ' 배색 그림은 앞면 한 장에만 넣어도 돼요.' : '');
      p.dim = { w: cmS(n - 2 * cab), h: cmR(T), rib: cmR(top) }; pieces.push(p);
      if (it === 'bag') {
        const c = fit(S(4), 'rib1'), sT = R(55), s = new Piece('strap', '손잡이', c, sT, { tex: 'garter', copies: 2, plain: 1 });
        castStep(s, y.rib); s.steps.push({ from: 1, to: sT, t: `모든 단을 겉뜨기로 ${sT}단 떠요.` }); stepsEnd(s, ''); s.note = '같은 것을 2장 떠요.'; s.dim = { w: cmS(c), h: cmR(sT), rib: 0 }; pieces.push(s);
        finish.push('몸판 2장을 겉면끼리 맞대고 옆선과 바닥을 꿰맨 뒤 뒤집어요.', '손잡이 끝을 입구 안쪽에 3cm쯤 겹쳐 단단히 꿰매요.', '늘어나지 않게 안감 천을 덧대면 오래 써요.');
      } else if (it === 'cushion') finish.push('2장을 겉면끼리 맞대고 세 변을 꿰매 뒤집어요.', '솜을 넣고 남은 한 변을 꿰매거나 지퍼를 달아요.');
      else if (it === 'neck') finish.push('짧은 두 변을 맞대고 꿰매 고리로 만들어요.', '실 끝을 안쪽으로 숨겨요. 이음선은 목 뒤로 가게 둘러요.');
      else if (it === 'legs') finish.push('길이대로 반 접어 옆선을 꿰매 통으로 만들어요.', '같은 방법으로 하나 더 만들어요. 실 끝은 안쪽으로 숨겨요.');
      else if (it === 'wrist') { const a = Math.round(h * 0.5), b = Math.min(5, Math.round(h * 0.25)); finish.push(`길이대로 반 접어요. 손목 쪽에서 ${a}cm를 꿰매고, 엄지가 나올 자리 ${b}cm를 비운 뒤 나머지를 꿰매요.`, '반대쪽 손도 같은 방법으로 만들어요. 실 끝은 안쪽으로 숨겨요.'); }
      else if (it === 'cup') finish.push('컵에 둘러 살짝 당겨지는지 보고, 짧은 두 변을 꿰매 고리로 만들어요.', '실 끝을 안쪽으로 숨겨요. 손잡이가 있는 컵이면 손잡이 자리를 남기고 위아래만 꿰매요.');
      else if (it === 'pouch') finish.push('겉면이 안으로 가게 길이를 반 접어 양 옆선을 꿰매고 뒤집어요.', '입구에 지퍼를 달거나 단추와 고리를 달아요.', '작은 물건을 넣을 거면 안감 천을 덧대요.');
      else if (it === 'headband') finish.push('짧은 두 변을 맞대고 꿰매 고리로 만들어요.', '실 끝을 안쪽으로 숨겨요.');
      else finish.push('실 끝을 안쪽으로 숨겨요.', '물에 적셔 치수대로 펴서 말려요(블로킹).');
      dims.push(['폭', r1(p.dim.w)], ['길이', r1(p.dim.h)]);
    }

    for (const p of pieces) {
      const at = r => p.steps.find(s => r >= s.from && r <= s.to && s.to > s.from), m = p.motif;
      if (ctx.stripe && !p.plain) at(p.ribRows + 1).t += ` 줄무늬는 여기서부터 ${ctx.stripe}단마다 ${ctx.nStripe > 2 ? '바탕색, 배색 1, 배색 2 순서로' : '바탕색과 배색 1을 번갈아'} 떠요.`;
      if (m) at(m.row).t += ` 배색 그림은 ${m.row}~${m.row + m.rows.length - 1}단이고, 겉면에서 볼 때 오른쪽 끝에서 ${p.cast - m.x - m.rows[0].length + 1}번째 코부터 ${m.rows[0].length}코 너비예요. 도안 그림의 색대로 떠요.`;
    }
    pieces.forEach(p => p.build(p.plain ? { stripe: 0, nColors: 1 } : ctx));
    // 한 코에 드는 실 길이(cm) = √(20 / 1㎠당 코·단 수). 편물 기하의 근사식.
    const L = Math.sqrt(20 / (gs * gr / 100)), f = (tex === 'stock' ? 1 : 1.1) * (cab ? 1.08 : 1) * 1.15;
    const per = {}; let sts = extraSts; per[0] = extraSts;
    for (const p of pieces) for (const c in p.byColor) { const n = p.byColor[c] * p.copies * p.rep; per[c] = (per[c] || 0) + n; sts += n; }
    const yarn = Object.entries(per).filter(([, n]) => n).map(([c, n]) => { const m = n * L * f / 100, g = m / y.m100 * 100; return { c: +c, m: Math.ceil(m / 5) * 5, g: Math.ceil(g / 5) * 5, balls: Math.ceil(g / 50) }; });
    if (tex === 'stock' && o.item === 'bag') notes.push('가방은 촘촘해야 덜 늘어나요. 표보다 한 호수 가는 바늘로 게이지를 다시 재 보세요.');
    return { pieces, finish, dims, notes, yarn, sts, gs, gr, y, L, ctx, cab, tex };
  }
  // 남은 실로 뜰 수 있는 것 찾기. stash: [{ color, yarn, g }]
  // 굵기가 같은 실끼리만 섞고, 색마다 필요한 양이 가진 양을 넘지 않는 것만 고른다.
  function fromStash(stash) {
    const ok = [], near = [], base = { neck: 'round', fit: 'regular', length: 'regular', sleeve: 'long', cables: 0, motif: null, stripeCm: 3 };
    const PLANS = [
      { item: 'sweater', group: 'women', size: '55', chest: 85, tex: 'stock', label: '스웨터 55' },
      { item: 'vest', group: 'women', size: '55', chest: 85, tex: 'stock', label: '조끼 55' },
      { item: 'sweater', group: 'kids', size: '키 100', chest: 57, tex: 'stock', label: '어린이 스웨터 키 100' },
      { item: 'vest', group: 'kids', size: '키 100', chest: 57, tex: 'stock', label: '어린이 조끼 키 100' },
      { item: 'cushion', w: 45, h: 45, tex: 'stock', label: '쿠션 커버 45cm' },
      { item: 'bag', w: 32, h: 34, tex: 'moss', label: '가방' },
      { item: 'scarf', w: 20, tex: 'garter', label: '목도리', hs: [180, 160, 140, 120, 100] },
      { item: 'hat', head: 55, tex: 'stock', label: '성인 비니' },
      { item: 'hat', head: 49, tex: 'stock', label: '유아 비니' },
      { item: 'shawl', w: 50, h: 180, tex: 'garter', label: '큰 숄' },
      { item: 'bear', tall: 26, label: '곰 인형 26cm' },
      { item: 'bunny', tall: 18, label: '토끼 인형 18cm' },
      { item: 'bear', tall: 18, label: '곰 인형 18cm' },
      { item: 'cat', tall: 18, label: '고양이 인형 18cm' },
      { item: 'bear', tall: 12, label: '곰 인형 12cm' },
      { item: 'legs', w: 30, h: 36, tex: 'rib2', label: '발토시' },
      { item: 'neck', w: 24, h: 58, tex: 'rib2', label: '넥워머' },
      { item: 'wrist', w: 18, h: 18, tex: 'rib1', label: '손목 토시' },
      { item: 'cloth', w: 24, h: 24, tex: 'garter', label: '행주' },
      { item: 'cup', w: 22, h: 9, tex: 'rib2', label: '컵 옷' },
      { item: 'headband', w: 9, h: 46, tex: 'rib1', label: '헤어밴드' },
      { item: 'coaster', w: 11, h: 11, tex: 'garter', label: '컵받침' },
    ];
    for (const yarn in YARNS) {
      const own = stash.filter(s => s.yarn === yarn && s.g > 0).sort((a, b) => b.g - a.g).slice(0, 3); if (!own.length) continue;
      const have = own.map(s => s.g * YARNS[yarn].m100 / 100), total = own.reduce((a, s) => a + s.g, 0);
      for (const p of PLANS) {
        let hit = null, miss = null;
        for (const h of p.hs || [p.h]) for (let n = 1; n <= own.length && !hit; n++) {
          // 많이 남은 실을 바탕색으로
          const o = { ...base, ...p, h, yarn, colors: own.slice(0, n).map(s => s.color), stripe: n > 1, stripeN: n }; let r; try { r = make(o); } catch (e) { continue; }
          if (r.yarn.length < n) continue;
          const lack = r.yarn.reduce((a, q) => a + Math.max(0, q.m - have[q.c]), 0) / YARNS[yarn].m100 * 100, need = r.yarn.reduce((a, q) => a + q.m, 0) / YARNS[yarn].m100 * 100;
          const c = { plan: o, label: p.hs ? `${p.label} ${h}cm` : p.label, yarn, n, need: Math.ceil(need), lack: Math.ceil(lack / 5) * 5, total };
          if (!lack) hit = c; else if (!miss || lack < miss.lack) miss = c;
        }
        if (hit) ok.push(hit); else if (miss && miss.lack <= Math.max(30, miss.need * 0.35)) near.push(miss);
      }
    }
    ok.sort((a, b) => b.need - a.need); near.sort((a, b) => a.lack - b.lack);
    return { ok, near };
  }
  const api = { fromStash, KINDS, TEXOF, DOLLS: DOLL.DOLLS, TALL: DOLL.TALL, YARNS, SIZES, BODY, HEADS, FLATS, ITEMS, TEX, HEMS, hemOf, GARMENT, make, spread, body };
  if (typeof module !== 'undefined') module.exports = api; else root.Knit = api;
})(this);

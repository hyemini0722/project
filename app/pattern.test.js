// node pattern.test.js [실 이름]  : 모든 품목·사이즈·실 조합에서 도안 숫자가 서로 맞는지 확인
const K = require('./pattern.js'), assert = require('assert');
let n = 0, thrown = {};
const base = { colors: ['#c33', '#fff', '#225'], motif: null, stripe: false, stripeCm: 3, cables: 0, neck: 'round', fit: 'regular', length: 'regular', sleeve: 'long', head: 55, w: 20, h: 170 };
const heart = ['01100110', '11111111', '11111111', '01111110', '00111100', '00011000'];
function check(o) {
  let r;
  try { r = K.make(o); } catch (e) { const k = `${o.item} ${o.neck} ${o.yarn}: ${e.message}`; thrown[k] = (thrown[k] || 0) + 1; return; }
  n++;
  const tag = JSON.stringify(o);
  for (const p of r.pieces) {
    assert(p.total % 2 === 0, 'even rows ' + tag);
    assert(!Object.keys(p.ops).some(k => +k > p.total || +k < 1), p.name + ' op outside rows ' + tag);
    // 덮어씌우기는 단이 시작되는 쪽에서만
    p.rows.forEach((w, i) => { const a = i ? p.rows[i - 1].segs : [[0, p.cast]]; if (w.segs.length === a.length) w.segs.forEach((g, j) => { const L = g[0] - a[j][0], R = a[j][1] - g[1]; if (L > 1) assert((i + 1) % 2 === 0, 'left BO on RS ' + tag); if (R > 1) assert((i + 1) % 2 === 1, 'right BO on WS ' + tag); }); });
    // 글 도안이 1단부터 끝까지 빈틈없이 이어지는지
    let at = 0; for (const s of p.steps) { assert(s.from <= at + 1 && s.to >= s.from, `${p.name} step gap ${JSON.stringify(p.steps)} ${tag}`); at = Math.max(at, s.to); } assert.equal(at, p.total);
    for (const s of p.steps) assert(!/NaN|undefined|\.\./.test(s.t), s.t);
  }
  if (K.GARMENT[o.item]) {
    const g = id => r.pieces.find(p => p.id === id), b = g('back'), f = g('front') || g('fr');
    assert.equal(b.last[0], b.last[1], 'back shoulders ' + tag); f.last.forEach(x => assert.equal(x, b.last[0], 'shoulder match ' + tag));
    if (g('fl')) assert.equal(g('fl').last[0], b.last[0]);
    assert.equal(b.total, f.total);
    const s = g('sleeve');
    if (s) { const top = s.last[0] * 10 / r.gs, hole = 2 * b.dim.arm; if (Math.abs(top - hole) > 1.5) thrown['소매 윗변 불일치'] = Math.max(thrown['소매 윗변 불일치'] || 0, Math.abs(top - hole)); }
    const ease = b.dim.w * 2 - o.chest; assert(ease > 0 && ease < 28, 'ease ' + ease + tag);
  }
  if (o.item === 'hat') assert.equal(r.pieces[0].last[0], 1);
}
// 무늬는 고무단 종류(1×1, 2×2)로만 코수를 바꾸므로, 옷은 두 무늬로 모든 치수를 돌리고 나머지 무늬와 줄무늬는 기본 모양만 돌린다.
const yarns = process.argv[2] ? [process.argv[2]] : Object.keys(K.YARNS), some = [{}, { cables: 2 }, { motif: heart }];
for (const yarn of yarns) for (const tex in K.TEX) for (const stripe of [false, true]) {
  const all = !stripe && (tex === 'stock' || tex === 'moss');
  for (const item in K.GARMENT) for (const g in K.SIZES) for (const [, chest] of K.SIZES[g]) for (const neck of ['round', 'v']) for (const fit of all ? ['slim', 'regular', 'loose'] : ['regular']) for (const length of all ? ['crop', 'regular', 'long'] : ['regular']) for (const sleeve of all && item !== 'vest' ? ['long', 'three', 'short'] : ['long']) for (const x of some) check({ ...base, ...x, item, group: g, chest, neck, fit, length, sleeve, yarn, tex, stripe });
  for (const [, head] of K.HEADS) check({ ...base, item: 'hat', head, yarn, tex, stripe });
  for (const item in K.FLATS) for (const x of some) check({ ...base, ...x, item, w: K.FLATS[item][0], h: K.FLATS[item][1], yarn, tex, stripe });
}
// 끝단: 접거나 말리는 단을 더해도 완성 치수는 그대로인지
for (const yarn of yarns) for (const hem in K.HEMS) for (const tex in K.TEX) {
  for (const item in K.GARMENT) for (const g in K.SIZES) for (const [, chest] of K.SIZES[g]) for (const neck of ['round', 'v']) for (const sleeve of item === 'vest' ? ['long'] : ['long', 'short']) for (const x of some) {
    const o = { ...base, ...x, item, group: g, chest, neck, sleeve, yarn, tex, hem }; check(o); let a, b; try { a = K.make(o); b = K.make({ ...o, hem: undefined }); } catch { continue; }
    a.dims.forEach(([n, v], i) => assert(Math.abs(v - b.dims[i][1]) < 2.5, `${n} ${v} ${b.dims[i][1]} ${JSON.stringify(o)}`));
  }
  for (const [, head] of K.HEADS) check({ ...base, item: 'hat', head, yarn, tex, hem });
}
// 인형: 코수가 한 단에 6코씩만 바뀌고, 글 도안이 모든 단을 빠짐없이 설명하는지
for (const item in K.DOLLS) for (const [tall] of K.TALL) for (const yarn of yarns) {
  let r; try { r = K.make({ ...base, item, tall, yarn }); } catch (e) { const k = `${item} ${tall} ${yarn}: ${e.message}`; thrown[k] = 1; continue; }
  n++;
  for (const p of r.pieces) {
    p.counts.forEach((c, i) => { assert(c >= 6 && c % 6 === 0); if (i) assert(Math.abs(c - p.counts[i - 1]) <= 6); });
    let at = 0; for (const s of p.steps.filter(s => s.one)) { assert.equal(s.from, at + 1); at = s.to; const m = s.t.match(/(\d+)코예요/); if (m) assert.equal(+m[1], p.counts[s.to - 1]); } assert.equal(at, p.total);
    for (const s of p.steps) assert(!/NaN|undefined|null/.test(s.t), s.t);
  }
  assert(r.yarn.every(q => q.g > 0));
  if (yarns.length === 1) console.log(item, tall, yarn, r.yarn.map(q => q.g + 'g').join('+'), r.pieces.map(p => `${p.name} ${p.x1}코 ${p.total}단`).join(', '));
}
// 자투리 실: 추천한 것은 색마다 가진 양 안에서 끝나야 한다
for (const yarn of yarns) for (const gs of [[15], [40], [60, 45], [100, 80, 60], [300, 200], [700]]) {
  const stash = gs.map((g, i) => ({ g, yarn, color: '#' + String(i).repeat(6) })), { ok, near } = K.fromStash(stash);
  for (const c of ok) for (const q of K.make(c.plan).yarn) assert(q.m <= gs[q.c] * K.YARNS[yarn].m100 / 100, 'stash ' + c.label);
  for (const c of near) assert(c.lack > 0);
  if (yarns.length === 1) console.log(yarn, gs.join('+') + 'g:', ok.map(c => `${c.label}(${c.n}색 ${c.need}g)`).join(', ') || '없음', near[0] ? `| ${near[0].label} ${near[0].lack}g 부족` : '');
}
console.log(yarns.join(), n, '조합 통과', thrown);

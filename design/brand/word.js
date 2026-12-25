/* "실은" 글씨가 주인공인 홈: 마지막 획이 실이 되어 화면 끝까지 */
const {make,data,css}=require('./head.js'),{S}=require('./six.js'),{build}=require('./mix.js'),{chromium}=require('playwright'),fs=require('fs');
const U=JSON.parse(fs.readFileSync('./brand-urls.json')),uri=n=>'data:image/webp;base64,'+fs.readFileSync('/home/user/design3/up/'+n+'.webp').toString('base64');
const word=(f,sc,x,y,h,lw)=>`<svg role="img" aria-label="실은" width="390" height="${h}" viewBox="0 0 390 ${h}" style="position:absolute;left:0;top:0"><g transform="translate(${x} ${y}) scale(${sc})" fill="none" stroke="${f}" stroke-linecap="round" stroke-linejoin="round">${build('실은',3,.5).map(l=>`<path d="${l.d.replace(/H186$/,'H2000')}" stroke-width="${(l.s/4.8*lw/sc).toFixed(2)}"/>`).join('')}</g></svg>`;
const bell=c=>`<span style="position:absolute;right:18px;top:18px;color:${c}">${fs.readFileSync('/tmp/n/node_modules/@phosphor-icons/core/assets/light/bell-light.svg','utf8').replace('<svg','<svg width="26" height="26" style="display:block"')}</span>`;
const V=(s,v)=>{const f=s[2];let h=make(s,1);const a=h.search(/<div style="flex:none;position:relative/),m=h.indexOf('<header'),e=h.indexOf('</header>')+9;let hd=h.slice(m,e),rest=h.slice(e),top;
const o='border-radius:12px';
if(v===0)top=`<div style="flex:none;position:relative;height:74px">${word(f,.4,18,17,74,1.9)}${bell(f)}</div>${hd}`;
if(v===1)top=`<div style="flex:none;position:relative;height:192px">${word(f,1.18,22,56,192,3)}${bell(f)}</div>${hd.replace('padding:6px','padding:0').replace('16px 10px','16px 12px')}`;
if(v===2)top=`<div style="flex:none;background:#1F1E1C;border-radius:0 0 26px 26px;overflow:hidden;margin-bottom:14px;padding-bottom:8px"><div style="position:relative;height:184px">${word('#F4F0E6',1.12,22,52,184,3)}${bell('#F4F0E6')}</div>${hd.replace(/background:#[0-9a-fA-F]{6};border-radius:12px/,'background:#F4F0E6;border-radius:12px')}</div>`;
h=h.slice(0,a)+top+rest;
return h.split(U.mustard).join(uri('orange')).split(U.greysock).join(uri('sockwip')).replace(/머스터드 넥워머/g,'왕코 목도리')};
module.exports={V,word};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1330,height:966},deviceScaleFactor:1.8});const s=S.find(x=>x[0]===(process.argv[2]||'가'));
await p.setContent(data(`${css}<style>input::placeholder{color:#666;opacity:1}.pg{padding:40px;display:grid;grid-template-columns:repeat(3,390px);gap:40px;font-family:Pret}.ph{border-radius:36px;overflow:hidden;box-shadow:0 0 0 1px #dedede}.pg b{display:block;font-size:24px;font-weight:600;margin-bottom:12px;letter-spacing:-.03em}</style><div class="pg">${['작게','크게','진한 바탕에 크게'].map((n,v)=>`<div><b>${v+1}. ${n}</b><div class="ph">${V(s,v)}</div></div>`).join('')}</div>`));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:'/tmp/f/sh/word.png'});await b.close()})();

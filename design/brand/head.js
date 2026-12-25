/* 홈 위쪽: 상자 없이 아이콘을 그리고 실이 화면 끝까지 흐른다. 아래 메뉴는 가는 선 */
const {chromium}=require('playwright'),fs=require('fs'),{S,home}=require('./six.js'),{C}=require('./ten.js'),{needle}=require('./combo.js');
const PH='/tmp/n/node_modules/@phosphor-icons/core/assets/light/';
const ph=(n,s)=>fs.readFileSync(PH+n+'-light.svg','utf8').replace('<svg',`<svg aria-hidden="true" width="${s}" height="${s}" style="display:block"`);
const names=['camera','yarn','ruler','swatches','users-three','hand-heart','gift','book-open'];
const ball=(cx,cy,r,f,w)=>{const q=(a,k=1)=>[cx+r*k*Math.cos(a*Math.PI/180),cy+r*k*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
return`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/><path stroke-width="${w*.85}" d="${[[208,262,.5,300],[180,280,.24,328],[150,20,.1,0],[122,50,.45,28]].map(([a,m,k,b])=>`M${q(a)}Q${q(m,k)} ${q(b)}`).join('')}"/>`};
const HD=[f=>`<g fill="none" stroke="${f}" stroke-width="1.5" stroke-linecap="round">${ball(38,29,18,f,1.5)}<path d="M400 47H38A18 18 0 1 1 38.1 47"/></g>`,
f=>`<g fill="${f}">${needle(19,51,71,1.5,'h',1.6,2.7).map(l=>`<path d="${l.d}"/>`).join('')}</g><g fill="none" stroke="${f}" stroke-width="1.5" stroke-linecap="round">${ball(45,26,16.5,f,1.5)}<path d="M400 52H68C56 52 58 42.500 45 42.500A16.500 16.500 0 1 1 45.100 42.500"/></g>`];
const make=(s,j)=>{let h=home(s);const f=s[2];
h=h.replace('height:52px;padding:6px 8px 0 16px','position:relative;height:'+(j?72:66)+'px;padding:'+(j?8:4)+'px 8px 14px 16px').replace(/<svg role="img"[\s\S]*?<\/svg>/,`<svg role="img" aria-label="실은" viewBox="0 ${j?-9:-4} 390 ${j?72:66}" width="390" height="${j?72:66}" style="position:absolute;left:0;top:0">${HD[j](f)}</svg><span></span>`).replace('padding:4px 16px 10px','padding:6px 16px 10px');
let i=0;return h.replace(/<span style="width:52px;height:52px;border-radius:18px;[^"]*"><svg[\s\S]*?<\/svg><\/span>/g,()=>`<span style="height:44px;display:grid;place-items:center;color:${f}">${ph(names[i++],34)}</span>`)};
const U=JSON.parse(fs.readFileSync('./brand-urls.json'));
const data=x=>x.replace(/\/_blob\/[0-9a-f]+/g,u=>{const n=Object.keys(U).find(k=>U[k]===u);return n==='pretendard'?'data:font/woff2;base64,'+fs.readFileSync('/home/user/design4/up/pretendard.woff2').toString('base64'):'data:image/webp;base64,'+fs.readFileSync('/home/user/design3/up/'+n+'.webp').toString('base64')});
const css=fs.readFileSync('/home/user/design4/project/f1-home.dc.html','utf8').match(/<helmet>([\s\S]*?)<\/helmet>/)[1];
module.exports={make,data,css};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1330,height:1516},deviceScaleFactor:1.8});const T=S.filter(s=>'가다차'.includes(s[0]));
await p.setContent(data(`${css}<style>input::placeholder{color:#707070;opacity:1}.pg{padding:40px;display:grid;grid-template-columns:repeat(3,390px);gap:40px;font-family:Pret}.ph{border-radius:36px;overflow:hidden;height:648px;box-shadow:0 0 0 1px #dedede}.pg b{display:block;font-size:24px;font-weight:600;margin-bottom:12px;letter-spacing:-.03em}</style><div class="pg">${[0,1].map(j=>T.map(s=>`<div><b>${s[0]}${j+1}. ${C[s[1]].k}</b><div class="ph">${make(s,j)}</div></div>`).join('')).join('')}</div>`));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:'/tmp/f/sh/head.png'});await b.close()})();

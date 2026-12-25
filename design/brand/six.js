/* 고른 여섯 색을 홈 화면에 */
const {C}=require('./ten.js'),{chromium}=require('playwright'),fs=require('fs'),{needle}=require('./combo.js');
const U=JSON.parse(fs.readFileSync('./brand-urls.json')),W='/home/user/design4/project/';
const au=fs.readFileSync('./splash.js','utf8');
const S=[['가',0,'#2E2C29','#EFEBE2','#F6F4EE'],['다',2,'#39452A','#DDE4C6','#F4F6EC'],['마',4,'#D3DBBD','#34363B','#2A2C30'],['아',7,'#5C6B55','#DFE6D8','#F3F5F0'],['자',8,'#40334F','#E4DFEB','#F5F3F8'],['차',9,'#9A4433','#F3E0DB','#FAF4F2']];
const cx=54,cy=46,r=31,q=(a,k=1)=>[cx+r*k*Math.cos(a*Math.PI/180),cy+r*k*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
const st=[[208,262,.5,300],[176,280,.22,330],[147,20,.12,0],[118,55,.5,30]].map(([a,m,k,b])=>`M${q(a)}Q${q(m,k)} ${q(b)}`).join('');
/* 작은 크기용: 감긴 줄을 넷으로 줄이고 선을 굵게 */
const small=(c,s)=>`<svg role="img" aria-label="실은" viewBox="-10 -10 120 120" width="${s}" height="${s}" style="display:block;flex:none;border-radius:${s*.24}px;background:${c.b}"><g fill="${c.f}">${needle(8,92,99,1,'h',3.6,5).map(l=>`<path d="${l.d}"/>`).join('')}</g><g fill="none" stroke="${c.f}" stroke-width="3.6"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.b}"/><path d="${st}" stroke-width="3"/><path d="M${cx} ${cy+r}C72 ${cy+r} 69 91 88 91H125"/></g></svg>`;
let src=fs.readFileSync(W+'f1-home.dc.html','utf8');
const css=src.match(/<helmet>([\s\S]*?)<\/helmet>/)[1],body=src.match(/<\/helmet>([\s\S]*?)<script type/)[1].replace('</x-dc>','');
const data=x=>x.replace(/\/_blob\/[0-9a-f]+/g,u=>{const n=Object.keys(U).find(k=>U[k]===u);return n==='pretendard'?'data:font/woff2;base64,'+fs.readFileSync('/home/user/design4/up/pretendard.woff2').toString('base64'):'data:image/webp;base64,'+fs.readFileSync('/home/user/design3/up/'+n+'.webp').toString('base64')});
const home=([k,i,m,t,n])=>{let h=body.replace(/<svg role="img"[\s\S]*?<\/svg>/,small(k==='마'?{b:C[i].f,f:C[i].b}:C[i],40));
if(k==='마')h=h.replace(/background:#fff/g,'background:#1C1D20').replace(/color:#191919/g,'color:#F1ECDF').replace(/background:#1E6B54;color:#fff/g,'background:#F1ECDF;color:#27282B').replace(/#(666666|707070)/g,'#A8A69E').replace(/#(ececec|f0f0f1)/g,'#3B3D42');
return h.replace(/#1E6B54/g,m).replace(/#E3F1DE/g,t).replace(/#f6f6f7|#f1f4f0/g,n)};
module.exports={S,small,home};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1330,height:1880},deviceScaleFactor:1.6});
await p.setContent(data(`${css}<style>input::placeholder{color:#707070;opacity:1}[style*="#1C1D20"] input::placeholder{color:#A8A69E}.pg{padding:40px;display:grid;grid-template-columns:repeat(3,390px);gap:36px 40px;font-family:Pret}.ph{border-radius:36px;overflow:hidden;box-shadow:0 0 0 1px #dedede}.pg b{display:block;font-size:24px;font-weight:600;margin-bottom:12px;letter-spacing:-.03em}</style><div class="pg">${S.map(s=>`<div><b>${s[0]}. ${C[s[1]].k}</b><div class="ph">${home(s)}</div></div>`).join('')}</div>`));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:'/tmp/f/sh/six.png'});await b.close()})();

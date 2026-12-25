/* 홈 위쪽 채우기 세 가지 */
const {make,data,css}=require('./head.js'),{S}=require('./six.js'),{C}=require('./ten.js'),{kit:{logo,PK}}=require('./final.js'),{chromium}=require('playwright');
const knit=(col,op,W=26,H=17)=>{let o='';for(let r=-1;r<15;r++)for(let k=0;k<16;k++){const x=k*W,y=r*H;for(const s of[-1,1])o+=`<path d="M${x+s*.6} ${y+H+6}C${x+s*1.5} ${y+H-4} ${x+s*6} ${y+1.5} ${x+s*12} ${y-2}C${x+s*13.2} ${y+6} ${x+s*10} ${y+H-1} ${x+s*.6} ${y+H+6}Z"/>`}return`<svg aria-hidden="true" viewBox="0 0 390 230" width="390" height="230" style="position:absolute;left:0;top:0;-webkit-mask:linear-gradient(#000 20%,transparent 96%);mask:linear-gradient(#000 20%,transparent 96%)"><g fill="${col}" opacity="${op}">${o}</g></svg>`};
const V=(s,v)=>{const c=C[s[1]],f=s[2];let h=make(s,1);
const word=(x,t)=>`<span style="position:absolute;left:${x}px;top:${t}px">${logo(PK[0],.52,40,{h:f,a:f})}</span>`;
const a=h.indexOf('<div style="flex:none;position:relative;height:72px')>=0?h.indexOf('<div style="flex:none;position:relative;height:72px'):h.search(/<div style="flex:none;position:relative/),e=h.indexOf('</header>')+9;
if(a<0)throw 1;let top=h.slice(a,e),rest=h.slice(e);
top=top.replace('<span></span>',word(88,16)+'<span></span>');
if(v>0){top=top.replace(/fill="#fff"/g,`fill="${c.b}"`).replace(/background:#[0-9a-fA-F]{6};border-radius:12px/,'background:rgba(255,255,255,.72);border-radius:12px');
 const line=v===2?`<p style="position:relative;margin:4px 16px 12px;font-size:21px;font-weight:700;letter-spacing:-.035em;line-height:1.35;color:${f}">오늘은 라운드 스웨터,<br>22단만 더 뜨면 돼요</p>`:'';
 top=top.replace('<header style="','<header style="position:relative;');
 top=`<div style="flex:none;position:relative;background:${c.b};padding-bottom:${v===2?8:6}px;margin-bottom:12px;border-radius:0 0 22px 22px;overflow:hidden">${v===2?knit('#fff',.2):''}${top.replace('<header',line+'<header')}</div>`;
}
if(v===2)top=top.replace(/fill="(#[0-9A-Fa-f]{6})"\/><path stroke-width/,'fill="$1"/><path stroke-width');
if(v>0)rest=rest.split('background:'+s[3]).join('background:'+s[4]);
return h.slice(0,a)+top+rest};
module.exports={V};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1330,height:940},deviceScaleFactor:1.8});const s=S.find(x=>x[0]===(process.argv[2]||'다'));
await p.setContent(data(`${css}<style>input::placeholder{color:#5b5b5b;opacity:1}.pg{padding:40px;display:grid;grid-template-columns:repeat(3,390px);gap:40px;font-family:Pret}.ph{border-radius:36px;overflow:hidden;box-shadow:0 0 0 1px #dedede}.pg b{display:block;font-size:24px;font-weight:600;margin-bottom:12px;letter-spacing:-.03em}</style><div class="pg">${['글씨 더하기','색 더하기','뜨개 무늬와 한마디'].map((n,v)=>`<div><b>${v+1}. ${n}</b><div class="ph">${V(s,v)}</div></div>`).join('')}</div>`));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:'/tmp/f/sh/fill.png'});await b.close()})();

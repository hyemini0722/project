/* 앱 시작 화면: 실이 들어와 실뭉치를 그리고, 바늘이 꽂히고, 실은 글씨가 써진다 */
const {C}=require('./ten.js'),{build}=require('./mix.js'),{needle}=require('./combo.js'),{chromium}=require('playwright'),fs=require('fs');
const font=`@font-face{font-family:P;font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync('/home/user/design4/up/pretendard.woff2').toString('base64')})}`;
const cx=54,cy=46,r=31,q=(a,k=1)=>[cx+r*k*Math.cos(a*Math.PI/180),cy+r*k*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
const K=1.12,OX=120-cx*K,OY=205-cy*K,R0=(244-OX)/K;
const strands=[[208,262,.5,300],[186,275,.3,322],[166,300,.12,342],[147,20,.12,0],[128,45,.35,20],[110,60,.6,42]].map(([a,m,k,b],i)=>i%2?`M${q(b)}Q${q(m,k)} ${q(a)}`:`M${q(a)}Q${q(m,k)} ${q(b)}`);
/* [경로, 시작, 끝] 0..1 */
const main=`M${R0} 91H88C69 91 72 ${cy+r} ${cx} ${cy+r}A${r} ${r} 0 1 1 ${cx} ${cy-r}A${r} ${r} 0 1 1 ${cx} ${cy+r}`;
const ndl=needle(8,92,99,1,'h',2,3.4).map(l=>`<path d="${l.d}"/>`).join('');
const word=build('실은',3,.44).flatMap(l=>(l.d.match(/M[^M]*/g)||[]).map(d=>({d,s:l.s})));
if(word.some(w=>!w.s))console.log('fill layer!',word.filter(w=>!w.s).length);
const p=(d,w,a,b)=>`<path class="t" data-a="${a}" data-b="${b}" d="${d}" stroke-width="${w}" pathLength="1"/>`;
const WK=.62,WW=202*WK,screen=(c)=>`<svg viewBox="0 0 240 500" style="display:block;width:100%;background:${c.b};border-radius:26px" fill="none" stroke="${c.f}" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(${OX} ${OY}) scale(${K})"><g class="n" fill="${c.f}" stroke="none">${ndl}</g><circle class="hide" cx="${cx}" cy="${cy}" r="${r}" fill="${c.b}" stroke="none"/>${p(main,1.9,0,.34)}${strands.map((d,i)=>p(d,1.5,.3+i*.045,.38+i*.045)).join('')}</g><g transform="translate(${120-WW/2+2} 318) scale(${WK})">${word.map((w,i)=>p(w.d,w.s,.72+.2*i/word.length,.80+.2*i/word.length)).join('')}</g></svg>`;
const html=`<style>${font}*{box-sizing:border-box}body{margin:0;width:1400px;height:1310px;background:#fff;font-family:P;color:#222;padding:36px 48px;display:grid;grid-template-columns:repeat(5,1fr);gap:26px 30px;align-content:start}b{display:block;font-size:20px;font-weight:500;margin-top:10px;letter-spacing:-.03em}</style>${C.map((c,i)=>`<div>${screen(c)}<b>${'가나다라마바사아자차'[i]}. ${c.k}</b></div>`).join('')}`;
const set=t=>{const e=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,cl=x=>Math.max(0,Math.min(1,x));document.querySelectorAll('.t').forEach(n=>{const v=e(cl((t-n.dataset.a)/(n.dataset.b-n.dataset.a)));n.style.strokeDasharray='1 2';n.style.strokeDashoffset=1-v;n.style.visibility=v>0?'visible':'hidden'});const v=e(cl((t-.58)/.16));document.querySelectorAll('.n').forEach(n=>{n.setAttribute('transform',`translate(${-150*(1-v)} ${150*(1-v)})`);n.style.visibility=v>0?'visible':'hidden'})};
module.exports={screen,set};
if(require.main===module)(async()=>{const b=await chromium.launch(),g=await b.newPage({viewport:{width:1400,height:1310},deviceScaleFactor:1});await g.setContent(html);await g.evaluate(()=>document.fonts.ready);
fs.rmSync('/tmp/f/fr',{recursive:true,force:true});fs.mkdirSync('/tmp/f/fr');const N=+process.argv[2]||64;
for(let i=0;i<=N;i++){await g.evaluate(set,i/N);await g.screenshot({path:`/tmp/f/fr/${String(i).padStart(3,'0')}.png`})}
const h=await b.newPage({viewport:{width:1400,height:1310},deviceScaleFactor:2});await h.setContent(html);await h.evaluate(()=>document.fonts.ready);await h.evaluate(set,1);await h.screenshot({path:'/tmp/f/sh/splash.png'});await b.close()})();

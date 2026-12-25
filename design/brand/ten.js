/* 아이콘 디자인 열 개 × 색 열 개. c = {b 바탕, f 선, a 포인트} */
const {chromium}=require('playwright'),fs=require('fs');
const font=`@font-face{font-family:P;font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync('/home/user/design4/up/pretendard.woff2').toString('base64')})}`;
const n=v=>v.toFixed(2),pt=(x,y)=>n(x)+' '+n(y),line=ps=>'M'+ps.map(p=>pt(...p)).join('L');
const st=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const seq=(a,b,k)=>Array.from({length:k},(_,i)=>a+(b-a)*i/(k-1));
let U=0;
/* 구에 감긴 실: 기울인 위도선 앞면 */
const lat=(cx,cy,R,rot,tilt,t)=>{const c=Math.cos(rot),s=Math.sin(rot),q=Math.sqrt(Math.max(0,1-t*t));return seq(0,Math.PI,36).map(u=>[q*Math.cos(u),t*Math.cos(tilt)+q*Math.sin(u)*Math.sin(tilt),q*Math.sin(u)*Math.cos(tilt)-t*Math.sin(tilt)]).filter(p=>p[2]>=-.02).map(([x,y])=>[cx+R*(x*c-y*s),cy+R*(x*s+y*c)])};
const ball=(cx,cy,R,c,w,k,cols)=>{const id='k'+(++U),bands=[[-.5,.5,-.8,.97,k],[.95,.62,-.42,.36,Math.round(k*.42)],[2.35,.42,-.3,.3,Math.round(k*.34)]];
 return`<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R+w/2}"/></clipPath><g clip-path="url(#${id})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="${c.b}"/>${bands.map(([ro,ti,a,b,m],j)=>{const A=lat(cx,cy,R*1.01,ro,ti,a),B=lat(cx,cy,R*1.01,ro,ti,b);return(j?`<path d="${line([...A,...B.reverse()])}Z" fill="${c.b}" stroke="${c.b}" stroke-width="${w*2.4}"/>`:'')+seq(a,b,m).map(t=>st(line(lat(cx,cy,R,ro,ti,t)),(cols||[c.f,c.f,c.f])[j],w)).join('')}).join('')}<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${c.f}" stroke-width="${w}"/></g>`};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const D={
'감긴 실':c=>ball(50,50,31,c,1.1,19),
'크게 자른 실뭉치':c=>ball(70,74,60,c,1.9,21,[c.f,c.a,c.f]),
'고리 한 줄':c=>{const ps=seq(-9,16,420).map(t=>[29+t*5.6-13.5*Math.sin(t)*1.05,50-21*Math.cos(t)]);return st(line(ps),c.f,2.1)},
'겉뜨기 한 코':c=>{let o='';const W=34,H=25;for(let r=-1;r<6;r++)for(let k=-1;k<4;k++){const x=-1+k*W+W/2,y=r*H-6,hi=r===2&&k===1;for(const s of[-1,1])o+=`<path d="M${pt(x+s*.7,y+H+9)}C${pt(x+s*2,y+H-6)} ${pt(x+s*8,y+2)} ${pt(x+s*15.6,y-3)}C${pt(x+s*17.2,y+9)} ${pt(x+s*13,y+H-1)} ${pt(x+s*.7,y+H+9)}Z" fill="${hi?c.a:c.f}"/>`}return o},
'코바늘 꽃':c=>{let o='';const ring=(m,r0,r1,wd,col,w,off)=>{for(let i=0;i<m;i++){const g=(i+off)*360/m;o+=`<g transform="rotate(${n(g)} 50 50)">`+`<path d="M50 ${50-r0}C${50-wd} ${50-r0-(r1-r0)*.45} ${50-wd} ${50-r1} 50 ${50-r1}C${50+wd} ${50-r1} ${50+wd} ${50-r0-(r1-r0)*.45} 50 ${50-r0}Z" fill="${c.b}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/></g>`}};ring(12,17,36,8.4,c.f,1.5,.5);ring(12,10,26,6.2,c.a,1.5,0);ring(8,4,15,5,c.f,1.5,0);return o+`<circle cx="50" cy="50" r="3.6" fill="${c.b}" stroke="${c.f}" stroke-width="1.5"/>`},
'달과 바늘':c=>`<circle cx="50" cy="50" r="25" fill="${c.a}"/>`+st('M12 88L88 12',c.f,1.5),
'맞물린 두 고리':c=>{const R=[13,16.2,19.4,22.6,25.8],w=1.5,g=(x,y,col)=>`<circle cx="${x}" cy="${y}" r="19.4" fill="none" stroke="${c.b}" stroke-width="17.4"/>`+R.map(r=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"/>`).join('');const id='r'+(++U);return`<clipPath id="${id}"><rect x="0" y="0" width="100" height="50"/></clipPath><g transform="rotate(-45 50 50)">${g(40,50,c.a)}${g(60,50,c.f)}<g clip-path="url(#${id})">${g(40,50,c.a)}</g></g>`},
'감아 놓은 실':c=>{const T=Math.PI*2*7.25,ps=seq(0,T,700).map(t=>{const r=3+t*.62;return[46-r*Math.cos(t),47+r*Math.sin(t)]});const e=ps[ps.length-1];return st(line(ps)+`L${pt(106,e[1])}`,c.f,1.7)},
'한 줄로 접은 원':c=>{const R=31,m=11,ys=seq(50-R+3,50+R-3,m),g=ys[1]-ys[0],hx=y=>Math.sqrt(R*R-(y-50)*(y-50));let d=`M${pt(50-hx(ys[0])*.6,ys[0])}`,s=1;for(let i=0;i<m;i++){const y=ys[i];if(i===m-1){d+=`L104 ${n(y)}`;break}const x=50+s*(hx(y+g/2)-g/2+1);d+=`L${pt(x,y)}A${n(g/2)} ${n(g/2)} 0 0 ${s>0?1:0} ${pt(x,y+g)}`;s=-s}return st(d,c.f,2)},
'보송한 모헤어':c=>{const r=rnd(77),R=27,id='m'+(++U);let o=`<defs><radialGradient id="${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="${R-1}" fill="${c.a}"/><circle cx="50" cy="50" r="${R-1}" fill="url(#${id})"/>`;for(let i=0;i<2600;i++){const a=r()*6.283,q=Math.pow(r(),.36)*R,x=50+q*Math.cos(a),y=50+q*Math.sin(a),l=q>R*.85?1.5+r()*4.5:3+r()*6,b=a+(q>R*.85?(r()-.5)*1.9:r()*6.28),k=(r()-.5)*8;o+=st(`M${pt(x,y)}q${pt(l*.5*Math.cos(b)-k*Math.sin(b),l*.5*Math.sin(b)+k*Math.cos(b))} ${pt(l*Math.cos(b),l*Math.sin(b))}`,i%5<2&&q<R*.85?'#fff':c.a,.22,`opacity="${n(.4+r()*.5)}"`)}return o}};
const N=Object.keys(D);
const C=[['오트, 먹색','#EFEBE2','#2E2C29','#C9B99B'],['버건디, 연분홍','#4E1822','#EFC9CB','#C9727C'],['말차, 짙은 올리브','#CDD5AE','#39452A','#F6F3DC'],['모카, 우유','#8C6A58','#F6EDE3','#D9B79C'],['먹색, 아이보리','#27282B','#F1ECDF','#B9C3A0'],
['흐린 하늘, 밤색','#CFDCE4','#4B352B','#F4F2EC'],['버터, 체리','#F5ECC2','#8E2430','#E2A9A0'],['세이지, 크림','#87957F','#F5F1E4','#CFD8B8'],['회보라, 가지색','#D9D4E0','#40334F','#A897BD'],['연분홍, 벽돌색','#F0DAD5','#9A4433','#D98C78']].map(([k,b,f,a])=>({k,b,f,a}));
const icon=(d,c)=>`<svg viewBox="0 0 100 100" style="display:block;width:100%;background:${c.b};border-radius:22.5%">${D[d](c)}</svg>`;
module.exports={D,N,C,icon};
const page=(items)=>`<style>${font}*{box-sizing:border-box}body{margin:0;width:1400px;background:#fff;font-family:P;color:#222;padding:48px}main{display:grid;grid-template-columns:repeat(5,1fr);gap:40px 32px}b{display:block;font-size:22px;font-weight:500;margin-top:14px;letter-spacing:-.03em}</style><main>${items.join('')}</main>`;
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1400,height:668},deviceScaleFactor:2});const pick=process.argv[2]||0;
await p.setContent(page(N.map((d,i)=>`<div>${icon(d,C[[0,1,5,3,6,9,4,2,7,8][i]])}<b>${i+1}. ${d}</b></div>`)));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'/tmp/f/sh/ten-d.png'});
await p.setContent(page(C.map((c,i)=>`<div>${icon(N[pick],c)}<b>${'가나다라마바사아자차'[i]}. ${c.k}</b></div>`)));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'/tmp/f/sh/ten-c.png'});await b.close()})();

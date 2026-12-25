/* 글자와 그림을 합친 로고 12개. 한 글자는 100x100, 층은 {d, r:색 역할, s:선 굵기 / 0이면 면} */
const W=9.5,R=9,n1=v=>String(Math.round(v*10)/10);
const S=(d,r='h',s=W)=>({d,r,s}),A=(d,r='h')=>({d,r,s:0});
const circ=(x,y,r)=>`M${x} ${y-r}A${r} ${r} 0 1 0 ${x} ${y+r}A${r} ${r} 0 1 0 ${x} ${y-r}Z`;
const v=(x,y,h)=>`M${x} ${y}V${y+h}`;
const J={
d:(x,y,w,h)=>`M${x+w} ${y}H${x+R}Q${x} ${y} ${x} ${y+R}V${y+h-R}Q${x} ${y+h} ${x+R} ${y+h}H${x+w}`,
b:(x,y,w,h)=>`M${x} ${y}V${y+h-R}Q${x} ${y+h} ${x+R} ${y+h}H${x+w-R}Q${x+w} ${y+h} ${x+w} ${y+h-R}V${y}M${x} ${y+h*.45}H${x+w}`,
m:(x,y,w,h)=>`M${x+R} ${y}H${x+w-R}Q${x+w} ${y} ${x+w} ${y+R}V${y+h-R}Q${x+w} ${y+h} ${x+w-R} ${y+h}H${x+R}Q${x} ${y+h} ${x} ${y+h-R}V${y+R}Q${x} ${y} ${x+R} ${y}Z`,
s:(x,y,w,h)=>`M${x} ${y+h}C${x+w*.32} ${y+h*.8} ${x+w*.5} ${y+h*.5} ${x+w*.5} ${y}C${x+w*.5} ${y+h*.5} ${x+w*.68} ${y+h*.8} ${x+w} ${y+h}`,
r:(x,y,w,h,tail)=>{const r=Math.min(R,h/4),m=y+h/2;return`M${x} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${m-r}Q${x+w} ${m} ${x+w-r} ${m}H${x+r}Q${x} ${m} ${x} ${m+r}V${y+h-r}Q${x} ${y+h} ${x+r} ${y+h}${tail||'H'+(x+w)}`},
k:(x,y,w,h)=>`M${x} ${y}H${x+w-R}Q${x+w} ${y} ${x+w} ${y+R}C${x+w} ${y+h*.7} ${x+w*.7} ${y+h*.95} ${x+w*.35} ${y+h}M${x} ${y+h*.45}H${x+w-1}`,
p:(x,y,w,h)=>`M${x} ${y}H${x+w}M${x} ${y+h}H${x+w}M${x+w*.3} ${y}V${y+h}M${x+w*.7} ${y}V${y+h}`,
n:(x,y,w,h)=>`M${x} ${y}V${y+h-R}Q${x} ${y+h} ${x+R} ${y+h}H${x+w}`};
/* 가위: ㅅ 모양 그대로, 위에서 날이 엇갈리고 발끝이 손잡이 */
const scissors=(x,y,w,h,r=9.5)=>{const px=x+w/2,py=y+h*.36,lx=x+r-1,rx=x+w-r+1,by=y+h-r+1;
const leg=(cx,sg)=>{const dx=px-cx,dy=py-by,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,tx=px+ux*(h*.42),ty=py+uy*(h*.42),sx=cx+ux*r,sy=by+uy*r;const nx=-uy,ny=ux;
return[A(`M${n1(px-ux*4+nx*4.4)} ${n1(py-uy*4+ny*4.4)}L${n1(tx)} ${n1(ty)}L${n1(px-ux*4-nx*4.4)} ${n1(py-uy*4-ny*4.4)}Z`,'a'),S(`M${n1(px)} ${n1(py)}L${n1(sx)} ${n1(sy)}`,'a',8),S(circ(n1(cx)*1,n1(by)*1,r),'a',6.5)]};
return[...leg(lx),...leg(rx),A(circ(px,py,2.4),'b')]};
/* 실뭉치 */
const ball=(x,y,r,ro='a',s=6)=>{const P=(a,k=1)=>[x+r*k*Math.cos(a*Math.PI/180),y+r*k*Math.sin(a*Math.PI/180)].map(n1).join(' ');return[S(circ(x,y,r),ro,s),S(`M${P(200)}Q${P(255,.35)} ${P(300)}M${P(165)}Q${P(300,.12)} ${P(340)}M${P(130)}Q${P(40,.3)} ${P(15)}`,ro,s*.72)]};
const L='M50 60C48 40 38 26 21 21C19 41 29 56 50 60Z',L2='M50 60C52 40 62 26 79 21C81 41 71 56 50 60Z';
const tf=(d,x,y,sx,sy=sx)=>{let i=0;return d.replace(/-?\d*\.?\d+/g,m=>n1(i++%2?y+(m-60)*sy:x+(m-50)*sx))};
/* 뜨개바늘: 끝이 뾰족하고 머리가 둥근 */
const needle=(x1,y1,x2,y2,ro='a',w=8,k=7.5)=>{const D=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/D,uy=(y2-y1)/D,nx=-uy*w/2,ny=ux*w/2,e=D-13;const p=(a,b)=>n1(a)+' '+n1(b);return[A(`M${p(x1+nx,y1+ny)}L${p(x1+ux*e+nx,y1+uy*e+ny)}L${p(x2,y2)}L${p(x1+ux*e-nx,y1+uy*e-ny)}L${p(x1-nx,y1-ny)}Z`,ro),A(circ(x1,y1,k),ro)]};
const wave=(x,y,w,n,a)=>{const s=w/n;let d=`M${x} ${y}`;for(let i=0;i<n;i++)d+=`q${n1(s/2)} ${i%2?a:-a} ${n1(s)} 0`;return d};
const V='M0 24C-13 19 -26 6 -28 -13C-29 -25 -17 -30 -9.5 -21C-2.5 -12 0 4 0 24Z';
const tv=(x,y,s)=>[1,-1].map(q=>{let i=0;return V.replace(/-?\d*\.?\d+/g,m=>n1(i++%2?y+m*s:x+q*(m-1.6)*s))}).join('');
/* 기본 글자 */
const G={
떠:()=>[S(J.d(5,16,24,56)+J.d(37,16,24,56)+v(88,5,90)+'M72 44H88')],
봄:()=>[S(J.b(20,5,56,30)+'M48 35V50M5 50H91'+J.m(20,66,56,29))],
실:()=>[S(J.s(5,8,54,36)+v(84,5,42)+J.r(18,58,66,37))],
컷:()=>[S(J.k(5,8,46,38)+v(86,5,46)+'M66 28H86'+J.s(20,62,62,33))],
푸:()=>[S(J.p(12,10,72,36)+'M5 64H91M48 64V95')],
르:()=>[S(J.r(16,10,64,50)+'M5 84H91')],
시:()=>[S(J.s(5,14,58,64)+v(84,5,90))],
오:()=>[S(circ(48,30,25)+'M48 55V80M5 82H91')],
은:()=>[S(circ(48,22,17)+'M5 52H91'+J.n(20,66,60,29))]};
const D=[
/* 떠봄 */
{n:'떠봄',t:'화분에 난 새싹',d:'ㅂ이 화분이 되고 그 위로 새싹이 올라와요',g:[G.떠(),[S(J.b(20,12,56,28)+'M48 40V52M5 52H91'+J.m(20,67,56,28)),S('M48 24V4','a',7),A(tf(L,48,6,.86)+tf(L2,48,6,.86),'a')]],k:1,top:-32},
{n:'떠봄',t:'바늘 두 개',d:'ㅓ와 ㅗ의 긴 획이 뜨개바늘이에요',g:[[S(J.d(5,16,24,56)+J.d(37,16,24,56)+'M72 44H86'),...needle(89,2,89,100)],[S(J.b(20,5,56,30)+'M48 35V48'+J.m(20,66,56,29)),...needle(97,50.500,-3,50.500)]],k:1,right:10},
{n:'떠봄',t:'뜨개 조각',d:'ㅁ을 겉뜨기 여섯 코로 짰어요',g:[G.떠(),[S(J.b(20,3,56,28)+'M48 31V44M5 44H91'),A('M17 57H79Q84 57 84 62V95Q84 100 79 100H17Q12 100 12 95V62Q12 57 17 57Z','a'),A([24,48,72].map(x=>tv(x,69,.36)+tv(x,89.500,.36)).join(''),'b')]],k:1},
/* 실컷 */
{n:'실컷',t:'컷에 가위',d:'자른다는 뜻의 컷, 받침 ㅅ이 가위예요',g:[G.실(),[S(J.k(5,4,46,34)+v(86,2,42)+'M66 23H86'),...scissors(17,52,64,47)]],k:1},
{n:'실컷',t:'가위와 실',d:'첫 ㅅ이 가위, ㄹ은 잘리고 남은 실이에요',g:[[...scissors(3,1,60,48),S(v(84,5,42)),S(J.r(18,60,66,34,'H74C88 94 98 88 103 78'),'h')],G.컷()],k:0},
{n:'실컷',t:'사진 한 컷',d:'컷 글자를 사진 찍는 테두리가 감싸요',g:[G.실(),[...G.컷().map(l=>({...l,d:l.d})),S('M-9 8V-5Q-9 -13 -1 -13H12M84 -13H97Q105 -13 105 -5V8M105 92V105Q105 113 97 113H84M12 113H-1Q-9 113 -9 105V92','a',6.5)]],k:1,gap:22,top:-14,bot:114},
/* 푸르시오 */
{n:'푸르시오',t:'풀려 나온 실',d:'마지막 ㅇ이 실뭉치, 풀린 실이 옆으로 이어져요',g:[G.푸(),[S(J.r(16,10,64,50)),S(wave(4,84,88,4,13),'a')],G.시(),[...ball(48,29,26,'a',6.5),S('M48 57V80M5 82H91'),S('M91 82C104 82 108 70 119 70C130 70 132 82 146 82','a')]],k:3,right:46},
{n:'푸르시오',t:'시옷 가위',d:'풀 때 필요한 가위를 ㅅ에 넣었어요',g:[G.푸(),G.르(),[...scissors(1,10,66,72,11),S(v(86,5,90))],G.오()],k:2},
{n:'푸르시오',t:'엇갈린 바늘',d:'ㅅ은 바늘 두 개, ㅇ은 실뭉치예요',g:[G.푸(),G.르(),[...needle(5,84,46,6),...needle(63,84,22,6),S(v(88,5,90))],[...ball(48,29,26,'a',6.5),S('M48 57V80M5 82H91')]],k:2},
/* 실은 */
{n:'실은',t:'가위와 실뭉치',d:'ㅅ은 가위, ㅇ은 실뭉치. 실로 하는 이야기예요',g:[[...scissors(3,1,60,48),S(v(84,5,42)+J.r(18,58,66,37))],[...ball(48,20,20,'a',6),S('M5 54H91'+J.n(20,68,60,27))]],k:0},
{n:'실은',t:'한 가닥으로',d:'ㄹ에서 나온 실이 그대로 은까지 이어져요',g:[[S(J.s(5,8,54,36)+v(84,5,42)),S(J.r(18,58,66,37,'H84C104 95 98 70 109 70Q120 70 120 80V86Q120 95 129 95H186'),'a')],[...ball(48,20,20,'a',6),S('M5 54H91')]],k:0},
{n:'실은',t:'새싹 시옷',d:'ㅅ이 아래로 펼친 새싹 두 잎이에요',g:[[A(tf(L,33,14,1.02,-.86)+tf(L2,33,14,1.02,-.86),'a'),S('M33 14V4','a',7),S(v(84,5,42)+J.r(18,60,66,35))],G.은()],k:0}
];
const lay=(ls,p,x=0)=>`<g transform="translate(${x} 0)">${ls.map(l=>`<path d="${l.d}" ${l.s?`fill="none" stroke="${p[l.r]}" stroke-width="${l.s}" stroke-linecap="round" stroke-linejoin="round"`:`fill="${p[l.r]}"`}></path>`).join('')}</g>`;
const word=(o,p,k)=>{const g=104+(o.gap||0),t=(o.top||0)-8,b=(o.bot||100)+8,w=o.g.length*104-8+(o.gap||0)*(o.g.length-1)+12+(o.right||0)+(o.gap?14:0),h=b-t;return`<svg role="img" aria-label="${o.n}" viewBox="-6 ${t} ${w} ${h}" width="${n1(w*k)}" height="${n1(h*k)}" style="display:block;max-width:100%">${o.g.map((s,i)=>lay(s,p,i*g)).join('')}</svg>`};
const icon=(o,p,size)=>{const big=o.gap||o.top?1:0,t=o.top||0,b=o.bot||100,H=b-t,z=big?H/.8:128,cx=48,cy=(t+b)/2;return`<svg role="img" aria-label="${o.n} 아이콘" viewBox="${n1(cx-z/2)} ${n1(cy-z/2)} ${n1(z)} ${n1(z)}" width="${size}" height="${size}" style="display:block;flex:none;border-radius:${Math.round(size*.225)}px;background:${p.b}">${lay(o.g[o.k],p)}</svg>`};
/* 이름 전체를 네모 하나에 담기: [글자 층, x, y] */
const at=(i,k)=>D[i].g[k];
const E=[{n:'떠봄',b:[-17,-76,226,226],p:[[at(0,0),-2,0],[at(0,1),98,0]]},{n:'실컷',b:[-72,-23,260,260],p:[[at(3,0),8,0],[at(3,1),8,112]]},{n:'푸르시오',b:[-28,-25,260,260],p:[[at(6,0),0,0],[at(6,1),106,0],[at(7,2),0,112],[at(6,3).slice(0,-1),106,112]]},{n:'실은',b:[-72,-23,260,260],p:[[at(9,0),8,0],[at(9,1),8,112]]}];
const emblem=(o,p,size)=>`<svg role="img" aria-label="${o.n}" viewBox="${o.b.join(' ')}" width="${size}" height="${size}" style="display:block;flex:none;border-radius:${Math.round(size*.225)}px;background:${p.b}">${o.p.map(([l,x,y])=>`<g transform="translate(${x} ${y})">${lay(l,p)}</g>`).join('')}</svg>`;
module.exports={S,A,J,G,ball,needle,circ,v,wave,lay,D,E,emblem,word,icon};

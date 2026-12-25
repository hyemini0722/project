/* 아이콘 2차: 얼굴, 사물 없이 뜨개 구조만. 100x100 */
const P=(d,c,w,cap='round')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}" stroke-linejoin="round"></path>`;
const f1=v=>v.toFixed(1);
/* 겉뜨기 반 코: 비스듬한 잎 */
const half='M0 24C-13 19 -26 6 -28 -13C-29 -25 -17 -30 -9.500 -21C-2.500 -12 0 4 0 24Z';
const V=(x,y,s,c,c2=c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${half}" transform="translate(-1.3 0)" fill="${c}"></path><path d="${half}" transform="translate(1.3 0) scale(-1 1)" fill="${c2}"></path></g>`;
/* 실제 코가 도는 길 */
const loop=(y,w,h,a,x0,n)=>{let d='';for(let i=0;i<=n*28;i++){const t=i/28*2*Math.PI;d+=(i?'L':'M')+f1(x0+w*t/(2*Math.PI)+a*Math.sin(2*t))+' '+f1(y+h*Math.cos(t))}return d};
const wave=(ph,A,cx=50,y0=-6,y1=106,T=52)=>{let d='';for(let y=y0;y<=y1;y+=2)d+=(d?'L':'M')+f1(cx+A*Math.sin((y+ph)/T*2*Math.PI))+' '+y;return d};
const seg=(ph,A,a,b,T=52,cx=50)=>wave(ph,A,cx,a,b,T);
const list=[
['한 코','겉뜨기 한 코만 크게','#15171C',()=>V(50,53,1.16,'#F4F5F7')],
['한 코만 다르게','지난번 2번을 차분한 색으로','#4A1524',()=>{let s='';for(let c=0;c<4;c++)for(let r=0;r<5;r++)s+=V(8+c*28,2+r*27,.46,c===2&&r===2?'#FFC9D2':'#7D2B40');return s}],
['이어지는 코','실이 실제로 지나가는 길','#1D3BC4',()=>[[78,'#7F9BFF'],[52,'#fff'],[26,'#7F9BFF']].map(([y,c])=>P(loop(y,42,18,-12.5,-34,4),'#1D3BC4',10)+P(loop(y,42,18,-12.5,-34,4),c,4.8)).join('')],
['바늘에 걸린 코','지난번 6번을 선만 남겨서','#DCE3EA',()=>`${[18,50,82].map((x,i)=>P(`M${x-9} 106V46C${x-9} 32 ${x+9} 32 ${x+9} 46V106`,'#1B2A3A',7)).join('')}${P('M-4 49H104','#E4502E',7)}${[18,50,82].map(x=>P(`M${x+9} 60V46C${x+9} 39.500 ${x+5} 35.500 ${x} 35.500`,'#1B2A3A',7)).join('')}`],
['실에서 난 잎','지난번 7번을 실 한 줄로','#12382E',()=>`${P('M-4 82H36C46 82 50 76 50 66V56','#D7F06B',5)}<path d="M50 60C48 40 38 26 21 21C19 41 29 56 50 60Z" fill="#D7F06B"></path><path d="M50 60C52 40 62 26 79 21C81 41 71 56 50 60Z" fill="none" stroke="#D7F06B" stroke-width="5" stroke-linejoin="round"></path>`],
['꽈배기','두 가닥이 번갈아 넘어가요','#3A241E',()=>{let s='';for(let i=-1;i<6;i++){const y=i*20-4,d=`M34 ${y+27}C40 ${y+17} 60 ${y+13} 66 ${y+3}`;s+=P(d,'#3A241E',24)+P(d,i%2?'#B9D3EA':'#fff',15.5)}return s+P('M9 -4V104','#B9D3EA',5)+P('M91 -4V104','#B9D3EA',5)}],
['안뜨기 결','뒤집으면 보이는 물결','#C5D3C3',()=>{let s='';for(let r=0;r<7;r++)for(let c=-1;c<5;c++){const x=c*26+(r%2?13:0)+4,y=5+r*15;s+=P(`M${x} ${y}C${x+4} ${y+8.500} ${x+16} ${y+8.500} ${x+20} ${y}`,'#22402F',5.6)}return s}],
['목둘레 도안','앱이 실제로 만드는 코표','#EEF0F2',()=>{let s='';const n=7,g=10.6,o=13.4;for(let r=0;r<n;r++)for(let c=0;c<n;c++){const d=Math.abs(c-3),cut=r===0?d<3:r===1?d<2:r===2?d<1:false;s+=`<rect x="${f1(o+c*g)}" y="${f1(o+r*g)}" width="8.800" height="8.800" rx="1.600" fill="${cut?'#D3D8DD':r===3&&c===3?'#E4502E':'#17181C'}"></rect>`}return s}],
['감긴 실','선 하나로 감은 실','#E4502E',()=>`<clipPath id="cp#K"><circle cx="50" cy="50" r="30"></circle></clipPath><circle cx="50" cy="50" r="30" fill="none" stroke="#fff" stroke-width="4.600"></circle><g clip-path="url(#cp#K)">${[16,29,42].map(r=>`<circle cx="80" cy="24" r="${r}" fill="none" stroke="#fff" stroke-width="4.600"></circle>`).join('')}<circle cx="26" cy="76" r="42" fill="#E4502E" stroke="#fff" stroke-width="4.600"></circle>${[16,29].map(r=>`<circle cx="26" cy="76" r="${r}" fill="none" stroke="#fff" stroke-width="4.600"></circle>`).join('')}</g>${P('M50 80H104','#fff',4.6)}`],
['뜨개 달','뜨개 무늬로 채운 보름달','#1B1F3B',()=>{let v='';for(let c=0;c<4;c++)for(let r=0;r<4;r++)v+=V(17+c*22,16+r*21,.365,'#D3C9F5');return `<clipPath id="cp#K"><circle cx="50" cy="50" r="33"></circle></clipPath><circle cx="50" cy="50" r="33" fill="#4B4A86"></circle><g clip-path="url(#cp#K)">${v}</g>`}]
];
module.exports=list.map(([t,d,bg,f],i)=>({t,d,bg,svg:(size,k='',r=.225)=>`<svg role="img" aria-label="${t} 아이콘" viewBox="0 0 100 100" width="${size}" height="${size}" style="display:block;flex:none;border-radius:${Math.round(size*r)}px;background:${bg}">${f().replace(/#K/g,k+i+'s'+size)}</svg>`}));

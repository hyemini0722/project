/* 분위기 6 x 그림 4 x 색 12. 아이콘은 역할(색 이름)이 붙은 층으로 만든다: t 바탕무늬, h 강조, b 배경 */
const J=require('./wm3.json');
const n1=v=>String(Math.round(v*10)/10);
const NAMES=['떠봄','실컷','푸르시오','실은','Softcode','Plyful'];
const tf=(d,x,y,sx,sy)=>{let i=0;return d.replace(/-?\d*\.?\d+/g,m=>n1(i++%2?y+m*sy:x+m*sx))};
/* 반 코 모양 */
const H={leaf:'M0 24C-13 19 -26 6 -28 -13C-29 -25 -17 -30 -9.5 -21C-2.5 -12 0 4 0 24Z',
sharp:'M0 26C-14 20 -26 8 -27 -30C-10 -24 0 -8 0 26Z',
bar:'M0 26L-27 -2L-27 -28L0 0Z'};
const V=(h,x,y,s,g=1.3)=>tf(H[h],x-g*s,y,s,s)+tf(H[h],x+g*s,y,-s,s);
const ring=(r)=>`M-2 -2H102V102H-2ZM50 ${50-r}A${r} ${r} 0 1 0 50 ${50+r}A${r} ${r} 0 1 0 50 ${50-r}Z`,disc=r=>`M50 ${50-r}A${r} ${r} 0 1 0 50 ${50+r}A${r} ${r} 0 1 0 50 ${50-r}Z`;
const field=(h,dx,dy,s,ox,oy,hc,hr,g)=>{let t='',hi='';for(let c=0;ox+(c-.6)*dx<100;c++)for(let r=0;oy+(r-.9)*dy<100;r++){const d=V(h,ox+c*dx,oy+r*dy,s,g);c===hc&&r===hr?hi+=d:t+=d}return[t,hi]};
const loops=(xs,w,top,bot)=>xs.map(x=>`M${x-w} ${bot}V${top+w}C${x-w} ${n1(top-w*.3)} ${x+w} ${n1(top-w*.3)} ${x+w} ${top+w}V${bot}`).join('');
/* 작은 코로 짠 그림 */
const knitPx=(rows,on)=>{const n=rows[0].length,m=rows.length,cw=104/n,ch=104/m;let t='',h='';for(let y=0;y<m;y++)for(let x=0;x<n;x++){const d=V('leaf',-2+cw*(x+.5),-2+ch*(y+.55),cw/62);rows[y][x]==='#'?h+=d:t+=d}return[{d:t,r:'t'},{d:h,r:'h'}]};
const PX=[['...........','...........','.##.....##.','.###...###.','.####.####.','.####.####.','..###.###..','...##.##...','....#.#....','...........','...........'],
['...........','...........','..##.##.##.','.#.##.##.##','###########','.#.##.##.##','.#.##.##.##','.#.##.##.##','.#.##.##.##','.#.##.##.##','.#.##.##.##'].map(r=>r),
['...........','..#.....#..','.###...###.','.####.####.','..###.###..','...##.##...','.....#.....','.....#.....','.....#.....','######.....','...........'],
['...........','...#####...','..#######..','.#########.','.#########.','.#########.','.#########.','.#########.','..#######..','...#####...','...........']];
const line=(d,r,s)=>({d,r,s}),fill=(d,r)=>({d,r});
const F=(a)=>[fill(a[0],'t'),fill(a[1],'h')];
const moonFill=(h,s,dx,dy,R)=>{const a=field(h,dx,dy,s,50-dx*2,50-dy*2+4,-1,-1);return[fill(disc(R),'t'),fill(a[0],'h'),{d:ring(R),r:'b',e:1}]};
const lf='M50 60C48 40 38 26 21 21C19 41 29 56 50 60Z',rf='M50 60C52 40 62 26 79 21C81 41 71 56 50 60Z';
const ICON=[
/* 잡지 */[()=>F(field('sharp',26,31,.43,11,6,2,1)),()=>[line(loops([26,50,74],7,34,106),'h',3.6),line('M-4 45H104','t',3.6),line([26,50,74].map(x=>`M${x+7} 56V41C${x+7} 35 ${x+3} 33 ${x} 33`).join(''),'h',3.6)],()=>[fill(V('sharp',50,45,.95),'h'),line('M50 68C50 84 40 88 -4 88','h',2.6)],()=>moonFill('sharp',.33,20,24,33)],
/* 반듯 */[()=>F(field('bar',34,32,.56,16,14,1,1,2)),()=>[line(loops([22,50,78],8,30,106).replace(/C[^V]*V/g,m=>{const q=m.match(/-?[\d.]+/g);return`V${30}H${q[4]}V`}),'h',8),line('M-4 47H104','t',8)],()=>[fill(V('bar',50,42,1.02,2.4),'h'),line('M50 78V74','h',0.1),fill('M46 74H54V104H46Z','t')],()=>[fill('M18 18H82V82H18Z','t'),fill(V('bar',50,52,.86,2.4),'h')]],
/* 실 한 줄 */[()=>{const a=field('leaf',34,37,.5,16,12,1,1,3);return[line(a[0],'t',3.6),line(a[1],'h',4.6)]},()=>[line('M-4 78H14C22 78 22 70 22 62V38C22 24 40 24 40 38V62C40 76 50 76 50 62V38C50 24 68 24 68 38V62C68 72 70 78 78 78H104','h',5.4),line('M-4 46H104','t',4)],()=>[line(lf+rf+'M50 60V70C50 84 38 86 34 78C31 71 40 67 45 74C51 83 62 84 104 80','h',4.6)],()=>[line(disc(32),'h',4.6),line(V('leaf',50,53,.72,2.6),'h',4.6)]],
/* 니트 */[0,1,2,3].map(i=>()=>knitPx(PX[i])),
/* 가늘게 */[()=>[line(V('leaf',50,53,.86,3),'h',2.2),line([26,38].map(k=>`M${50-k} 82H${50-k+0.1}`).join(''),'b',.1)],()=>[line(loops([35,50,65],4.6,36,74),'h',2.2),line('M20 46H80','t',2.2)],()=>[line(tf(lf+rf,14,12,.72,.72)+'M50 55V74','h',2.2),line('M36 74H64','t',2.2)],()=>[line(disc(24),'t',2.2),line(V('leaf',50,52.5,.5,3),'h',2.2)]],
/* 포스터 */[()=>F(field('leaf',58,54,1,-8,-2,1,1,1.6)),()=>[line(loops([14,54,94],11.5,26,110),'h',12),line('M-4 51H104','t',12)],()=>[fill(V('leaf',50,44,1.42,1.2),'h'),line('M50 74V108','h',11)],()=>[...moonFill('leaf',.62,37,36,41)]]
].map(a=>a.map(f=>f().filter(l=>l.d&&(l.s===undefined||l.s>.2))));
/* 손으로 만든 외줄 글자 */
const R=9;const q={
bar:(x,y,w)=>`M${x} ${y}H${x+w}`,
'ㄷ':(x,y,w,h)=>`M${x+w} ${y}H${x+R}Q${x} ${y} ${x} ${y+R}V${y+h-R}Q${x} ${y+h} ${x+R} ${y+h}H${x+w}`,
'ㅂ':(x,y,w,h)=>`M${x} ${y}V${y+h-R}Q${x} ${y+h} ${x+R} ${y+h}H${x+w-R}Q${x+w} ${y+h} ${x+w} ${y+h-R}V${y}M${x} ${y+h*.45}H${x+w}`,
'ㅁ':(x,y,w,h)=>`M${x+R} ${y}H${x+w-R}Q${x+w} ${y} ${x+w} ${y+R}V${y+h-R}Q${x+w} ${y+h} ${x+w-R} ${y+h}H${x+R}Q${x} ${y+h} ${x} ${y+h-R}V${y+R}Q${x} ${y} ${x+R} ${y}Z`,
'ㅅ':(x,y,w,h)=>`M${x} ${y+h}C${x+w*.32} ${y+h*.8} ${x+w*.5} ${y+h*.5} ${x+w*.5} ${y}C${x+w*.5} ${y+h*.5} ${x+w*.68} ${y+h*.8} ${x+w} ${y+h}`,
'ㄹ':(x,y,w,h)=>{const r=Math.min(R,h/4),m=y+h/2;return`M${x} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${m-r}Q${x+w} ${m} ${x+w-r} ${m}H${x+r}Q${x} ${m} ${x} ${m+r}V${y+h-r}Q${x} ${y+h} ${x+r} ${y+h}H${x+w}`},
'ㅋ':(x,y,w,h)=>`M${x} ${y}H${x+w-R}Q${x+w} ${y} ${x+w} ${y+R}C${x+w} ${y+h*.7} ${x+w*.7} ${y+h*.95} ${x+w*.35} ${y+h}M${x} ${y+h*.45}H${x+w-1}`,
'ㅍ':(x,y,w,h)=>`M${x} ${y}H${x+w}M${x} ${y+h}H${x+w}M${x+w*.3} ${y}V${y+h}M${x+w*.7} ${y}V${y+h}`,
'ㄴ':(x,y,w,h)=>`M${x} ${y}V${y+h-R}Q${x} ${y+h} ${x+R} ${y+h}H${x+w}`,
'ㅇ':(x,y,w,h)=>`M${x+w/2} ${y}A${w/2} ${h/2} 0 1 0 ${x+w/2} ${y+h}A${w/2} ${h/2} 0 1 0 ${x+w/2} ${y}Z`};
const v=(x,y,h)=>`M${x} ${y}V${y+h}`;
const SY={떠:x=>q['ㄷ'](x+5,16,24,56)+q['ㄷ'](x+37,16,24,56)+v(x+88,5,90)+`M${x+72} 44H${x+88}`,
봄:x=>q['ㅂ'](x+20,5,56,30)+`M${x+48} 35V50M${x+5} 50H${x+91}`+q['ㅁ'](x+20,66,56,29),
실:x=>q['ㅅ'](x+5,8,54,36)+v(x+84,5,42)+q['ㄹ'](x+18,58,66,37),
컷:x=>q['ㅋ'](x+5,8,46,38)+v(x+86,5,46)+`M${x+66} 28H${x+86}`+q['ㅅ'](x+20,62,62,33),
푸:x=>q['ㅍ'](x+12,10,72,36)+`M${x+5} 64H${x+91}M${x+48} 64V95`,
르:x=>q['ㄹ'](x+16,10,64,50)+`M${x+5} 84H${x+91}`,
시:x=>q['ㅅ'](x+5,14,58,64)+v(x+84,5,90),
오:x=>q['ㅇ'](x+22,6,52,48)+`M${x+48} 54V80M${x+5} 82H${x+91}`,
은:x=>q['ㅇ'](x+24,5,48,33)+`M${x+5} 52H${x+91}`+q['ㄴ'](x+20,66,60,29)};
const LA={S:[46,x=>`M${x+42} 18C${x+38} 6 ${x+8} 4 ${x+8} 24C${x+8} 44 ${x+43} 36 ${x+43} 57C${x+43} 80 ${x+8} 78 ${x+4} 62`],
o:[42,x=>`M${x+21} 32A18 21 0 1 0 ${x+21} 74A18 21 0 1 0 ${x+21} 32Z`],c:[36,x=>`M${x+34} 40C${x+26} 28 ${x+3} 30 ${x+3} 53C${x+3} 76 ${x+26} 78 ${x+34} 66`],
f:[26,x=>`M${x+26} 9C${x+14} 5 ${x+11} 12 ${x+11} 22V74M${x} 33H${x+24}`],t:[26,x=>`M${x+11} 16V62Q${x+11} 74 ${x+25} 73M${x} 33H${x+24}`],
d:[42,x=>`M${x+39} 5V74M${x+39} 53A18 21 0 1 0 ${x+3} 53A18 21 0 1 0 ${x+39} 53`],e:[40,x=>`M${x+3} 52H${x+39}C${x+39} 24 ${x+3} 26 ${x+3} 53C${x+3} 76 ${x+28} 79 ${x+37} 65`],
P:[46,x=>`M${x+5} 74V7H${x+24}C${x+50} 7 ${x+50} 44 ${x+24} 44H${x+5}`],l:[12,x=>`M${x+5} 5V74`],y:[38,x=>`M${x+3} 32V52Q${x+3} 74 ${x+19} 74Q${x+35} 74 ${x+35} 52V32M${x+35} 52V80Q${x+35} 95 ${x+18} 95Q${x+9} 95 ${x+5} 89`],u:[38,x=>`M${x+3} 32V54Q${x+3} 74 ${x+19} 74Q${x+35} 74 ${x+35} 54V32V74`]};
const mono=n=>{let x=0,d='';if(n[0]>'z')for(const c of n){d+=SY[c](x);x+=104}else for(const c of n){d+=LA[c][1](x);x+=LA[c][0]+13}return{w:n[0]>'z'?x-8:x-10,h:n[0]>'z'?100:n==='Plyful'?100:80,d:d.replace(/-?\d+\.\d+/g,n1),s:9.5}};
const pix=i=>{const p=J.px[i],cw=10,ch=8.6;let d='';p.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='1')d+=V('leaf',x*cw+5,y*ch+5.2,.19)}));return{w:p[0].length*cw,h:n1(p.length*ch+1.5),d,s:0}};
const WM=[J.f[0],J.f[1],NAMES.map(mono),NAMES.map((_,i)=>pix(i)),J.f[4],J.f[5]];
const PAL=[['버건디','#4A1524','#7D2B40','#FFC9D2','#8E2440'],['꿀','#F2A20C','#FFCF55','#FFFFFF','#8F5600','#2E1D00'],['밤하늘','#1B1F3B','#4B4A86','#D3C9F5','#4B4A9A'],['코발트','#2546B8','#5F7FE6','#FFC9D3','#2546B8'],['새싹','#DDEFD8','#9ACBA0','#1E6B54','#1E6B54'],['먹','#17181C','#44474F','#F4F5F7','#17181C'],['토마토','#D9472B','#F08B70','#FFF3EA','#C93C22'],['하늘','#CFE0EF','#97BBDA','#1F3A5F','#235C93'],['숲','#12382E','#2E6552','#D7F06B','#17614C'],['초콜릿','#3A241E','#6B473B','#B9D3EA','#6B3F30'],['라일락','#D9D0F2','#AE9EDD','#3A2C78','#5A45AE'],['분홍','#FFD0DA','#F39BB0','#B3203F','#B3203F']].map(([n,b,t,h,ac,on])=>({n,b,t,h,ac,on:on||h}));
const lay=(L,p)=>L.map(l=>`<path d="${l.d}" ${l.s?`fill="none" stroke="${p[l.r]}" stroke-width="${l.s}" stroke-linecap="round" stroke-linejoin="round"`:`fill="${p[l.r]}"${l.e?' fill-rule="evenodd"':''}`}></path>`).join('');
const icon=(m,k,p,size,r=.225)=>`<svg role="img" aria-label="앱 아이콘" viewBox="0 0 100 100" width="${size}" height="${size}" style="display:block;flex:none;border-radius:${Math.round(size*r)}px;background:${p.b}">${lay(ICON[m][k],p)}</svg>`;
const word=(m,i,k,c)=>{const w=WM[m][i];return`<svg role="img" aria-label="${NAMES[i]}" viewBox="0 0 ${w.w} ${w.h}" width="${n1(w.w*k)}" height="${n1(w.h*k)}" style="display:block;max-width:100%"><path d="${w.d}" ${w.s?`fill="none" stroke="${c}" stroke-width="${w.s}" stroke-linecap="round" stroke-linejoin="round"`:`fill="${c}"`}></path></svg>`};
module.exports={NAMES,ICON,WM,PAL,icon,word,lay};

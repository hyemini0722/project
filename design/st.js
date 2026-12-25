const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.setContent('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@700&display=swap"><p style="font-family:Noto Sans KR;font-weight:700">오늘은 뭐 뜨지 한코</p>');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
const mk=(W,H,C,bands,texts)=>p.evaluate(([W,H,C,bands,texts])=>{
 const G=Array.from({length:H},()=>Array(W).fill('r'));
 const rose=(x,y)=>{const a=Math.min(Math.abs(x),Math.abs(y)),b=Math.max(Math.abs(x),Math.abs(y));return a>=1&&a<b&&a<=4&&b<=8&&a>=b-4};
 for(const [k,y0,bg,fg,f2] of bands){const h={rose:21,pee:5,dia:9,line:1}[k];for(let y=0;y<h;y++)for(let x=0;x<W;x++){const cx=x-Math.floor(W/2);let v=bg;
  if(k==='rose'){const m=((cx%24)+36)%24-12,yy=y-10;if(rose(m,yy))v=fg;const d=Math.abs(Math.abs(m)-12)+Math.abs(yy);if(d<=1||d===3)v=f2;if(y===0||y===20)v=(x%2?fg:bg)}
  if(k==='pee'){const m=((cx%4)+4)%4;if(y===2?m!==2:(y===1||y===3)?m===0:false)v=fg}
  if(k==='dia'){const m=Math.abs(((cx%10)+15)%10-5),d=m+Math.abs(y-4);if(d===4)v=fg;if(d<=1)v=f2}
  if(k==='line')v=fg;
  if(y0+y<H)G[y0+y][x]=v}}
 for(const [t,cx,top,size,col] of texts){const c=document.createElement('canvas');c.width=W;c.height=size*2;const g=c.getContext('2d',{willReadFrequently:true});g.font=`700 ${size}px "Noto Sans KR"`;g.textAlign='center';g.textBaseline='top';g.fillText(t,cx,2);const d=g.getImageData(0,0,W,size*2).data;for(let y=0;y<size*2;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>118&&G[top+y])G[top+y][x]=col}
 const s=C.s,cv=document.createElement('canvas');cv.width=W*s;cv.height=H*s;const g=cv.getContext('2d');g.fillStyle=C.under;g.fillRect(0,0,cv.width,cv.height);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){g.fillStyle=C.d[G[y][x]];g.fillRect(x*s,y*s,s+1,s+1)}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){g.fillStyle=C[G[y][x]];const X=x*s,Y=y*s;for(const m of [0,1]){g.beginPath();const q=(u,v)=>[X+(m?s-u*s:u*s),Y+v*s];g.moveTo(...q(.03,-.12));g.quadraticCurveTo(...q(.02,.35),...q(.46,.98));g.lineTo(...q(.48,1.22));g.lineTo(...q(.48,.62));g.quadraticCurveTo(...q(.4,.2),...q(.16,-.16));g.closePath();g.fill()}}
 return cv.toDataURL('image/webp',.8)},[W,H,C,bands,texts]);
const sv=(n,u)=>fs.writeFileSync('/home/user/design2/up/'+n+'.webp',Buffer.from(u.split(',')[1],'base64'));
const C={s:14,d:{r:'#b5121f',w:'#e3cfc9',p:'#d9809f',g:'#074a36'},under:'#a5101c',r:'#e4202c',w:'#fff6f2',p:'#ffb0cb',g:'#0b6b4f'};
sv('k-web',await mk(160,72,C,[['pee',2,'r','p'],['rose',9,'w','r','g'],['pee',32,'r','p'],['dia',61,'g','p','w'],['line',59,'r','w'],['line',71,'r','w']],[['오늘은 뭐 뜨지',80,35,22,'w']]));
sv('k-phone2',await mk(66,78,{...C,s:12},[['rose',56,'w','r','g'],['line',52,'r','p']],[['오늘은',33,3,21,'w'],['뭐 뜨지',33,27,19,'w']]));
sv('k-band',await mk(96,21,C,[['rose',0,'w','r','g']],[]));
sv('k-dia',await mk(100,9,C,[['dia',0,'g','p','w']],[]));
await b.close()})()

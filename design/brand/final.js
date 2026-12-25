/* 고른 로고 3개를 2안 앱 화면에 입힌다 */
const fs=require('fs'),{build}=require('./mix.js'),{S,A,needle,ball,lay}=require('./combo.js');
const OUT='/home/user/design4/project/';
const ids=JSON.parse(fs.readFileSync('/tmp/f/ic/brand-urls.json'));
fs.writeFileSync('/tmp/f/ic/lib-brand.js',fs.readFileSync('/tmp/f/lib.js','utf8').replace("'/tmp/f/urls.json'","'/tmp/f/ic/brand-urls.json'").replace("'/home/user/design3/project/'",`'${OUT}'`));
const L=require('./lib-brand.js');
const src=fs.readFileSync('/tmp/f/g.js','utf8').split('\n'),i2=src.findIndex(l=>l.includes('=== 2안')),i3=src.findIndex(l=>l.includes('=== 3안'));
const head=src.slice(0,i2).join('\n').replace(/require\('\.\/lib\.js'\)/,'L0').replace(/\/\* =+ 1안[\s\S]*$/,'');
const P={b:'#DDEFD8',h:'#1E6B54',a:'#3DA271'},DK={b:'#1E6B54',h:'#DDEFD8',a:'#FFD97A'},W={...P,b:'#fff'};
const n1=v=>String(Math.round(v*10)/10);
const PK=[['실은',3,'한 가닥','ㄹ에서 나온 실이 은까지 이어져요'],['푸르시오',2,'엇갈린 바늘','ㅅ은 바늘 두 개, ㅇ은 실뭉치예요'],['실은',2,'엇갈린 바늘','ㅅ은 바늘 두 개, ㅇ은 실뭉치예요']];
const logo=(o,k,h,p)=>{const w=o[0].length*104+2;return`<svg role="img" aria-label="${o[0]}" viewBox="-6 -9 ${w} 117" height="${h}" width="${n1(w*h/117)}" style="display:block;flex:none">${lay(build(o[0],o[1],k),p)}</svg>`};
const crop=(ls,x,y,z)=>(p,s)=>`<svg role="img" aria-label="앱 아이콘" viewBox="${x} ${y} ${z} ${z}" width="${s}" height="${s}" style="display:block;flex:none;border-radius:${Math.round(s*.225)}px;background:${p.b}">${lay(ls,p)}</svg>`;
/* 글자 없는 그림 아이콘 */
const disc=(x,y,r)=>A(`M${x} ${y-r}A${r} ${r} 0 1 0 ${x} ${y+r}A${r} ${r} 0 1 0 ${x} ${y-r}Z`,'b');
const X=(y=0)=>[...needle(14,90+y,86,8+y,'h',5.5,6),...needle(86,90+y,14,8+y,'h',5.5,6)];
const ART=[
 [/* 실뭉치에서 풀린 실이 화면 밖으로 */[...ball(50,50,29,'h',5.5),S('M50 79H120','a',5.5)],
  /* 실이 단을 쌓듯 접히고 실뭉치로 */[S('M-20 88H80A11 11 0 0 0 80 66H20A11 11 0 0 1 20 44H36','a',5.5),...ball(59,29,23,'h',5.2)]],
 [[...X(),disc(50,49,28.5),...ball(50,49,25,'a',5.5)],
  /* 바늘 두 개와 그 사이로 지나는 실 */[...needle(24,92,68,4,'h',5.5,6),...needle(76,92,32,4,'h',5.5,6),S('M-20 66C2 50 16 50 28 60S50 76 60 64S84 46 120 62','a',5.5)]],
 [/* 바늘 하나를 꽂은 실뭉치, 풀린 실 */[...needle(12,88,90,10,'h',5.5,6),disc(52,48,30.5),...ball(52,48,27,'a',5.5),S('M52 75C62 88 84 88 120 88','a',5.5)],
  /* 엇갈린 바늘과 아래로 풀리는 실 */[...X(-4),S('M37 67C50 80 52 88 50 120','a',5.3),disc(50,45,27.5),...ball(50,45,24,'a',5.3)]]];
const IC=ART.map(r=>r.map(l=>crop(l,-10,-10,120)));
const B2={};
PK.forEach((o,j)=>{const n='f'+(j+1),y=j*1010;
let b=src.slice(i2,i3).join('\n').replace("C='#d8433b',CB='#fdeeec'","C='#1E6B54',CB='#E3F1DE'").replace(/#b5322b/g,'#1E6B54').replace(/#fbe0dd/g,'#CBE5C6').replace(/2-(home|pattern|knit|list)/g,n+'-$1').replace(/'2안 /g,`'${j+1}. ${o[0]} `);
/* 로고 줄: 검색 위 */
b=b.replace('<header style="flex:none;padding:12px 8px 8px 16px;${row}gap:4px">','<div style="flex:none;height:52px;padding:6px 8px 0 16px;box-sizing:border-box;${row}${sb}">${LOGO}${ia(\'#\',\'알림\',\'bell\')}</div>\n<header style="flex:none;padding:4px 16px 10px;${row}">').replace("</label>${ia('#','알림','bell')}</header>",'</label></header>').replace('background:#f4f4f5;border-radius:10px','background:#f1f4f0;border-radius:12px');
new Function('L0','require','LOGO',head+'\n'+b)(L,require,IC[j][0](P,38).replace('앱 아이콘',o[0]));
for(const [f,x] of [['home',720],['list',1190],['knit',1660],['pattern',2130]]){const k=`${n}-${f}.dc.html`;B2[k]={...L.B[k],x,y}}
const lb=x=>`<span style="display:block;font-size:14px;color:#5f5f5f;margin-top:8px;text-align:center">${x}</span>`;
L.add(`${n}-brand`,`${j+1}. ${o[0]}, ${o[2]}`,{x:0,y,w:640,h:844,r:0,body:`<div style="height:330px;background:${P.b};display:grid;place-items:center">${logo(o,.46,o[0].length>2?142:186,P)}</div><div style="padding:30px 40px 0"><h1 style="margin:0;font-size:26px;font-weight:700;letter-spacing:-.04em">${j+1}. ${o[0]}, ${o[2]}</h1><p style="margin:4px 0 26px;font-size:16px;color:#5f5f5f">${o[3]}</p><div style="display:flex;gap:28px;align-items:flex-end"><div>${IC[j][0](P,150)}${lb('아이콘 가')}</div><div>${IC[j][1](P,150)}${lb('아이콘 나')}</div><div style="display:grid;grid-template-columns:auto auto;gap:14px;margin-bottom:29px">${IC[j][0](P,60)}${IC[j][1](P,60)}${IC[j][0](DK,60)}${IC[j][1](DK,60)}</div></div><div style="margin-top:28px;display:flex;gap:14px"><div style="flex:1;height:84px;border-radius:18px;background:${DK.b};display:grid;place-items:center">${logo(o,.6,46,DK)}</div><div style="flex:1;height:84px;border-radius:18px;box-shadow:inset 0 0 0 1px #dfe5dd;display:grid;place-items:center">${logo(o,.6,46,W)}</div></div></div>`});
B2[`${n}-brand.dc.html`]={...L.B[`${n}-brand.dc.html`],radius:0,is_interactive:undefined};
});
module.exports=B2;Object.defineProperty(B2,"kit",{enumerable:false,value:{logo,IC,PK,P}});

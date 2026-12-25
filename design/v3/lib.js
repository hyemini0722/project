const fs=require('fs'),U=JSON.parse(fs.readFileSync('/tmp/f/urls.json')),out='/home/user/design3/project/',PH='/tmp/n/node_modules/@phosphor-icons/core/assets/';
const T='#191919',S='#666666',LN='#ececec';
const I=(n,s=24,w='regular',st='')=>{const f=PH+w+'/'+n+(w==='regular'?'':'-'+w)+'.svg';return fs.readFileSync(f,'utf8').replace('<svg ',`<svg aria-hidden="true" width="${s}" height="${s}" style="flex:none;display:block;${st}" `).replace(/\/>/g,m=>m).replace(/<(path|circle|rect|line|polyline|polygon|ellipse)([^>]*)\/>/g,'<$1$2></$1>')};
const B={},order=[];
const row='display:flex;align-items:center;',sb='justify-content:space-between;';
const img=(n,alt,st)=>`<img src="${U[n]}" alt="${alt}" style="display:block;${st}">`;
const cov=(n,alt,st='')=>img(n,alt,`width:100%;height:100%;object-fit:cover;${st}`);
const a=(h,t,st='',x='')=>`<a href="${h}" ${x} style="${st}">${t}</a>`;
const ia=(h,l,ic,st='',s=24,w)=>`<a href="${h}" aria-label="${l}" style="width:44px;height:44px;display:grid;place-items:center;flex:none;${st}">${I(ic,s,w)}</a>`;
const t=(tag,s,w,txt,st='')=>`<${tag} style="margin:0;font-size:${s}px;font-weight:${w};${st}">${txt}</${tag}>`;
const LOG=`const M={44:['47.3','57','68.6',10],55:['47.3','58','69.6',10],66:['47.3','59','70.6',10],77:['47.3','60','71.6',11],88:['47.3','61','72.6',11]};`;
function add(f,title,o){const{w=390,h=844,r=0,x,y,bg='#fff',body,js='return {}',state='{}',web,css=''}=o;
B[f+'.dc.html']={x,y,w,h,title,...(web?{expand:'fill'}:{radius:28}),is_interactive:true};order.push(f+'.dc.html');
fs.writeFileSync(out+f+'.dc.html',`<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><title>${title}</title><script src="./support.js"></script></head><body>
<x-dc><helmet><style>@font-face{font-family:Pret;src:url("${U.pretendard}") format("woff2");font-weight:45 920}body{margin:0}a{color:inherit;text-decoration:none}a:hover{opacity:.8}button{font:inherit;color:inherit;cursor:pointer;letter-spacing:inherit}*{scrollbar-width:none}${css.replace(/<.?style>/g,'')}</style></helmet>
<div style="${web?'min-height:100%;':`width:${w}px;height:${h}px;overflow:hidden;`}box-sizing:border-box;position:relative;background:${bg};color:${T};font-family:Pret,'Pretendard Variable',Pretendard,'Apple SD Gothic Neo','Noto Sans KR',sans-serif;font-size:15px;line-height:1.45;letter-spacing:-.02em;word-break:keep-all;display:flex;flex-direction:column">${body.trim()}</div></x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic { constructor(p){super(p);this.state=${state}} renderVals(){${js}} }
</script></body></html>`)}
const TAB=[['house','홈'],['plus-circle','만들기'],['needle','뜨는 중'],['users-three','같이'],['user','마이']];
const tabs=(on,home,knit,o={})=>`<nav aria-label="아래 메뉴" style="flex:none;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:7px 8px 22px;background:#fff;border-top:1px solid ${LN};${o.st||''}">${TAB.map(([i,l],k)=>`<a href="${[home,'#','#','#','#'][k]===undefined?'#':[home,o.make||'#',knit,'#','#'][k]}" ${k===on?'aria-current="page"':''} style="display:grid;justify-items:center;gap:2px;padding:4px 0;font-size:11px;font-weight:${k===on?700:500};color:${k===on?(o.c||T):'#707070'}">${I(i,25,k===on?'fill':'regular')}${l}</a>`).join('')}</nav>`;
/* 목둘레 코표: 149~158단 */
function chart(W,c){const cols=26,rows=9,x0=0,cw=(W-34)/cols,rh=cw*1.28,H=rows*rh;let g='';for(let r=0;r<rows;r++){const n=150+r,y=H-(r+1)*rh;const d=n-153,half=n<153?0:7+(d>=2?2:0)+(d>=4?2:0);
for(let k=0;k<cols;k++){const m=Math.abs(k-12.5);const gone=n===153?false:m<half,now=n===153;if(gone)continue;const bo=(now&&m<7)||(n===155&&m<9)||(n===157&&m<11);g+=`<rect x="${(x0+k*cw+.6).toFixed(1)}" y="${(y+.6).toFixed(1)}" width="${(cw-1.2).toFixed(1)}" height="${(rh-1.2).toFixed(1)}" rx="2" fill="{{ c${n} }}"></rect>`;if(bo)g+=`<circle cx="${(x0+(k+.5)*cw).toFixed(1)}" cy="${(y+rh/2).toFixed(1)}" r="${(cw*.17).toFixed(1)}" fill="{{ d${n} }}"></circle>`}
g+=`<text x="${W-26}" y="${(y+rh/2+4).toFixed(1)}" font-size="12" font-weight="500" fill="{{ t${n} }}">${n}</text>`}
return `<svg role="img" aria-label="150단부터 158단까지의 코표. 지금 153단은 가운데 14코를 덮어씌워요" viewBox="0 0 ${W} ${H.toFixed(0)}" style="display:block;width:100%">${g}</svg>`}
/* 옷 모양: 몸판은 87%까지, 소매는 아직 */
const SW={body:'M70 34 C78 30 92 24 98 20 C104 36 136 36 142 20 C148 24 162 30 170 34 L172 196 C150 200 90 200 68 196 Z',l:'M68 35 C48 44 40 62 34 92 L18 168 L42 176 L66 104 Z',r:'M172 35 C192 44 200 62 206 92 L222 168 L198 176 L174 104 Z'};
const sweater=(w,c,id)=>`<svg role="img" aria-label="몸판은 153단까지 떴고 소매는 아직인 스웨터 그림" viewBox="10 12 220 194" width="${w}" style="display:block"><defs><clipPath id="${id}"><rect x="0" y="54" width="240" height="160"></rect></clipPath></defs><path d="${SW.l}" fill="${c.off}"></path><path d="${SW.r}" fill="${c.off}"></path><path d="${SW.body}" fill="${c.off}"></path><path d="${SW.body}" fill="${c.on}" clip-path="url(#${id})"></path></svg>`;
/* 조각 도식 */
const schem=(w,c)=>`<svg role="img" aria-label="앞판 조각의 폭과 높이" viewBox="0 0 250 250" width="${w}" style="display:block"><path d="M30 14 L88 14 C92 42 138 42 142 14 L200 14 L200 214 L30 214 Z" fill="${c.fill}"></path><path d="M30 196 H200" stroke="#fff" stroke-width="2"></path><g fill="none" stroke="#8a8a8a" stroke-width="1"><path d="M214 14 V214 M210 14 H218 M210 214 H218 M30 226 H200 M30 222 V230 M200 222 V230"></path></g><g font-size="11" fill="#444"><text x="115" y="243" text-anchor="middle">{{ wid }}cm, {{ cast }}코</text><text x="222" y="112">{{ len }}cm</text><text x="222" y="126">{{ rows }}단</text><text x="115" y="118" text-anchor="middle" font-size="13" font-weight="600">앞판</text></g></svg>`;
/* 동시에 뜨는 작품 */
const PJ=[{img:'lilac',t:'라운드 스웨터',s:'스웨터',part:'앞판',n:153,all:174,when:'오늘',yarn:'연보라 DK',tool:'대바늘 4mm'},{img:'mustard',t:'머스터드 넥워머',s:'넥워머',part:'한 장',n:41,all:60,when:'어제',yarn:'겨자색 벌키',tool:'대바늘 8mm'},{img:'greysock',t:'꽈배기 양말',s:'양말',part:'둘째 짝',n:12,all:70,when:'3일 전',yarn:'회색 양말실',tool:'대바늘 2.5mm'},{img:'mouse',t:'생쥐 인형',s:'인형',part:'몸통',n:9,all:24,when:'지난주',yarn:'회색 면사',tool:'코바늘 3mm'}];
module.exports={PJ,fs,U,out,T,S,LN,I,B,order,row,sb,img,cov,a,ia,t,add,tabs,chart,sweater,schem};

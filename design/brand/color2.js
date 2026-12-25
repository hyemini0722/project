/* 두 색만 쓰는 조합. 아이콘 나를 가늘게 다듬음 */
const {kit:{logo,PK}}=require('./final.js'),{needle}=require('./combo.js'),{chromium}=require('playwright'),fs=require('fs');
const font=`@font-face{font-family:P;font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync('/home/user/design4/up/pretendard.woff2').toString('base64')})}`;
const C=[['라임, 딥그린','#D8F06A','#12402F'],['딥그린, 라임','#12402F','#D8F06A'],['핑크, 토마토','#FFCBD9','#D42A1C'],['하늘, 초콜릿','#BBDDFB','#4B2116'],
['라일락, 딥그린','#D2C3FF','#12402F'],['코발트, 핑크','#2442DB','#FFC6DA'],['민트, 버건디','#B9EACF','#6E1236'],['버터, 코발트','#FFE883','#2442DB']];
const cx=53,cy=45,r=29,q=(a,k=1)=>[cx+r*k*Math.cos(a*Math.PI/180),cy+r*k*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(' ');
const strands=`M${q(205)}Q${q(262,.42)} ${q(303)}M${q(176)}Q${q(290,.16)} ${q(332)}M${q(148)}Q${q(20,.05)} ${q(2)}M${q(120)}Q${q(50,.42)} ${q(32)}`;
const nd=needle(8,90,96,2,'h',3.4,4.8).map(l=>`<path d="${l.d}"/>`).join('');
const icon=(b,f,fill)=>`<svg viewBox="-10 -10 120 120" style="display:block;width:100%;background:${b}" fill="${f}">${nd}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill?f:b}" stroke="${f}" stroke-width="3.3"/><g fill="none" stroke-linecap="round" stroke-width="${fill?2.8:2.8}"><path d="${strands}" stroke="${fill?b:f}"/><path d="M${cx} ${cy+r}C71 ${cy+r} 68 90 87 90H125" stroke="${f}" stroke-width="3.3"/></g></svg>`;
const page=(fill)=>`<style>${font}*{box-sizing:border-box}body{margin:0;width:1200px;height:900px;background:#fff;font-family:P;color:#171717;padding:44px 48px;display:grid;grid-template-columns:repeat(4,1fr);gap:36px 28px;align-content:start}.i{border-radius:58px;overflow:hidden}.l{height:92px;border-radius:20px;display:grid;place-items:center;margin-top:12px}b{display:block;font-size:22px;font-weight:600;margin-top:12px;letter-spacing:-.03em}</style>${C.map(([n,b,f],j)=>`<div><div class="i">${icon(b,f,fill)}</div><div class="l" style="background:${b}">${logo(PK[0],.5,62,{b,h:f,a:f})}</div><b>${j+1}. ${n}</b></div>`).join('')}`;
module.exports={icon,C};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:900},deviceScaleFactor:2});for(const f of [0,1]){await p.setContent(page(f));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`/tmp/f/sh/c2-${f}.png`})}await b.close()})();

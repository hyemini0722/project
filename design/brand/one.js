const {kit:{logo,IC,PK,P}}=require('./final.js'),{chromium}=require('playwright'),fs=require('fs');
const f=fs.readdirSync('/home/user/design4/up').find(x=>/pretendard/i.test(x));
const font=f?`@font-face{font-family:P;font-weight:100 900;src:url(data:font/woff2;base64,${fs.readFileSync('/home/user/design4/up/'+f).toString('base64')})}`:'';
const n=(x)=>`<b>${x}</b>`;
const html=`<style>${font}*{box-sizing:border-box}body{margin:0;width:1200px;height:800px;background:#fff;font-family:P;color:#171717;padding:44px 48px}h2{font-size:28px;margin:0 0 18px;letter-spacing:-.03em}.r{display:grid;gap:24px}.c{background:${P.b};border-radius:24px;height:220px;display:grid;place-items:center}b{display:block;text-align:center;font-size:30px;margin-top:10px}.i{display:grid;justify-items:center}</style>
<h2>이름</h2><div class="r" style="grid-template-columns:repeat(3,1fr);margin-bottom:38px">${PK.map((o,j)=>`<div><div class="c">${logo(o,.5,o[0].length>2?86:130,P)}</div>${n(j+1)}</div>`).join('')}</div>
<h2>아이콘</h2><div class="r" style="grid-template-columns:repeat(4,1fr)">${[IC[0][0],IC[0][1],IC[1][0],IC[1][1]].map((c,j)=>`<div class="i">${c(P,200)}${n('가나다라'[j])}</div>`).join('')}</div>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:800},deviceScaleFactor:2});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);fs.mkdirSync('/mnt/project-files/logo/',{recursive:true});await p.screenshot({path:'/mnt/project-files/logo/이름과 아이콘 고르기.png'});await p.screenshot({path:'/tmp/f/sh/one.png'});await b.close()})();

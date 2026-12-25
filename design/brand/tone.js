/* 붉은 기를 뺀 색 여섯 가지 */
const {phone,L}=require('./low.js'),{data,css}=require('./head.js'),{chromium}=require('playwright');
/* 이름, 선과 버튼, 연한 바탕, 더 연한 바탕 */
const Q=[['연분홍, 밤색','#5B4139','#F5E4E0','#FBF5F3'],['연분홍, 먹색','#35312F','#F5E3E1','#FAF6F5'],['우유, 모카','#80604F','#F0E6DC','#FAF6F1'],['연보라, 자두','#654459','#EFE4EC','#F9F5F8'],['버터, 밤색','#5C4A33','#F5EBCB','#FBF8EE'],['물안개, 청회색','#3F5666','#E0E9ED','#F4F7F8']];
const tone=(c,v)=>phone([0,0,c[1],c[2],c[3]],v).replace(/#(efe6e3|f0e4e0|ecdeda|ecdfdb)/g,c[2]).replace(/#faf5f3/g,c[3]);
module.exports={Q,tone};
if(require.main===module)(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1330,height:1890},deviceScaleFactor:1.7});
const v=Object.keys(L).find(k=>k[0]===(process.argv[2]||'2'));
await p.setContent(data(`${css}<style>.h{font-size:20px;letter-spacing:-.035em}.pg{padding:40px;display:grid;grid-template-columns:repeat(3,390px);gap:40px;font-family:Pret}.ph{border-radius:36px;overflow:hidden;box-shadow:0 0 0 1px #dedede}.pg h3{margin:0 0 12px;font-size:24px;font-weight:600;letter-spacing:-.03em}</style><div class="pg">${Q.map((c,i)=>`<div><h3>${'가나다라마바'[i]}. ${c[0]}</h3><div class="ph">${tone(c,v)}</div></div>`).join('')}</div>`));
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:'/tmp/f/sh/tone.png'});await b.close()})();

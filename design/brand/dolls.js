/* 인형 선 그림: 뒤에서 앞으로 겹쳐 그린다 */
const el=(x,y,a,b=a,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
const limbs=el(31,63,6,13,28)+el(69,63,6,13,-28),legs=el(35,85,8.5,9.5,18)+el(65,85,8.5,9.5,-18),body=el(50,68,18,20);
const face=(y,m)=>`<g stroke-width=".9">${m}</g><g fill="currentColor" stroke="none"><circle cx="42" cy="${y}" r="1.500"/><circle cx="58" cy="${y}" r="1.500"/></g>`;
const D={bear:limbs+body+legs+el(33,16,7.5)+el(67,16,7.5)+el(50,30,22,19)+el(50,36,8,5.8)+face(28,'<path d="M50 35V38M46.500 39.500Q50 42 53.500 39.500"/><path d="M47.800 33.500H52.200L50 35.500Z" fill="currentColor"/>'),
bunny:limbs+body+legs+el(41,16,5,13.5,-7)+el(59,16,5,13.5,7)+el(50,34,20,17)+face(33,'<path d="M48.300 37.500L50 39L51.700 37.500M50 39V41M47 42Q50 44 53 42"/>'),
cat:`<path d="M66 82C84 84 88 70 82 60" fill="none"/>`+limbs+body+legs+'<path d="M30 25L31 8Q32 6 34 8L45 17ZM70 25L69 8Q68 6 66 8L55 17Z"/>'+el(50,31,22,18)+face(30,'<path d="M48.300 34.500L50 36L51.700 34.500M50 36Q48.500 39 46 38M50 36Q51.500 39 54 38M33 34L25 33M33 37L26 38.500M67 34L75 33M67 37L74 38.500"/>')};
const doll=(k,f,s,w=1.4,bg='#fdf8f7')=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}" style="color:${f}" fill="${bg}" stroke="${f}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${D[k]}</svg>`;
module.exports={D,doll};
if(require.main===module)(async()=>{const b=await require('playwright').chromium.launch(),p=await b.newPage({viewport:{width:900,height:320}});await p.setContent('<body style="background:#F5E4E0;display:flex;gap:10px">'+Object.keys(D).map(k=>doll(k,'#5B4139',280,1.1)).join(''));await p.screenshot({path:'/tmp/f/sh/dolls.png'});await b.close()})();

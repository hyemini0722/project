import json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as iv
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from PIL import Image,ImageDraw,ImageFont
F='/tmp/f/ft/';PR='/tmp/n/node_modules/pretendard/dist/public/variable/PretendardVariable.ttf'
NM=['떠봄','실컷','푸르시오','실은','Softcode','Plyful']
# 분위기: (한글 글꼴, 굵기, 자간, 영문 글꼴, 굵기, 자간)
M={0:(F+'SongM.ttf',0,-.02,F+'InstS.ttf',0,-.01),1:(PR,720,-.05,PR,700,-.035),4:(F+'GowunDodum.ttf',0,.05,F+'Outfit.ttf',300,.03),5:(F+'BlackHanSans-Regular.ttf',0,-.02,F+'Bric.ttf',800,-.03)}
C={}
def load(p,w):
    if (p,w) not in C:
        t=TTFont(p)
        if 'fvar' in t:t=iv(t,{**{x.axisTag:x.defaultValue for x in t['fvar'].axes},'wght':w})
        C[p,w]=t
    return C[p,w]
out={}
for m,(kp,kw,ks,lp,lw,ls) in M.items():
    out[m]=[]
    for n in NM:
        ko=ord(n[0])>999;t=load(kp,kw) if ko else load(lp,lw);sp=ks if ko else ls
        gs=t.getGlyphSet();cm=t.getBestCmap();em=t['head'].unitsPerEm
        def draw(p,f):
            x=0
            for c in n:
                g=gs[cm[ord(c)]];g.draw(TransformPen(p,f(x)));x+=g.width+sp*em
        b=BoundsPen(gs);draw(b,lambda x:(1,0,0,1,x,0));X0,Y0,X1,Y1=b.bounds
        s=100/(Y1-Y0) if ko else 80/(t['OS/2'].sCapHeight or em*.7)
        p=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.'));draw(p,lambda x:(s,0,0,-s,(x-X0)*s,Y1*s))
        out[m].append(dict(w=round((X1-X0)*s,1),h=round((Y1-Y0)*s,1),d=p.getCommands(),s=0))
G='/tmp/n2/node_modules/galmuri/dist/Galmuri14.ttf';px=[]
for n in NM:
    f=ImageFont.truetype(G,15);im=Image.new('1',(200,26));ImageDraw.Draw(im).text((2,2),n,fill=1,font=f);im=im.crop(im.getbbox())
    px.append([''.join('1' if im.getpixel((x,y)) else '0' for x in range(im.width)) for y in range(im.height)])
json.dump(dict(f=out,px=px),open('wm3.json','w'),ensure_ascii=False)
for p in px[:2]+px[4:5]:print('\n'.join(p).replace('0','.').replace('1','#'))

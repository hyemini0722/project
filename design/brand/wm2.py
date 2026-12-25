import json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as iv
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
F='/tmp/f/ft/'
N=[('Midknit','Fraunces',600),('실은','SongM',0),('Softcode','SpaceG',600),('한단만더','PRET',750),('Knitch','Bric',700),('겉안','PRET',500),('Plyful','Outfit',600),('실화','Hahmlet5Bwght5D',600),('Knotyet','InstS',0),('실없이','GowunBatang-Bold',0),('떠봄','PRET',700),('실컷','PRET',800),('푸르시오','Hahmlet5Bwght5D',600)]
o=[]
for n,f,W in N:
    t=TTFont('/tmp/n/node_modules/pretendard/dist/public/variable/PretendardVariable.ttf' if f=='PRET' else F+f+'.ttf')
    if 'fvar' in t:t=iv(t,{**{x.axisTag:x.defaultValue for x in t['fvar'].axes},'wght':W})
    gs=t.getGlyphSet();cm=t.getBestCmap();x=0
    def run(p,s,ox,oy):
        x=0
        for c in n:
            g=gs[cm[ord(c)]];g.draw(TransformPen(p,(s,0,0,-s,(x-ox)*s,oy*s)));x+=g.width*(.97 if ord(c)>999 else 1)
    b=BoundsPen(gs)
    x=0
    for c in n:
        g=gs[cm[ord(c)]];g.draw(TransformPen(b,(1,0,0,1,x,0)));x+=g.width*(.97 if ord(c)>999 else 1)
    X0,Y0,X1,Y1=b.bounds;s=100/(Y1-Y0) if ord(n[0])>999 else 78/(gs['H'].height if 0 else t['OS/2'].sCapHeight)
    p=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.'));run(p,s,X0,Y1)
    o.append(dict(n=n,h=round((Y1-Y0)*s,1),w=round((X1-X0)*s,1),d=p.getCommands()))
json.dump(o,open('wm2.json','w'),ensure_ascii=False);print([(q['n'],q['w'],len(q['d'])) for q in o])

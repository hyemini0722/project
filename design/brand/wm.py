import json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont as iv
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
F='/tmp/f/ft/'
N=[('떠봄','Jua-Regular'),('본뜨개','DoHyeon-Regular'),('보고뜨개','PRET'),('첫코','BagelFatOne-Regular'),('실컷','BlackHanSans-Regular'),('다떴다','Jua-Regular'),('떠볼까','GowunBatang-Bold'),('코잡이','Gugi-Regular'),('푸르시오','Hahmlet5Bwght5D'),('뜨니','PRET')]
o=[]
for n,f in N:
    t=TTFont('/tmp/n/node_modules/pretendard/dist/public/variable/PretendardVariable.ttf' if f=='PRET' else F+f+'.ttf')
    if 'fvar' in t:t=iv(t,{'wght':800})
    gs=t.getGlyphSet();cm=t.getBestCmap();x=0
    def run(p,s,ox,oy):
        x=0
        for c in n:
            g=gs[cm[ord(c)]];g.draw(TransformPen(p,(s,0,0,-s,(x-ox)*s,oy*s)));x+=g.width*.97
    b=BoundsPen(gs)
    x=0
    for c in n:
        g=gs[cm[ord(c)]];g.draw(TransformPen(b,(1,0,0,1,x,0)));x+=g.width*.97
    X0,Y0,X1,Y1=b.bounds;s=100/(Y1-Y0)
    p=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.'));run(p,s,X0,Y1)
    o.append(dict(n=n,w=round((X1-X0)*s,1),d=p.getCommands()))
json.dump(o,open('wm.json','w'),ensure_ascii=False);print([(q['n'],q['w'],len(q['d'])) for q in o])

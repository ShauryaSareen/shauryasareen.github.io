import json,statistics
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
for k,n in [('B','DejaVuSans-Bold'),('S','DejaVuSerif'),('R','DejaVuSans')]:fm.registerFont(TTFont(k,'/usr/share/fonts/truetype/dejavu/'+n+'.ttf'))
p=Path(__file__).parent;d=json.load(open(p/'figures.json'))
c=Canvas(str(p/'Research-Poster.pdf'),pagesize=(900,1240));c.setTitle('Words in context | Shaurya Sareen')
ink='#172F3B';green='#00655D';ochre='#A64526';bg='#F9F8F2';pale='#D8E6DC';dark='#113D40'
def box(x,y,w,h,col,r=0):
 c.setFillColor(HexColor(col));c.roundRect(x,1240-y-h,w,h,r,stroke=0,fill=1)
def t(x,y,s,f='R',z=14,col=ink):
 assert x+fm.stringWidth(s,f,z)<895,(s,x)
 c.setFont(f,z);c.setFillColor(HexColor(col));c.drawString(x,1240-y,s)
def para(x,y,w,s,z=14,col=ink):
 for line in simpleSplit(s,'R',z,w):t(x,y,line,'R',z,col);y+=z*1.4
 return y
def line(x,y,u,v,col=pale,width=1):
 c.setStrokeColor(HexColor(col));c.setLineWidth(width);c.line(x,1240-y,u,1240-v)
def dot(x,y,col,r=5):
 c.setFillColor(HexColor(col));c.circle(x,1240-y,r,fill=1,stroke=0)
box(0,0,900,1240,bg)
t(46,46,'SHAURYA SAREEN     /     COMPUTATIONAL LINGUISTICS','B',13,green)
t(692,46,'RESEARCH POSTER','B',13,green)
t(43,123,'Words in context','S',65)
t(47,162,'When does a model’s success on an artificial task carry over to new examples?','R',19)
box(44,194,812,119,dark,15)
t(66,260,'1.15 → 0.04','S',41,'#E3F0B9')
t(68,289,'Median reduction in error, percentage points','R',12,'#FFFFFF')
para(408,227,427,'Selecting word pairs helped most on the examples used to choose them. The median gain nearly vanished when the same pairs were evaluated on fresh contexts.',15,'#FFFFFF')
t(45,359,'01   /   Pseudowords and natural senses','S',28)
para(46,391,805,'A pseudoword hides two words behind one label. Compare a frozen encoder’s accuracy at recovering the source word with its accuracy at distinguishing meanings within each word. Error is the mean absolute gap. Keep the quarter of pairs closest to a training reference within each part of speech, then test both halves in turn.')
box(44,464,505,396,'#FFFFFF',12)
t(60,492,'Error reduction in percentage points','B',14)
dot(67,517,ochre);t(79,521,'Selection',z=12);box(166,512,10,10,green);t(186,521,'Fresh',z=12);line(249,517,279,517,'#869F99',3);t(287,521,'Middle 95% across partitions',z=12)
x=lambda v:361+66*v
for j in [-2,-1,0,1,2]:
 line(x(j),541,x(j),816,'#658885' if j==0 else pale)
 t(x(j)-6,837,str(j),'R',12)
names=dict(bert='BERT',roberta='RoBERTa',modern='ModernBERT',multi='E5',xlm='XLM-R')
for i,r in enumerate(d['base']):
 y=554+25*i;t(58,y+4,names[r['model']]+' / '+r['lang'],'R',12)
 line(x(-r['hi']),y,x(-r['lo']),y,'#9EB1AB',3);dot(x(-r['same']),y-2,ochre,4.5);box(x(-r['fresh'])-4,y-2,8,8,green)
t(569,490,'179 targets · 4 languages','B',17,green)
para(569,520,282,'Five encoders yielded 11 overlapping settings. Each used 200 partitions, four examples per sense per half and two supports per class. Positive values favour selection. All fresh ranges cross zero.',13.5)
t(569,665,'What if we add examples?','B',16,green)
para(569,694,281,'Full-pool error on matched vocabularies, before pair selection.',13)
for i,r in enumerate(d['matched'][1:]):
 y=747+i*29;t(569,y,'4 → '+str(r['n']),'B',13);t(643,y,'%d targets'%r['targets'],z=13);t(743,y,'%.2f → %.2f'%tuple(r['pool']),'B',13)
t(569,837,'The 32-example result is exploratory.','R',13,ochre)
line(45,880,854,880)
t(45,925,'02   /   Teaching a word from mixed contexts','S',28)
para(46,957,455,'In a separate English Wikipedia experiment, each invented word received 200 tokens from one, two, four or eight nouns. Less similar sources produced a steeper rise in local intrinsic dimensionality (LID) in all ten paired runs. Centrality changed in opposite directions across objectives.',14)
box(531,940,324,143,pale,12)
t(550,971,'Slope contrast','B',14);t(692,971,'Skip-gram','B',13);t(789,971,'CBOW','B',13)
for j,l in enumerate(['LID','Centrality']):
 y=1002+26*j;t(550,y,l,z=14)
 for k in [0,1]:t(693+94*k,y,'%+.3f'%d['geometry'][j+2*k]['effect'],'B',14,green)
para(550,1054,293,'Less similar minus more similar, in baseline SDs per doubling of source count.',11)
box(0,1105,900,135,dark)
para(46,1135,807,'The partitions reuse texts and are not independent replications. Context training used one corpus. Neither result establishes an effect on human learning. Both studies are unrefereed.',13,'#FFFFFF')
t(46,1190,'Data and code    /    shauryasareen.github.io/linguistics/','B',14,'#E3F0B9')
c.linkURL('https://shauryasareen.github.io/linguistics/',(40,44,560,67))
t(46,1215,'31 Dec 2026  ·  CC BY 4.0  ·  AI assistance in design, coding, analysis, checks and writing.','R',11,'#FFFFFF')
c.showPage();c.save()

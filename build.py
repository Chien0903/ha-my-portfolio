from pathlib import Path
import json,fitz
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as pm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
s=json.loads(Path('src/content.js').read_text().split('=',1)[1])
for f in ['arial','arialbd','times']:pm.registerFont(TTFont(f,'C:/Windows/Fonts/'+f+'.ttf'))
c=Canvas('Ha-My-CV.pdf',pagesize=(595,842))
y=789
def line(t,size=11.5,f='arial',gap=10):
 global y
 c.setFillColorRGB(*((.16,.32,.57) if f!='arial' else (.14,.19,.26)))
 c.setFont(f,size)
 for l in simpleSplit(t,f,size,505):
  c.drawString(45,y,l);y-=size*1.33
 y-=gap
line('Nguyen Thi Ha My',32,'times',0)
line('ACCOUNT EXECUTIVE    /    TVH MEDIA',11,'arialbd')
line('Cau Giay, Hanoi     •     nguyenthihamy1824@gmail.com',11)
for t in s.split('Work Experience')[1].split('3. PORTFOLIO')[0].strip().splitlines():
 if t in ['Skills','Education','Tools']:line(t,17,'times',1)
 elif ' — ' in t:
  if t.startswith('Account Executive'):line('Experience',17,'times',1)
  line(t,11.5,'arialbd',1)
 else:line(t)
print(y)
c.save()
d=fitz.open('Ha-My-CV.pdf')
d[0].get_pixmap(matrix=fitz.Matrix(.36,.36)).save('check.png')




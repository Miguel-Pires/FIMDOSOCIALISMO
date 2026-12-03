from pathlib import Path
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parent.parent
fs=sorted((root/'evidencias').glob('slide-*-momento-*.png'))
sheet=Image.new('RGB',(1920,((len(fs)+2)//3)*390),'#181714');draw=ImageDraw.Draw(sheet)
for i,f in enumerate(fs):
 x=(i%3)*640;y=(i//3)*390
 sheet.paste(Image.open(f).resize((640,360)),(x,y));draw.text((x+14,y+366),f.stem,fill='#e6dcc7')
sheet.save(root/'evidencias/contato-todos.jpg',quality=92)
selected=['slide-1-momento-2.png','slide-2-momento-4.png','slide-3-momento-2.png','slide-4-momento-2.png','slide-5-momento-3.png','slide-6-momento-1.png']
preview=Image.new('RGB',(1920,1080),'#201e1b')
for i,f in enumerate(selected):preview.paste(Image.open(root/'evidencias'/f).resize((640,360)),((i%3)*640,(i//3)*360+180))
draw=ImageDraw.Draw(preview);draw.text((50,70),'FIM DO SOCIALISMO / SEIS CENAS / DOCUMENTARIO INTERATIVO',fill='#e6dcc7')
preview.save(root/'evidencias/PREVIA.jpg',quality=94)

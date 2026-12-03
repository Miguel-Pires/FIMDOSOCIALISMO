from pathlib import Path
import requests,re,json,math,random
from PIL import Image,ImageDraw,ImageFilter
from assets import session,fetch,ROOT,OUT

# Individually identified documentary photographs; metadata retained for attribution.
db=json.loads((ROOT/'trabalho/factory-search2.json').read_text(encoding='utf8'))
for page in db['query']['pages'].values():
 title=page['title']
 key='factory' if '865510' in title else 'workers' if '798589' in title else 'family' if '557655' in title else None
 if key:
  info=page['imageinfo'][0]
  (ROOT/'trabalho'/f'metadata-{key}.json').write_text(json.dumps(info,ensure_ascii=False,indent=2),encoding='utf8')
  r=session.get(info['url'],timeout=60);r.raise_for_status();im=Image.open(__import__('io').BytesIO(r.content)).convert('RGB');im.thumbnail((2000,1600));im.save(OUT/f'{key}.jpg',quality=90)
  print(key,im.size)
print(fetch(('brezhnev','Leonid Brezhnev and Richard Nixon talks in 1973.png')))

# More suitable rural documentary image, with free licence checked from API metadata.
p={'action':'query','generator':'search','gsrsearch':'China 1974 commune photograph','gsrnamespace':6,'gsrlimit':6,'prop':'imageinfo','iiprop':'url|extmetadata','format':'json'}
d=session.get('https://commons.wikimedia.org/w/api.php',params=p).json()
(ROOT/'trabalho/china-search.json').write_text(json.dumps(d,ensure_ascii=False,indent=2),encoding='utf8')
print('china candidates', [x['title'] for x in d.get('query',{}).get('pages',{}).values()])

for name,family in [('anton','Anton'),('bodoni','Bodoni+Moda:wght@600;700;800'),('mono','IBM+Plex+Mono:wght@400;500')]:
 css=requests.get('https://fonts.googleapis.com/css2?family='+family+'&display=swap').text
 urls=re.findall(r'url\((https://[^)]+)\)',css)
 if urls:
  r=requests.get(urls[-1]);r.raise_for_status();(OUT/f'{name}.ttf').write_bytes(r.content)
  (ROOT/'trabalho'/f'font-{name}.css').write_text(css)
  print('font',name,len(r.content))

# Manual photographic silhouette masks: no generative alteration.
polygons={
'mao':[(0,1),(0,.78),(.15,.68),(.14,.59),(.05,.55),(0,.44),(.02,.30),(.12,.19),(.3,.08),(.52,.07),(.67,.1),(.86,.10),(.93,.17),(.98,.32),(.96,.44),(.89,.52),(.88,.65),(1,.85),(1,1)],
'deng':[(0,1),(0,.74),(.25,.67),(.31,.62),(.28,.56),(.26,.43),(.26,.35),(.29,.24),(.35,.18),(.48,.12),(.60,.12),(.74,.16),(.80,.22),(.80,.34),(.81,.40),(.80,.48),(.76,.57),(.70,.63),(.73,.67),(1,.75),(1,1)],
'gorbachev':[(0,1),(0,.60),(.28,.52),(.31,.48),(.27,.43),(.24,.35),(.24,.27),(.26,.19),(.32,.12),(.45,.08),(.56,.08),(.67,.12),(.74,.18),(.77,.26),(.78,.34),(.75,.41),(.71,.47),(.70,.52),(1,.57),(1,1)]}
for key,pts in polygons.items():
 im=Image.open(OUT/f'{key}.jpg').convert('RGBA');w,h=im.size
 mask=Image.new('L',im.size);ImageDraw.Draw(mask).polygon([(round(x*w),round(y*h)) for x,y in pts],fill=255)
 im.putalpha(mask.filter(ImageFilter.GaussianBlur(.65)));im.save(OUT/f'{key}-cut.png')
random.seed(16)
grain=Image.new('RGBA',(512,512));grain.putdata([(80,65,45,random.randrange(0,28)) for i in range(512*512)]);grain.save(OUT/'grain.png')

# Natural Earth low-resolution countries used only as a geographic illustration.
u='https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson'
data=requests.get(u).json(); names={'Russia','Ukraine','Belarus','Moldova','Estonia','Latvia','Lithuania','Georgia','Armenia','Azerbaijan','Kazakhstan','Uzbekistan','Turkmenistan','Kyrgyzstan','Tajikistan'}
result=[]
for f in data['features']:
 name=f['properties']['ADMIN']
 if name not in names: continue
 geom=f['geometry'];polys=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']];paths=[]
 for poly in polys:
  for ring in poly:
   if any(pt[0]<0 for pt in ring):continue
   pts=[((x-18)*6.0,(83-y)*9) for x,y in ring];paths.append('M'+'L'.join(f'{x:.1f},{y:.1f}' for x,y in pts)+'Z')
 result.append({'name':name,'d':' '.join(paths)})
(ROOT/'src').mkdir(exist_ok=True);(ROOT/'src/map.json').write_text(json.dumps(result))
print('map',len(result))

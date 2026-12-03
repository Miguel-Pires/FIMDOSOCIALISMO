import requests,re,json,html,concurrent.futures
session=requests.Session()
session.headers.update({'User-Agent':'SchoolHistoryDocumentary/1.0 (educational offline presentation)'})
from pathlib import Path
from PIL import Image
from io import BytesIO
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'public/assets'; OUT.mkdir(exist_ok=True,parents=True)
items=[('mao','Mao Zedong.jpg'),('deng','Deng Xiaoping.jpg'),('gorbachev','Mikhail Gorbachev in the White House Library.jpg'),('yeltsin','Boris Yeltsin 22 August 1991-1.jpg'),('berlin','BerlinWall-BrandenburgGate.jpg'),('brezhnev','Leonid Brezhnev and Richard Nixon talks in 1973.png')]
def fetch(item):
 key,name=item; url='https://commons.wikimedia.org/wiki/File:'+name.replace(' ','_')
 try:
  r=session.get(url,timeout=40);r.raise_for_status()
  (ROOT/'trabalho'/f'license-{key}.html').write_text(r.text,encoding='utf8')
  m=re.search(r'class="fullImageLink"[^>]*>\s*<a href="([^"]+)"',r.text)
  if not m: raise Exception('No original URL')
  src=html.unescape(m[1]); data=session.get(src,timeout=60);data.raise_for_status()
  im=Image.open(BytesIO(data.content)).convert('RGB'); im.thumbnail((2200,1800));im.save(OUT/f'{key}.jpg',quality=92)
  return dict(key=key,page=url,original=src,size=im.size)
 except Exception as e:return dict(key=key,page=url,error=str(e))
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool: result=list(pool.map(fetch,items))
 (ROOT/'trabalho/asset-results.json').write_text(json.dumps(result,indent=2),encoding='utf8');print(json.dumps(result,indent=2))

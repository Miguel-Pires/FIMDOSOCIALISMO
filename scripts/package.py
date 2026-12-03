from pathlib import Path
import zipfile,json,subprocess,os,time,urllib.request
ROOT=Path(__file__).resolve().parent.parent
zip_path=ROOT/'Fim-do-Socialismo-PRONTO.zip'
files=[ROOT/'APRESENTAR.bat',ROOT/'scripts/serve.mjs',ROOT/'runtime/node.exe',ROOT/'public/config.js']
files += list((ROOT/'dist').rglob('*'))+list((ROOT/'licencas').rglob('*'))
files += [ROOT/name for name in ['ROTEIRO.md','CONTEUDO.md','ASSETS.md','VALIDACAO.md','STORYBOARD.md']]
guide='''# Apresentar

1. Extraia TODO o ZIP para uma pasta no Windows.
2. Abra APRESENTAR.bat. Mantenha a janela do servidor aberta.
3. F ativa a tela cheia; Espaço ou seta direita avança os momentos; seta esquerda retorna. As setas também passam de um slide ao outro ao chegar aos limites da cena.
4. H esconde os controles; ? abre a ajuda; M ativa o modo reduzido.

São seis slides. Leia ROTEIRO.md para as falas e os avanços.
Edite os quatro nomes em public/config.js e recarregue o navegador. Não precisa instalar nem reconstruir.
Não abra os arquivos HTML diretamente: APRESENTAR.bat inicia o servidor local.
Todo o necessário está aqui, inclusive um Node portátil. A internet não é necessária.
O código-fonte editável e os arquivos de estudo permanecem na pasta original do projeto.
'''
with zipfile.ZipFile(zip_path,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for f in files:
  if f.is_file():z.write(f,f.relative_to(ROOT))
 z.writestr('LEIA-ME.md',guide.encode('utf8'))
# Validate that the portable distribution needs no dependencies outside the archive.
test_root=ROOT/'trabalho/pacote-verificado'
with zipfile.ZipFile(zip_path) as z:z.extractall(test_root)
env=dict(os.environ,PORT='4174')
p=subprocess.Popen([str(test_root/'runtime/node.exe'),str(test_root/'scripts/serve.mjs')],cwd=test_root,env=env,stdout=subprocess.PIPE,stderr=subprocess.PIPE,creationflags=subprocess.CREATE_NO_WINDOW)
try:
 for _ in range(30):
  try:
   with urllib.request.urlopen('http://127.0.0.1:4174/__health') as r:assert r.read()==b'fim-do-socialismo'
   break
  except Exception:time.sleep(.1)
 else:raise RuntimeError('Servidor portatil nao iniciou')
 with urllib.request.urlopen('http://127.0.0.1:4174/') as r:assert b'Fim do Socialismo' in r.read()
 with urllib.request.urlopen('http://127.0.0.1:4174/config.js') as r:assert r.read()==(ROOT/'public/config.js').read_bytes()
 print('Portable ZIP verified:',zip_path.name,round(zip_path.stat().st_size/1024/1024,1),'MB')
finally:p.terminate();p.wait(timeout=5)

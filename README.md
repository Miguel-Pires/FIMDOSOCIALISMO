# Fim do Socialismo

**Um documentário histórico interativo, apresentado ao vivo no navegador.**

### [Abrir a apresentação → fimdosocialismo.vercel.app](https://fimdosocialismo.vercel.app)

Seis cenas cinematográficas sobre o colapso do socialismo real segundo Eric Hobsbawm. Fotografias de arquivo, colagens editoriais, tipografia em movimento e mapas vetoriais acompanham a fala dos quatro integrantes. O apresentador controla cada avanço.

[![Build e apresentação](https://github.com/Miguel-Pires/FIMDOSOCIALISMO/actions/workflows/validate.yml/badge.svg)](https://github.com/Miguel-Pires/FIMDOSOCIALISMO/actions/workflows/validate.yml)

![Prévia das seis cenas da apresentação](docs/preview.jpg)

[Roteiro das falas](ROTEIRO.md) · [Conferência histórica](CONTEUDO.md) · [Créditos e licenças](ASSETS.md) · [Validação](VALIDACAO.md)

## A apresentação

O conteúdo histórico se baseia exclusivamente no capítulo 16, **“Fim do socialismo”**, de *Era dos Extremos*, páginas **355–383 do PDF usado no trabalho**. Essa numeração identifica as páginas do arquivo consultado, não necessariamente as páginas de outra edição.

| Cena | Tema | Apresentador | Momentos |
|---|---|---|---|
| 01 | Fim do socialismo — abertura e integrantes | Grupo | 2 |
| 02 | A experiência chinesa: Mao, Deng e as reformas | Miguel Pires | 4 |
| 03 | A crise soviética e a estagnação | Pedro Guimarães | 4 |
| 04 | Gorbachev: perestroika e glasnost | João Pedro | 4 |
| 05 | O colapso entre 1989 e 1991 | Nicolas Costa | 4 |
| 06 | Obrigado! | Grupo | 1 |

São **19 momentos em seis slides**, sem avanço automático. O roteiro tem falas de aproximadamente 1 a 2 minutos por integrante e indica quando avançar.

## Apresentar pelo navegador

Abra o endereço publicado, aguarde o carregamento e pressione **F** para entrar em tela cheia. Use **→** para avançar e **←** para voltar. Pressione **H** para ocultar os controles.

A composição foi desenhada em **1920 × 1080** e se adapta proporcionalmente à janela. Use orientação horizontal e, de preferência, uma tela ou projetor 16:9. Em outras proporções, aparecem faixas para preservar o enquadramento.

## Executar localmente

Requer **Node.js 22** e npm.

```powershell
git clone https://github.com/Miguel-Pires/FIMDOSOCIALISMO.git
cd FIMDOSOCIALISMO
npm ci
npm run build
npm run preview
```

Abra **http://127.0.0.1:4173**. Depois da instalação e do build, a versão local funciona sem internet. Não abra `dist/index.html` diretamente: utilize o servidor local.

No Windows, depois do build, você também pode abrir **APRESENTAR.bat**. O iniciador abre o navegador automaticamente. Mantenha a janela do servidor aberta durante a apresentação.

O pacote portátil de entrega inclui o build e um Node para Windows. Ele é distribuído separadamente do repositório: extraia todo o ZIP antes de executar o iniciador. O site hospedado precisa ser acessado pela internet; ele não instala um aplicativo offline.

## Controles

| Tecla ou ação | Comportamento |
|---|---|
| **→**, Espaço ou Enter | Avança um momento; ao terminar a cena, entra no primeiro momento do próximo slide |
| **←** | Volta um momento; no início da cena, retorna ao último momento do slide anterior |
| ↑ | Volta um momento dentro da cena atual |
| 1 a 6 | Abre diretamente um slide, preservando seu último estado |
| F | Alterna tela cheia |
| Esc | Sai da tela cheia pelo comportamento do navegador; fecha a ajuda |
| R | Reinicia a cena atual |
| H | Oculta ou mostra os controles |
| M | Alterna o modo de movimento reduzido |
| ? | Abre a ajuda |
| Clique na composição | Avança um momento |

No encerramento, os controles desaparecem para deixar exclusivamente **OBRIGADO!**. As teclas continuam funcionando. O movimento reduzido também respeita a preferência do sistema.

## Editar os integrantes

Os nomes ficam em um único arquivo: **[public/config.js](public/config.js)**.

```js
window.APRESENTACAO = {
  integrantes: ['Miguel Pires', 'Pedro Guimarães', 'João Pedro', 'Nicolas Costa'],
  movimentoReduzido: false,
  mostrarIndicador: true
};
```

A ordem corresponde aos slides 2, 3, 4 e 5. Prefira nomes de até aproximadamente 24 caracteres.

- **Servidor local de produção:** salve e recarregue a página. Não é necessário refazer o build.
- **Vercel:** faça commit da alteração e publique um novo deploy. O build copia a configuração para o site.

## Publicar na Vercel

O projeto já inclui **[vercel.json](vercel.json)**. Não utiliza backend, banco de dados, variáveis de ambiente ou chaves de API.

1. Na Vercel, escolha **Add New → Project** e importe `Miguel-Pires/FIMDOSOCIALISMO`.
2. Mantenha a raiz do projeto em `./`.
3. Confira as configurações abaixo e clique em **Deploy**.

| Configuração | Valor |
|---|---|
| Framework | Vite |
| Node.js | 22.x |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | Nenhuma |

Quando a integração Git estiver conectada, novos commits em `main` poderão gerar novas publicações. A Vercel serve somente o build estático; `scripts/serve.mjs` é usado na execução local.

[Importar este repositório na Vercel](https://vercel.com/new/git/external?repository-url=https%3A%2F%2Fgithub.com%2FMiguel-Pires%2FFIMDOSOCIALISMO)

Referências: [Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite) e [configuração do projeto](https://vercel.com/docs/project-configuration).

## Desenvolvimento e testes

```powershell
npm ci
npm run dev
```

O servidor de desenvolvimento abre em **http://127.0.0.1:5173**.

| Comando | Função |
|---|---|
| `npm run dev` | Inicia o Vite com atualização durante a edição |
| `npm run build` | Verifica TypeScript e gera `dist/` |
| `npm run preview` | Serve a versão de produção na porta 4173 |
| `npm test` | Verifica a apresentação no Chromium e salva evidências |

Para testar, instale o Chromium do Playwright e mantenha o servidor de produção aberto em outro terminal:

```powershell
npx playwright install chromium
npm run build
npm run preview
```

No segundo terminal, execute `npm test`.

Os testes cobrem os 19 momentos, avanço e retorno pelas setas, reinício, navegação direta, tela cheia, ajuda, movimento reduzido, imagens, enquadramento, ausência de avanço automático e requisições externas. A integração contínua executa o build e esses testes em cada envio para `main` e em pull requests. As capturas ficam disponíveis como artefato do workflow.

## Estrutura

```text
src/
  App.tsx             Estado, controles e escala da composição
  scenes.tsx          As seis cenas e seus momentos
  motion.ts           Timelines GSAP e pontos de repouso
  style.css           Tipografia, colagem e enquadramento
  map.json            Geometria simplificada das repúblicas
public/
  config.js           Nomes e preferências
  assets/             Fotografias, recortes, fontes e textura locais
scripts/
  serve.mjs           Servidor da versão de produção local
  qa.mjs              Verificação com Playwright
  package.py          Empacotamento portátil para Windows
  contact.py          Prévias a partir das capturas
licencas/             Licenças dos recursos e dependências
docs/                 Prévias da apresentação
.github/workflows/    Build e testes automatizados
vercel.json           Configuração de publicação
```

Os scripts de preparação de imagens e créditos também permanecem em `scripts/`. São ferramentas de produção que usam os materiais locais de estudo; não são necessários para instalar, construir ou executar a apresentação com os recursos já preparados.

## Direção visual e implementação

React, Vite e TypeScript organizam a apresentação. GSAP controla câmera, profundidade entre planos, máscaras, tipografia, desenho de linhas e fragmentação do mapa. SplitText, DrawSVG, MorphSVG e CustomEase são carregados junto com a aplicação.

As fontes **Anton**, **Bodoni Moda** e **IBM Plex Mono**, as fotografias e os recortes são servidos localmente. A execução local não depende de CDN, serviços pagos ou conteúdo remoto. Não usa WebGL.

O encerramento retoma o carvão, o marfim e o vermelho da abertura com tipografia editorial e saída gradual das imagens de arquivo.

## Conteúdo histórico e recursos

- **[ROTEIRO.md](ROTEIRO.md):** falas dos integrantes, transições e momentos de avanço.
- **[CONTEUDO.md](CONTEUDO.md):** afirmações históricas e suas páginas de referência.
- **[ASSETS.md](ASSETS.md):** autoria, origem, licenças e alterações dos recursos.
- **[STORYBOARD.md](STORYBOARD.md):** direção artística e composição de cada cena.
- **[VALIDACAO.md](VALIDACAO.md):** verificação funcional e visual, com limites dos testes.

As fotografias são documentos reais. Retratos identificam personagens e não são apresentados como registros de outros acontecimentos. O mapa é uma ilustração simplificada, derivada de cartografia moderna; não é um documento de fronteiras históricas. A exposição oral conduz o ritmo, sem trilha sonora.

O PDF do livro e os vídeos de referência fornecidos para o trabalho não são redistribuídos neste repositório. Seus direitos permanecem com os titulares. **ASSETS.md** distingue as licenças das fotografias, fontes e demais recursos; não há uma licença única que substitua essas condições.

## Se algo não funcionar

| Situação | Como resolver |
|---|---|
| O iniciador informa que o build está ausente | Execute `npm ci` e `npm run build` |
| O Windows não encontra `node` | Instale Node.js 22 ou utilize o pacote portátil completo |
| Uma atualização de nomes não aparece online | Confirme o novo deploy na Vercel e recarregue a página |
| A animação está pesada no computador | Pressione M para movimento reduzido |
| A janela não é 16:9 | As faixas são esperadas; F aproveita a tela disponível |
| A porta 4173 está ocupada | Encerre o outro programa ou altere `PORT` antes de iniciar |

Para alterações de conteúdo, confira o capítulo e mantenha a correspondência com **CONTEUDO.md** e **ROTEIRO.md**.

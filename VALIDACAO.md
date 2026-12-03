# Validação da entrega

Data: 3 de dezembro de 2026. Ambiente: Windows, Node 22.22.2, React 19, Vite 7, TypeScript 5, GSAP 3, Chromium com Playwright.

## Resultado

- **Exatamente seis slides**, com 19 momentos: abertura (2), China (4), crise soviética (4), reformas (4), colapso (4), encerramento (1).
- Capítulo 16 lido integralmente, páginas PDF 355–383. Afirmações e ressalvas documentadas em CONTEUDO.md. Falas e avanços em ROTEIRO.md.
- `npm run build` concluído: checagem TypeScript e compilação de produção.
- `npm test` concluído: **26 verificações aprovadas**, incluindo percurso completo dos 19 momentos pelas setas nos dois sentidos. Evidência estruturada em `evidencias/testes.json`.
- Nenhum erro ou aviso de console no teste final. Nenhuma requisição externa ou requisição falhada.
- Todos os momentos capturados em 1920 × 1080. Há também capturas via Playwright MCP em 1600 × 900 e estados intermediários de tipografia e passagem de papel.
- APRESENTAR.bat executado com sucesso. O Node portátil inicia ou reutiliza o servidor local e abre o navegador.
- Pacote **Fim-do-Socialismo-PRONTO.zip** criado, extraído e testado em uma pasta independente: o executável portátil iniciou o servidor na porta 4174, servindo o build e a configuração dos nomes sem acessar node_modules.
- Publicação de produção na Vercel: **https://fimdosocialismo.vercel.app**. Resposta HTTP 200 e carregamento no Playwright, com os quatro integrantes configurados. Repositório GitHub conectado à Vercel para publicação a partir de commits.

## Controles e estados conferidos

Espaço, Enter, setas direita/esquerda/cima, R, F, teclas 1–6, H, M, ajuda e botões. A seta direita acompanha Espaço e Enter; a esquerda retorna por todos os momentos e cruza para o último momento do slide anterior. O avanço entre slides sempre entra no primeiro momento. O acesso direto por 1–6 preserva o estado salvo. Foi conferida a ausência de avanço automático, os limites dos slides inicial/final e a restauração de uma cena ao retornar pelo acesso direto. A restauração também passou por comparação exata dos bytes de screenshot em modo reduzido. O encerramento contém exclusivamente OBRIGADO!.

A alternância da API de tela cheia por F passou no Chromium do teste local. A automação headless intercepta Esc em vez de reproduzir inteiramente o comando nativo de saída; esse limite está registrado no relatório, sem substituir o comportamento nativo por código. No navegador normal, Esc é reservado ao próprio navegador. O Playwright MCP também foi utilizado para inspeção visual e controle da página.

Foram verificadas as resoluções 1920 × 1080, 1280 × 720, 1366 × 768, 1024 × 768 e 390 × 844. A composição preserva 16:9 e permanece dentro da janela, sem rolagem. Em uma janela vertical, há faixas e redução proporcional: a apresentação foi pensada para projeção horizontal, sem uma versão de leitura vertical.

## Comparação visual e correções

Referências: folhas de contato dos cinco MP4 em `trabalho/`. Resultado: capturas finais em `evidencias/`.

| Critério | Referência observada | Aplicação e refinamento |
|---|---|---|
| Material de arquivo | Papéis, fitas e retratos sobre carvão nos vídeos jthemesco | Molduras de papel, fita irregular e recortes em planos distintos, com sombra moderada. |
| Tipografia | Serifas editoriais, palavras enormes e vermelho em Dima | Anton, Bodoni Moda e IBM Plex Mono locais; tamanhos distintos para título, documento e explicação. |
| Profundidade | Retratos e objetos reenquadrados no EarnEdits | Câmera com escala e deslocamento, fundo e retratos com trajetórias distintas. Nenhum WebGL necessário. |
| Clareza dos recortes | Personagens isolados nas referências | Máscaras manuais de Mao, Deng e Gorbachev. Corrigida a entrada antecipada de Deng para que Mao esteja identificado corretamente nos três primeiros momentos. |
| Hierarquia e ritmo | Arquivo se forma antes dos nomes e detalhes | Abertura coreografada; nomes entram apenas com comando; quatro pausas por integrante; contraste entre cenas escuras e claras. |
| Transições | Recortes atravessando a câmera e letras reveladas | Passagem de papel e máscaras. Corrigida a folha que permanecia sobre a cena e a máscara que ocultava palavras fora do bloco. |
| Legibilidade | Pausas com composição estável | Corrigida fotografia sobre o título da crise; reposicionados 1991 e foto de Yeltsin; ajustado o contraste das fontes de rodapé. |
| Encerramento | Tipografia editorial e desaparecimento do arquivo | Agradecimento redesenhado em Bodoni Moda monumental, marfim sobre carvão, exclamação vermelha e linhas finas. Fotografias se retiram antes do repouso; entrada das letras em sequência. Permanece exclusivamente OBRIGADO!, com os mesmos controles e modo reduzido. |

## Recursos e limites técnicos

Todas as fotografias e fontes são locais, com pré-carregamento antes da entrada. A execução não usa APIs, backend, streaming ou serviços pagos. O teste bloqueou origens externas mantendo o servidor local disponível, confirmando a independência da internet.

Não foi usado som: a exposição oral controla o ritmo. O mapa é uma ilustração vetorial simplificada das quinze repúblicas derivada de cartografia moderna em domínio público, com essa limitação explicitada em ASSETS.md. Fotografias têm suas datas próprias e não são apresentadas como outros acontecimentos.

As animações foram verificadas em Chromium no computador disponível. Não se afirma uma medição de FPS em todas as GPUs ou todos os navegadores Windows; para contingência, M remove os percursos mantendo os mesmos estados finais. O custo principal é de imagens e transformações DOM/SVG, sem renderização 3D por WebGL.

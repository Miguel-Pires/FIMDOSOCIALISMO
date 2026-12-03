# Recursos e licenças

Todos os recursos usados na execução estão em `public/assets/` e são copiados ao build. Não há fotografias geradas por IA, hotlinks ou chamadas remotas. Os metadados completos obtidos da API do Wikimedia Commons estão em `trabalho/metadata-*.json`; as páginas de licença consultadas estão em `trabalho/license-*.html` quando disponíveis.

## Fotografias

| Arquivo local | Autor / atribuição do acervo | Data no acervo | Origem | Licença |
|---|---|---|---|---|
| berlin.jpg | Sue Ream, photographer (San Francisco, California) | photo taken 09 November 1989, which is obviously wrong as the Wall came down in the night between 1989-11-09 and 1989-11-10 | [BerlinWall-BrandenburgGate.jpg](https://commons.wikimedia.org/wiki/File:BerlinWall-BrandenburgGate.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| yeltsin.jpg | ITAR-TASS | 1991-08-22 | [Boris Yeltsin 22 August 1991-1.jpg](https://commons.wikimedia.org/wiki/File:Boris_Yeltsin_22_August_1991-1.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| deng.jpg, deng-cut.png | Unknown or not provided | Taken on 29 January 1979 | [Deng Xiaoping.jpg](https://commons.wikimedia.org/wiki/File:Deng_Xiaoping.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| brezhnev.jpg | Robert LeRoy Knudsen | Taken on 19 June 1973 | [Leonid Brezhnev and Richard Nixon talks in 1973 cropped.JPG](https://commons.wikimedia.org/wiki/File:Leonid_Brezhnev_and_Richard_Nixon_talks_in_1973_cropped.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| mao.jpg, mao-cut.png | Unknown; scanned by 天竺鼠 (talk) 15:27, 9 January 2011 (UTC) | No later than 1941; scan created on 9 January 2011. | [Mao Zedong.jpg](https://commons.wikimedia.org/wiki/File:Mao_Zedong.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| gorbachev.jpg, gorbachev-cut.png | Series: Reagan White House Photographs, 1/20/1981 - 1/20/1989  Collection: White House Photographic Collection, 1/20/1981 - 1/20/1989 | Taken on 8 December 1987 | [Mikhail Gorbachev in the White House Library.jpg](https://commons.wikimedia.org/wiki/File:Mikhail_Gorbachev_in_the_White_House_Library.jpg) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| factory.jpg | Yaroslavtsev / Ярославцев | Taken on 1 July 1980 | [Registro original](https://commons.wikimedia.org/wiki/File:RIAN_archive_865510_2nd_Watch-Making_Factory_Slava.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| family.jpg | Aleksandr Nevezhin / Александр Невежин | Taken on 1 October 1967 | [Registro original](https://commons.wikimedia.org/wiki/File:RIAN_archive_557655_Second_Moscow_Watch_Factory_locksmith%27s_family.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| workers.jpg | Alexandr Graschenkov / Александр Гращенков | Taken on 1 July 1978 | [Registro original](https://commons.wikimedia.org/wiki/File:RIAN_archive_798589_Operator_Vladimir_Burovtsev.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| china.jpg | Unknown authorUnknown author or not provided | Taken on 23 February 1972 | [Registro original](https://commons.wikimedia.org/wiki/File:Mrs._Nixon_visiting_the_Evegreen_People%27s_Commune_in_the_Peoples_Republic_of_China._-_NARA_-_194417.tif) | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |

Datas e títulos dos acervos identificam a imagem, sem acrescentar narrativa histórica à fala. A foto de Mao é um retrato publicado até 1941, usado para identificação e não como registro de 1958. A imagem da comuna Evergreen registra a visita de Pat Nixon em fevereiro de 1972, não o Grande Salto Adiante. O retrato de Gorbachev é de 1987 e não documenta sua chegada ao poder em 1985. A imagem de Yeltsin é de 22 de agosto de 1991, não da formalização da dissolução. A família de operário é de 1967, não de uma pesquisa de opinião. A fábrica Slava é de 1980.

As fotografias foram redimensionadas, reenquadradas e convertidas visualmente para preto e branco/sépia por CSS. Mao, Deng e Gorbachev tiveram o fundo recortado por máscaras manuais com Pillow; os retratos não foram reconstruídos. As adaptações de `brezhnev.jpg`, `factory.jpg`, `family.jpg` e `workers.jpg` permanecem sob **CC BY-SA 3.0**, com atribuição aos fotógrafos da tabela e, para as fotografias da série RIAN, ao acervo **RIA Novosti**. A aplicação é uma composição coletiva; esta declaração se refere às adaptações fotográficas. `workers.jpg` está incluída para preparação de recursos, mas a foto principal mostrada na cena industrial é `factory.jpg`.

Brejnev aparece à esquerda em reunião diplomática com Nixon em 1973. A foto é usada para identificação do personagem; não é apresentada como prova ou como reunião sobre a estagnação econômica.

## Cartografia e elementos produzidos no projeto

- `src/map.json`: recortes simplificados das quinze repúblicas, derivados de [Natural Earth, Admin 0 Countries, escala 1:110m](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson). [Domínio público](https://www.naturalearthdata.com/about/terms-of-use/). A geometria moderna é somente uma ilustração geográfica; não é reprodução de um mapa histórico de 1991. Os limites simplificados não pretendem resolver disputas territoriais nem indicar uma sequência de independências. A parte russa situada além do meridiano de 180° é omitida para manter a composição contínua.
- `grain.png`: textura procedural original, semente fixa 16, gerada com Pillow. Uso livre no projeto.
- Setas, traços, gráfico, papel rasgado, fita e discos: SVG/CSS originais. O gráfico representa exclusivamente o dado de 53% de exportações energéticas em 1985, informado pelo capítulo, sem uma série estatística inventada.

## Fontes locais

- **Anton** — Vernon Adams, disponível no [Google Fonts](https://fonts.google.com/specimen/Anton).
- **Bodoni Moda** — indestructible type*, disponível no [Google Fonts](https://fonts.google.com/specimen/Bodoni+Moda).
- **IBM Plex Mono** — IBM, disponível no [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Mono).

As três famílias usam SIL Open Font License 1.1. As licenças integrais ficam em `licencas/`. Downloads das fontes foram feitos por Google Fonts; arquivos são servidos localmente, apesar da extensão do recurso original.

## Software incluído

React e React DOM (MIT), Vite (MIT), TypeScript (Apache 2.0), Playwright (Apache 2.0), GSAP e seus plugins (licença padrão de GSAP), Node.js portátil (licença composta do projeto Node.js). Cópias das licenças principais estão em `licencas/`; a árvore de desenvolvimento mantém também as licenças em `node_modules/`. Nenhum serviço pago, chave de API ou compra de licença foi necessário.

O Node portátil é uma cópia do executável instalado na máquina. Sua versão é registrada em VALIDACAO.md. Ele permite iniciar o servidor sem instalação adicional e pode ser removido se já houver Node 22+ no Windows.

## Materiais fornecidos

O PDF de Hobsbawm é a fonte histórica exclusiva e permanece no local original. Os cinco MP4 são referências estéticas fornecidas pelo usuário. Seus direitos permanecem com os titulares; nenhum quadro é usado no produto final. Folhas de contato de estudo estão em `trabalho/`.

## Documentação técnica consultada

[Taste Skill](https://www.tasteskill.dev/), [React Bits](https://reactbits.dev/get-started/index), [Transitions.dev](https://transitions.dev/), [GSAP Skills](https://github.com/greensock/gsap-skills), [React Bits Skill](https://github.com/Philotheephilix/reactbits.dev-skill), [OpenAI Skills](https://github.com/openai/skills), [GSAP](https://gsap.com/docs/v3/), [Playwright](https://playwright.dev/).

Skills solicitadas instaladas com `npx skills add`: Leonxlnx/taste-skill, greensock/gsap-skills e Jakubantalik/transitions.dev. Também instalada a [Playwright Interactive oficial](https://github.com/openai/skills/tree/main/skills/.curated/playwright-interactive). O recurso js_repl específico dessa skill não está disponível nesta sessão; foi usado o Playwright MCP disponível e um teste local com Playwright. Localizada e consultada a [Frontend App Builder oficial da OpenAI](https://github.com/openai/plugins/tree/main/plugins/build-web-apps/skills/frontend-app-builder). As diretrizes foram subordinadas ao briefing: a apresentação usa colagem histórica real e não depende de geração paga de conceitos. React Bits foi consultado; as animações foram implementadas diretamente em GSAP para reduzir dependências e manter os pontos de repouso controláveis.

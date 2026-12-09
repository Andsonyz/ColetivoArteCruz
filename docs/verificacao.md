# Verificação da revisão visual

Rodada final em **09/12/2026**, no Windows, com Node 24.22.1 e Vite 8.4.2. O trabalho permanece na branch `feat/site-institucional`, sem push, deploy ou alterações de DNS.

## Resultados observados

| Verificação | Resultado |
| --- | --- |
| `npm run typecheck` | Sem erros de TypeScript |
| `npm test` | **10 testes passaram** |
| `npm run build` | **70 páginas** geradas em modo de prévia |
| `npm run validate:html` | **70 documentos válidos**, com verificação da existência dos assets referenciados |
| `npm run test:browser` | **37 testes passaram** no Chromium |
| `npm run test:pages` | Respostas 200/404, cabeçalhos, CSP, menu e navegação verificados no Wrangler local |
| `npm run verify` | Cadeia completa concluída com código 0 |
| `npm audit` | **0 vulnerabilidades conhecidas** |
| `npm run audit:production` | **99 desempenho, 100 acessibilidade, 100 boas práticas e 100 SEO** na página inicial |

A auditoria usa uma fixture local com `https://artecruz.example`, não um domínio do grupo. A rotina restaura a build de prévia depois de medir. Na última medição: **LCP ~1,97 s, TBT 0 ms, CLS 0**. São resultados de laboratório, não métricas reais de visitantes ou garantia de posicionamento.

## Cobertura

Os testes de geração percorrem as 70 páginas e verificam idioma, H1, conteúdo no HTML, descrições, títulos distintos, destinos internos, JSON-LD parseável, canonical, sitemap, 404 e proteção de prévias. O acervo tem validação de IDs, revisão editorial e datas; a data de postagem não substitui a data de uma atividade histórica. A agenda mantém eventos anteriores depois de uma nova build.

No navegador, **12 rotas representativas dos templates** foram avaliadas em 390 e 1440 pixels com axe, verificação de overflow e erros JavaScript. Os testes adicionais cobrem:

- reflow a 320 pixels e preferência de movimento reduzido;
- teclado, salto ao conteúdo, menu móvel e retorno de foco;
- navegação sem JavaScript;
- cortina de saída e conclusão do destino;
- movimento efetivo das estrelas e sua interrupção pelo controle;
- persistência da preferência de animação;
- pesquisa, categorias, ausência de resultados e limpeza de filtros;
- cancelamento de 2026 sem marcação Event;
- alvos de toque e proporção natural das imagens da galeria.

O Pages foi testado com Wrangler local e navegador sob a CSP aplicada. Não foram encontrados erros JavaScript nos cenários avaliados. O servidor de desenvolvimento respondeu 200 para início, projeto de 2026, memória e pessoas. A separação das pastas geradas permite manter o desenvolvimento ativo enquanto a build é auditada.

## Revisão visual e correções

O portal Cultura/RN foi inspecionado visualmente no Brave, além da logomarca e da referência teatral anexadas. Foram inspecionadas fotografias, uma folha de contato do acervo, o cenário gerado e capturas de desktop/celular.

Falhas detectadas durante a execução foram corrigidas: nomes acessíveis redundantes, alvos móveis pequenos, arquivo de eventos omitido, contraste transitório causado por opacidade e recortes adicionais nas galerias. A geração concorrente foi isolada em pastas próprias. Os testes passaram a aguardar o carregamento efetivo das imagens e a observar o início da transição antes da navegação, sem depender de uma janela curta de tempo.

Uma revisão independente apontou os alvos de toque e o arquivo de agenda; ambos foram reproduzidos ou medidos, corrigidos e verificados.

## Artefatos locais

- `reports/inicio-1440.png` e `reports/inicio-390.png`: página inicial.
- `reports/auto-2026-1440.png`: projeto cancelado e sua galeria.
- `reports/pessoas-1440.png`: direção, produção e créditos históricos.
- `reports/lighthouse-production-fixture.html` e `.json`: auditoria.
- `reports/pages.json`: respostas e cabeçalhos do Pages.
- `playwright-report/index.html`: relatório de navegador.

Esses artefatos ficam fora do Git e podem ser regenerados pelos comandos do README. As capturas estáticas desativam a animação apenas durante a captura para não registrar um quadro intermediário; testes separados verificam os movimentos reais.

## Limites

Não houve validação em domínio público, DNS, certificado externo, Search Console, Bing ou métricas de campo. NVDA real, Safari/WebKit e celulares físicos não foram avaliados nesta rodada. Resultados automáticos não constituem certificação WCAG.

O inventário reúne **55 publicações/links distintos e sete destaques** identificados no perfil e em sua aba Reels. As páginas apresentam contexto, resumos, imagens e breves trechos, com fontes. Vídeos e stories completos continuam no Instagram; não se declara cópia integral da conta ou transcrição de todo o conteúdo audiovisual. Os nomes e as funções preservam os anos das fontes. O cancelamento de 2026 foi confirmado pelo usuário.

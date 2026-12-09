# Acessibilidade

Meta: WCAG 2.2 AA. Não se declara certificação ou conformidade integral com base apenas em axe/Lighthouse.

## Implementado

- HTML pt-BR, header/nav/main/footer e títulos hierárquicos.
- Link de salto ao conteúdo e foco visível.
- Menu com botão semântico, estado aria-expanded, Escape e retorno do foco.
- Navegação móvel disponível sem JavaScript.
- Cores avaliadas por axe, layout fluido e reflow a 320 pixels.
- Texto alternativo na imagem informativa, dimensão explícita e decoração sem anúncio redundante.
- Preferência de movimento reduzido respeitada; sem vídeo/áudio automático, carrossel ou movimento obrigatório.
- Botão para pausar estrelas, entradas e transições, com preferência mantida no navegador.
- Pesquisa e filtros com estado acessível e anúncio da quantidade de resultados.
- Controles do topo com alvo de toque de pelo menos 32 pixels de altura.
- Links sociais diretos sem embeds de terceiros.

## Testes reproduzíveis

`npm run test:browser` verifica doze rotas representativas dos templates em 390/1440 pixels com axe, overflow e erros JavaScript; testa também 320 pixels, preferência de movimento reduzido, Escape, salto ao conteúdo e navegação sem JS. Casos adicionais cobrem movimento real das estrelas, pausa persistente, cortina de navegação, filtros, cancelamento e geometria dos alvos de toque. Todos os 70 documentos são validados por `npm run validate:html`.

Em avaliação manual, abra cada página, percorra todos os links com Tab/Shift+Tab, ative com Enter e feche o menu com Escape. Amplie o navegador para 200% e 400%: o conteúdo deve refluir sem rolagem horizontal. Confira os cabeçalhos e a ordem de leitura no NVDA com Firefox/Chrome, incluindo nome e estado do menu, texto da imagem e retorno de foco. Verifique no dispositivo real os alvos de toque e orientação paisagem.

O reflow a 320 pixels é uma aproximação automatizada útil, mas não equivale a testar todos os comportamentos de zoom de um navegador. Leitor de tela real, pessoas usuárias e dispositivos móveis físicos permanecem validações de lançamento, quando não houver acesso a esses recursos na sessão.

## Conteúdo novo

Fotografias precisam de alternativas contextuais e créditos. Vídeos exigem legendas e alternativas conforme o conteúdo. Não comunicar informação apenas por cor. Documentos PDF futuros precisam ser acessíveis; publicar conteúdo equivalente em HTML quando possível. VLibras ou ferramentas similares, se futuramente desejadas, devem ser avaliadas separadamente e não substituem a acessibilidade da base.

Referência: [WCAG 2.2 W3C](https://www.w3.org/TR/WCAG22/).

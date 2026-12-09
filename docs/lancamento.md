# Checklist de lançamento e manutenção

## Antes de publicar

- [ ] Representante do grupo revisou os textos e o nome usado no site.
- [ ] Materiais, fotos e créditos têm autorização confirmada.
- [ ] Pendências de `fontes.md` resolvidas ou conscientemente omitidas.
- [ ] Domínio real configurado; nenhum domínio de exemplo nos arquivos publicados.
- [ ] `npm ci`, `npm run check`, `npm run test:browser` e `npm run test:pages` passaram.
- [ ] Lighthouse analisado e limitações registradas.
- [ ] Navegação por teclado, zoom e leitor de tela revisados manualmente.
- [ ] Links sociais, dados de contato e conteúdo novo conferidos.

## No domínio publicado

- [ ] HTTPS, canonical, redirecionamentos e 404 corretos.
- [ ] Prévia continua não indexável; domínio de produção revisado pode ser indexado.
- [ ] OG tem URL absoluta e imagem acessível; compartilhamento conferido.
- [ ] Sitemap só contém URLs públicas existentes.
- [ ] Dados estruturados refletem o conteúdo visível.
- [ ] Google Search Console e Bing verificados; sitemap enviado.
- [ ] Link do site atualizado nos canais oficiais.

## Manutenção

A cada atualização: executar as verificações, revisar alternativas de imagens, créditos, datas e links. Mensalmente: revisar agenda, links externos, Google/Bing e dependências com `npm outdated`/`npm audit`. Após novos conteúdos ou mudanças visuais: repetir axe e teclado. Quando houver dados suficientes, avaliar Core Web Vitals reais no Search Console/CrUX: LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 no percentil 75. Uma medição Lighthouse local não comprova esses valores em campo.

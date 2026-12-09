# Arquitetura e decisões

## Fluxo de geração

Conteúdo JSON/Markdown + templates Nunjucks → gerador → Vite → `dist`.

As saídas são isoladas: `.generated` para desenvolvimento, `.generated-test` para testes de geração e `.generated-build` para build. Isso evita que o servidor ativo e os testes apaguem os arquivos uns dos outros. O Vite só lê o manifesto de entradas ao construir; o preview serve `dist` sem depender do manifesto de desenvolvimento.

O gerador exige execução na raiz, valida slugs, dados mínimos, origem HTTPS e destino de geração. Nunjucks aplica escape aos valores. Markdown é conteúdo editorial confiável do repositório, não entrada de visitantes. Não editar as pastas geradas.

## Conteúdo e interfaces

- `content/site.json`: nome, descrição, canais, slugs dos projetos e agenda.
- Arquivos Markdown: projetos com situação, ano, descrição, capa, galeria e fonte.
- `content/instagram-raw.json`: metadados, legenda disponível, data e origem dos 55 registros recuperados.
- `content/editorial.json`: título, categoria e resumo revisados para cada shortcode.
- `content/people.json`: nomes e funções com o contexto histórico e a fonte.
- `content/highlights.json`: sete destaques identificados no perfil.

`prepareArchive` impede IDs duplicados/inválidos e registros sem revisão editorial; mantém a data da publicação separada da data de uma atividade histórica. Posts sem legenda recuperável conservam imagem, data e fonte. Um vídeo com capa preta é apresentado por texto em vez de usar a miniatura sem informação.

## Visual e interação

Cabeçalho claro, faixa de cores e organização por imagens e blocos culturais orientados pela referência Cultura/RN. A imagem teatral anexa orientou proporção da capa, chamadas e módulos fotográficos. A paleta deriva da marca fornecida: roxo, rosa, turquesa, amarelo e laranja. O azul da borda não é uma cor da interface. O arquivo da marca é preservado; uma máscara circular CSS evita exibir os cantos azuis.

O cenário de cortinas e estrelas é ilustração gerada, com indicação visível de sua natureza. Fotografias de pessoas e atividades vêm das publicações, sem pessoas sintéticas apresentadas como integrantes. As fotos originais podem conter azul em roupas, cenário ou arte de divulgação; isso não altera a paleta da interface.

Navegação permanece baseada em links HTML. JavaScript acrescenta menu, cortina de saída de 300 ms, entrada de conteúdo, estrelas lentas, entradas ao rolar e filtros do acervo. Links externos, modificadores, downloads e âncoras mantêm seu comportamento normal. Sem JavaScript, páginas e navegação continuam disponíveis.

O botão de movimento interrompe animações/transições e salva apenas essa preferência em localStorage. `prefers-reduced-motion` desativa os efeitos automaticamente. Não há analytics, cookies próprios, formulários ou embeds sociais automáticos.

## Build e hospedagem

Vite 8.4.2 foi confirmado no registro npm. Node usado: 24.22.1. O lockfile registra as versões resolvidas. Sharp produz WebP de 320/640 pixels sem ampliar originais e comprime o cenário. A build não copia os JPEGs brutos do Instagram nem o PNG grande do cenário. OG possui 1200 × 630.

`SITE_URL` é uma origem HTTPS. `SITE_INDEXABLE=true` só libera indexação na geração de produção, fora de prévias e branches diferentes de main no Cloudflare. A 404 sempre fica fora do índice. Não há URLs fictícias no sitemap nem lastmod artificial. A auditoria de produção usa apenas uma fixture local e restaura a prévia.

Sem push, deploy ou DNS alterado. A branch continua `feat/site-institucional`, no diretório solicitado.

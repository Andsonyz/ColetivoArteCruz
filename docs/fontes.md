# Fontes e inventário editorial

Levantamento iniciado em 08/12/2026; revisão visual e técnica continuada em 09/12/2026.

## Instagram oficial

https://www.instagram.com/coletivo.artecruz/

A primeira consulta HTTP forneceu apenas a biografia e a imagem do perfil. Na revisão, a sessão já aberta do usuário no Brave permitiu ler a grade, as legendas acessíveis, a aba Reels e os títulos/URLs dos destaques. Foram identificados **55 shortcodes distintos** entre publicações, vídeos e colaborações. O contador exibido no perfil não foi usado como prova de inventário: ele não corresponde necessariamente à união entre as listagens consultadas.

Cada endereço identificado foi consultado por HTTP público, sem cookies, credenciais, mensagens privadas ou endpoints autenticados. A coleta está em `scripts/collect-instagram.py`. Ela conserva dados anteriores quando uma nova consulta falha e não é executada durante a build. O site funciona sem consultar o Instagram.

## O que foi preservado

`content/instagram-raw.json` contém endereço, shortcode, metadados disponíveis, data de postagem, legenda disponível e caminho da imagem de origem. `content/editorial.json` acrescenta títulos, categorias e resumos revisados. Cada registro possui página em `/memoria/SHORTCODE/`, com contexto, data, fonte e caminho para o original. As páginas exibem resumos e breves trechos das legendas, com link para o texto completo na origem, sem transformar convites antigos em chamadas vigentes.

Foram baixadas 55 imagens/capas. Uma capa preta, sem informação visual aproveitável, é conservada no material de origem e substituída por uma indicação textual na página. Seis publicações não forneceram legenda nos metadados consultados; as páginas informam esse limite, preservando imagem e fonte. A disponibilidade de um texto em outros modos do Instagram não foi presumida.

As fotografias/capas são creditadas ao autor indicado nos metadados, incluindo publicações compartilhadas com Natal Encantado de Riacho da Cruz, Prefeitura Riacho da Cruz e Marcos Aurélio Rêgo. A coleta não identifica automaticamente pessoas nas fotos. Crédito de publicação não equivale a autoria fotográfica individual; obter os créditos originais para lançamento quando o grupo os disponibilizar.

## Projetos e pessoas

- Apresentação do grupo e território: `C5lT-aIORWs`.
- Auto de Natal 2025: `DPzg3KHEcUh`, `DQSTZ4dkq7T`, `DSRZ078jhLh`, entre outros.
- Direção/produção 2026: `Dc7QlCaM5GG` e `Dc7QXm3sx6c`.
- Preparação de 2026: `DdK9K16HO3K`, `DdK9O-kMlXA`, `DfLfmufMzJ_`, entre outros.
- Raimundo Nonato/Raimundo Nonato Maia: `DQSTZ4dkq7T` e `DOy3_m5kUR8`, com o contexto de 2025.
- Isabella Rocha e Paulo Cezar: `CvavaGNpI82`, que os apresenta como diretores em 2023.
- Sextou da Gente: `CtCPcECuh-Q`, `Cs_wMtyuruu`, `DL5M8rOMbDE`.
- Semana da Criança: `CyTbyZjuPrg` e `DL5MzeMMCO-`.
- Oficinas e formação: `Crqcq25ODf8`, `CvathwdJHUL`, `DOlyO1EDhj8` e outros.

**Cancelamento de 2026:** confirmado expressamente pelo usuário durante a revisão. Não foi inventado motivo, data de decisão ou comunicado oficial. Convites antigos de 2026 são acompanhados por aviso de cancelamento. As fontes divergem em algumas referências numéricas de edição; o texto histórico é preservado sem corrigir silenciosamente a fonte.

## Destaques e limites de cobertura

Foram documentados os sete destaques visíveis: Auto 2026, Isabella Rocha, Paulo Cezar, Raimundo Maia, Auto 2025, SEXTOU da GENTE e ARTE-CRUZ. Seus links estão no site e em `content/highlights.json`. Os stories e vídeos completos são acessados na plataforma original; não foram transcritos integralmente ou baixados como vídeos. Não declarar que esse inventário é uma cópia integral e permanente da conta, de seus comentários, stories expirados ou conteúdo privado.

## Marca e arte gerada

A logomarca colorida foi fornecida no anexo `image-1.png`, preservado como `public/media/marca-original.png`. A segunda imagem foi referência de composição teatral, não um layout copiado.

`public/media/cenario-estrelas.png` foi gerado com a ferramenta de imagem para esta revisão: cortinas em tons ameixa, luz âmbar e estrelas cenográficas, sem pessoas, texto ou identificação de espetáculo realizado. A build gera uma versão WebP. É marcado no site como cenário ilustrativo. A origem foi `C:/Users/anton/.codex/generated_images/01a2579c-2b0f-7de0-b95f-d010fbb06af0/exec-189c846c-e675-4086-8245-a149c37400c1.png`.

## Referências visuais

- **Principal: https://www.cultura.rn.gov.br/** — inspecionado visualmente no Brave, em tamanhos de janela distintos: cabeçalho claro, faixa de cores, navegação por áreas, destaque fotográfico e blocos de notícias/serviços. Usado como orientação de estrutura, sem copiar marca, conteúdo ou imagens governamentais.
- Imagem teatral anexa — orientou capa de atmosfera, chamadas e organização fotográfica.
- https://amaciedesignstudio.com/, https://kalogirourania.com/ e https://ciranduis.com/ — referências de apresentação autoral, conteúdo e projetos já consultadas no planejamento.
- https://mapa.cultura.gov.br/ — referência de informação cultural fornecida; acesso integral não comprovado.

## Antes do lançamento

Confirmar direitos e créditos individuais das fotografias, revisão de nomes e funções atuais, eventual comunicado público do cancelamento, domínio final e outras informações institucionais que o grupo queira acrescentar. Não há depoimentos, números de impacto ou credenciais inventados.

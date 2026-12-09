# SEO e descoberta

## Os 20 itens solicitados

| Item                 | Implementação / verificação                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1. sitemap.xml       | Gerado das rotas publicadas; sem 404, sem lastmod fictício. Sem domínio, fica sem URLs.                                                 |
| 2. robots.txt        | Prévia bloqueia rastreamento; produção libera e aponta para o sitemap.                                                                  |
| 3. noindex           | Removido apenas na build de produção indexável. Metatag e cabeçalho protegem prévias.                                                   |
| 4. Canonical         | Individual, absoluto, derivado de SITE_URL; ausente na 404.                                                                             |
| 5. Metatítulos       | Específicos por página e projeto.                                                                                                       |
| 6. Metadescrições    | Texto próprio por página, sem garantia de uso pelo buscador.                                                                            |
| 7. H1                | Um por documento, verificado na suíte.                                                                                                  |
| 8. Ordem dos títulos | Seções H2; cartões H3; validar também com leitor de tela.                                                                               |
| 9. Texto alternativo | Perfil com descrição; cartaz decorativo oculto dos leitores; texto equivalente visível.                                                 |
| 10. Schema           | Organization, WebPage e BreadcrumbList quando há domínio. Event só com evento futuro datado e local confirmado. Não há evento fictício. |
| 11. Links internos   | HTML com href real, navegação sem JavaScript; projetos ligados à listagem.                                                              |
| 12. Links quebrados  | Testes percorrem links internos; links externos exigem consulta no lançamento e manutenção.                                             |
| 13. Imagens          | Fotografias e capas em WebP de 320/640 pixels, cenário comprimido, dimensões declaradas e carregamento tardio fora da primeira tela.    |
| 14. Core Web Vitals  | CSS/JS pequenos, sem fontes externas e sem embeds. Lighthouse local e acompanhamento de campo posterior.                                |
| 15. Mobile           | Verificado em 320, 390 e 1440 pixels; menu progressivo.                                                                                 |
| 16. HTTPS            | SITE_URL aceita HTTPS; certificado e redirecionamento devem ser verificados no domínio publicado.                                       |
| 17. URLs             | Slugs minúsculos com hífen e diretórios com barra final; 404 real.                                                                      |
| 18. OG               | Título/descrição por página, imagem tipográfica 1200 × 630, alt e Twitter card.                                                         |
| 19. Search Console   | Configuração externa no procedimento abaixo; sem tokens fictícios.                                                                      |
| 20. llms.txt         | Resumo e links oficiais; complementar, não constitui sinal de ranking.                                                                  |

## Google e Bing após publicar

1. No Google Search Console, adicione uma propriedade do tipo Domínio com o endereço registrado. Copie o registro TXT fornecido pelo Google para a zona DNS ativa no Cloudflare. Não remova TXT existentes.
2. Aguarde o DNS e confirme a propriedade. Em Sitemaps, envie `https://SEU-DOMINIO/sitemap.xml`, substituindo pelo domínio real.
3. Inspecione a URL inicial e uma página de projeto; verifique a versão publicada e solicite indexação se necessário.
4. No Bing Webmaster Tools, importe a propriedade verificada do Google ou siga sua verificação por DNS. Envie o mesmo sitemap.
5. Acompanhe indexação, erros, consultas e experiência da página. A validação de propriedade depende da conta do responsável, não de código local.

Não bloquear por robots uma URL já indexada se o objetivo é que o buscador leia noindex. Robots não é controle de acesso; prévias confidenciais precisam de autenticação. A combinação de noindex e robots atual é proteção inicial de uma prévia ainda não publicada.

## Conteúdo e presença fora do site

Manter nome, descrição e URL consistentes no Instagram e em cadastros culturais legítimos. Incluir o endereço do site na biografia quando publicado. Solicitar links contextuais a parceiros reais e cadastrar projetos nos mapas culturais pertinentes com dados verdadeiros. Perfil de empresa em mapas comerciais depende de elegibilidade e atividade presencial; não inventar sede.

Priorizar páginas que respondem a perguntas reais sobre projeto, edição, programação e acesso. Não criar páginas de cidades sem atuação confirmada, listas artificiais de palavras-chave ou notícias fictícias. Dados estruturados não garantem resultados enriquecidos. Não há promessa de posição, tráfego, indexação ou citação por IA.

Referências técnicas: [Google: JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [Google: busca com IA](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Vite](https://vite.dev/guide/), [Cloudflare: páginas estáticas](https://developers.cloudflare.com/pages/configuration/serving-pages/).

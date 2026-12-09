# Publicação no Cloudflare Pages e Registro.br

Nenhum push, deploy, alteração de DNS ou configuração de conta foi realizado nesta entrega.

## Preparar o projeto

1. Revise conteúdo e créditos; obtenha o domínio real. Faça os testes de `README.md`.
2. Envie o repositório ao GitHub quando decidir publicar. Este trabalho está na branch `feat/site-institucional`; o procedimento de produção pressupõe integração revisada em `main`.
3. No Cloudflare, abra Workers & Pages, crie um projeto Pages conectado ao repositório correto e selecione `main` como branch de produção.
4. Configure Node 24 (`NODE_VERSION=24`), saída `dist`, diretório raiz do repositório.
5. Comando de build: `npm run build:production`. Em Production, defina `SITE_URL` com a origem HTTPS real, sem caminho, e `SITE_INDEXABLE=true` somente quando o domínio estiver pronto e o conteúdo revisado. Para a primeira publicação técnica, use false.
6. Em Preview, defina `SITE_INDEXABLE=false` e use `npm run build` quando houver opção de comando por ambiente. O gerador também bloqueia branches diferentes de main mesmo se alguém reutilizar as variáveis de produção.

## Conectar o domínio

Para usar o domínio raiz, adicione-o como zona no Cloudflare e copie os nameservers atribuídos por ele. No Registro.br, abra o domínio e substitua os servidores DNS pelos valores exatos fornecidos. Antes disso, copie todos os registros existentes para a zona nova, especialmente MX/TXT de e-mail. Aguarde propagação.

Em Pages → projeto → Custom domains, adicione o domínio. Não crie somente um CNAME manual sem associar o domínio ao projeto. Cloudflare provisionará os registros/certificado conforme a configuração.

Se usar apenas um subdomínio com DNS externo, siga a alternativa de CNAME documentada pelo Cloudflare. Não copie valores fictícios deste documento para o DNS.

Escolha a origem canônica, preferencialmente domínio raiz sem www. Crie redirecionamentos permanentes no Cloudflare para www e para o endereço de produção pages.dev, preservando caminho e query. Não redirecione indiscriminadamente domínios de prévia. Registre as regras reais neste documento quando configuradas.

## Validar antes de liberar indexação

Verifique HTTPS e validade do certificado, HTTP→HTTPS, www→origem escolhida, pages.dev→domínio e rotas internas acessadas diretamente. Teste uma URL inexistente: deve retornar 404, não 200. Confira `_headers`, sitemap, robots e canonical no HTML recebido. Valide JSON-LD no Schema Markup Validator e, para tipos compatíveis, no Rich Results Test do Google.

Quando pronto, `SITE_INDEXABLE=true` em Production e nova build em main. Verifique ausência de X-Robots-Tag/noindex nas páginas públicas e presença na 404. Envie o sitemap ao Google/Bing conforme `seo.md`.

## Teste local com comportamento do Pages

`npm run test:pages` usa Wrangler local sem publicar; testa cabeçalhos, rotas e 404 real. O preview do Vite serve para revisão visual, não para comprovar todos os comportamentos da hospedagem.

## Rollback

No painel Pages, selecione uma implantação anterior validada e faça rollback. Corrija o repositório e gere nova implantação. Mudanças de DNS têm propagação própria e não são revertidas por rollback de arquivos. Evite regras de cache adicionais sem necessidade; Pages já oferece cache de assets.

Referências: [domínios](https://developers.cloudflare.com/pages/configuration/custom-domains/), [servir páginas](https://developers.cloudflare.com/pages/configuration/serving-pages/).

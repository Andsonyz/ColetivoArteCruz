# Coletivo Arte-Cruz

Site cultural estático do coletivo, com Vite 8.4.2, TypeScript e HTML gerado com Nunjucks. A versão atual reúne 70 páginas: apresentação, seis projetos, pessoas, agenda, acessibilidade, memória e 55 registros individuais do Instagram. Preparado para Cloudflare Pages.

## Executar no Windows

Instale Node.js 24 LTS e abra o PowerShell:

```powershell
cd C:\Users\anton\ColetivoArteCruz
npm ci
npm run dev
```

Abra o endereço exibido no terminal (normalmente http://127.0.0.1:5173). Mudanças em `content`, `templates`, `src` e `public` regeneram as páginas.

## Verificar e visualizar a build

```powershell
npm run check
npm run validate:html
npx playwright install chromium
npm run test:browser
npm run test:pages
npm run preview
```

O preview normalmente abre em http://127.0.0.1:4173. Para encerrar o servidor, Ctrl+C. A build local é deliberadamente não indexável. Não publique `dist` antes de configurar o domínio e seguir o checklist.

```powershell
npm run audit:lighthouse
npm run audit:production
npm audit
```

Relatórios e capturas ficam em `reports/` e `playwright-report/`, fora do Git. Lighthouse usa a build existente e não comprova métricas de campo.

`audit:production` usa o domínio reservado `artecruz.example` exclusivamente em uma simulação local para avaliar a configuração indexável. Ao terminar, restaura a build de prévia; não publica o site. `npm run verify` reúne tipos, testes, build, HTML, navegador e Pages, nessa ordem.

## Documentação

- [Arquitetura e decisões](docs/arquitetura.md)
- [Editar conteúdo](docs/conteudo.md)
- [Fontes, referências e pendências](docs/fontes.md)
- [SEO: os 20 itens](docs/seo.md)
- [Acessibilidade e validação](docs/acessibilidade.md)
- [Publicação e domínio](docs/publicacao.md)
- [Checklist de lançamento](docs/lancamento.md)
- [Registro de verificação](docs/verificacao.md)

Sem push ou publicação automática nesta entrega. O conteúdo utiliza publicações públicas identificadas no navegador e metadados de seus endereços, com fotografias locais, resumos, trechos das legendas históricas e fontes. Há também sete links de destaques; os vídeos/stories completos permanecem no Instagram. A edição de 2026 do Auto de Natal foi cancelada, conforme confirmação do responsável pelo site.

A identidade visual utiliza a logomarca fornecida e sua paleta roxa, rosa, turquesa e amarela, sem usar o azul da borda como cor da interface. O cenário teatral ilustrativo foi gerado para o site e é identificado como tal. Transições de navegação, estrelas e entradas de seções podem ser pausadas; a preferência de movimento reduzido é respeitada.

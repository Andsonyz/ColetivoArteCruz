# Como editar o conteúdo

## Informações do grupo

Abra `content/site.json`. Edite `name`, `description` e `instagram` apenas com dados confirmados. O domínio pertence à configuração de ambiente, não a esse arquivo.

## Adicionar um projeto

1. Crie `content/nome-do-projeto.md` usando `content/auto-de-natal-2026.md` como referência.
2. Use um slug minúsculo sem acentos e com hífens; o nome do arquivo deve coincidir com `slug`.
3. Preencha `title`, `slug`, `category`, `year`, `edition`, `status`, `description`, `source` e `verified`. Use `coverId` para a capa de um registro do acervo e `gallery` para uma lista de shortcodes. Para ilustração, use `artwork` e `artworkType: illustration` e indique isso no conteúdo.
4. Escreva o texto abaixo do segundo `---`. Use `##` para seções: o título H1 é gerado pelo template.
5. Adicione o slug à lista `projects` em `content/site.json`.
6. Execute `npm run check` e confira `/projetos/` e a página individual.

Markdown é publicado como HTML confiável; revise links e não cole scripts, embeds ou HTML obtido de terceiros. As páginas de projeto e os cartões usam seus dados; adaptações de destaques da capa devem ser feitas no template quando mudar a edição em destaque.

## Agenda

`events` vazio é intencional: não há próxima atividade confirmada para divulgar, e a edição de 2026 do Auto de Natal foi cancelada. Não inferir datas pelo ano do espetáculo. Eventos devem ter título, início ISO 8601 com fuso, rótulo de data, local, URL oficial e fonte. O gerador distingue próximos eventos e arquivo pelo início; a agenda mostra ambos. Atividades antigas do Instagram ficam também na memória, com a data de postagem separada da data da atividade.

## Imagens e galerias

Copie originais autorizados para `public/media/`. Registre autor, origem, licença/autorização e texto alternativo em `docs/fontes.md`. Não use URLs temporárias do CDN do Instagram no HTML. Para novas fotos, gere tamanhos adequados com Sharp e use `<picture>`/`srcset`, `width`, `height` e `loading="lazy"` fora da primeira tela. Não amplie a imagem atual do perfil.

As galerias ficam nas páginas dos projetos, com legendas e links de crédito. Os vídeos desta versão são representados por capas e links para o original, não por players incorporados. Se futuramente publicar um player local, fornecer legendas, transcrição e alternativas adequadas ao conteúdo.

## Memória e publicações

O inventário atual contém 55 shortcodes distintos recuperados da grade e da aba Reels, além de sete destaques. Para acrescentar um registro, documente a URL pública, data da postagem, metadados, legenda disponível e imagem em `instagram-raw.json`; acrescente título, categoria e resumo em `editorial.json` usando o mesmo ID. O gerador cria a página e a inclui no acervo automaticamente. Não invente uma legenda quando ela não estiver disponível.

`scripts/collect-instagram.py` é uma ferramenta manual de atualização por HTTP público; não roda em desenvolvimento/build. Exige Python e conexão à internet. O inventário de URLs é explícito. Revise os resultados antes de aceitar uma atualização; uma falha de rede não deve apagar registros já preservados. O site público usa apenas arquivos locais.

Os resumos precisam distinguir uma chamada antiga de uma atividade vigente. Todo registro de preparação de 2026 recebe aviso de cancelamento. Modificar esse tratamento requer revisar o comunicado com o responsável pelo grupo.

## Pessoas e destaques

Edite `people.json` com nome, função, contexto, ano e shortcode da fonte. Uma foto de equipe sem nomes não autoriza atribuir identidades ou cargos a pessoas individuais. Os destaques são links em `highlights.json`; não representam uma transcrição integral dos stories.

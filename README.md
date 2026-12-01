# Soulab Digital — Landing Page

Landing page da Soulab Digital — sua escola de música online. Endereço: https://soulab.com.br

## Onde está cada coisa
- `site/index.html` — a página inteira (HTML, CSS e JS, sem dependências).
- `site/assets/` — imagens (logo).
- `.github/workflows/pages.yml` — publica a pasta `site` no GitHub Pages a cada mudança na `main`.
- `wrangler.jsonc` — configuração alternativa para o Cloudflare (não usada no momento).

## Publicação
O GitHub Pages publica automaticamente a cada mudança na branch `main` (Settings → Pages → Source: GitHub Actions; domínio soulab.com.br). O DNS e o e-mail ficam na Hostinger.

## Formulário → CRM
O formulário (`#lead`) grava na aba Interessados do CRM SOULAB pela função `receber_interessado_do_site` do Supabase (projeto crm-soulab). A chave usada na página é a chave pública (publishable) do Supabase: ela só permite essa função.

## Antes de divulgar
- Substituir os números da seção "Soulab em números" pelos dados reais
- Substituir os depoimentos de exemplo (array `T` no script) e os cards de professores por dados reais
- Ajustar links do WhatsApp e das redes sociais

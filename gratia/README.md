# Gratia — Loja de camisetas católicas

Site de vendas da marca **Gratia** (Utere Gratia · cum MMXXVI), feito a partir da estrutura da landing page da SOULAB.

## Onde está cada coisa
- `gratia/index.html` — a loja (HTML, CSS e JS, sem dependências).
- `gratia/produtos.js` — camisetas, cores, preços, tamanhos e número do WhatsApp. Loja e provador leem daqui: mude uma vez e vale para os dois.
- `gratia/provador/index.html` — provador virtual: arco 3D de cartões de vidro, modelo que "veste" a camiseta escolhida com scan, cartão de compra (tamanho, cor, Comprar pelo WhatsApp). Abre direto numa camiseta com `provador/index.html#id-da-camiseta`.
- `gratia/assets/logo-instagram.jpg` — logo de referência (perfil do Instagram).

## Identidade visual
- Marrom Gratia `#322020` · Off-white `#EEEEEE` · Papel `#F6F3EF`
- Fonte: Inter Tight (900 para a marca, itálico para "UTERE")

## Como funciona a compra
O cliente escolhe camiseta, cor, tamanho e quantidade, monta a sacola (fica salva no navegador)
e finaliza pelo WhatsApp: a sacola vira uma mensagem pronta com itens e total.

## Antes de divulgar
- Trocar o número do WhatsApp (`const WHATS` em `produtos.js`) pelo número real
- Revisar produtos, preços e cores no array `PRODUCTS` (em `produtos.js`)
- Provador: a sala e o modelo são ilustrações em código. Com fotos próprias (modelo vestindo cada camiseta), dá para trocar por imagens (e, quando houver, trocar os desenhos por fotos reais)
- Colocar o link real do Instagram (procure por `instagram.com/`)
- Confirmar frete grátis (`FRETE_GRATIS`), prazos, trocas e formas de pagamento no FAQ
- Escolher onde publicar (domínio próprio). A pasta `site/` continua sendo só a SOULAB.

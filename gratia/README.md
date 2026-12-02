# Gratia — Loja de camisetas católicas

Site de vendas da marca **Gratia** (Utere Gratia · cum MMXXVI), feito a partir da estrutura da landing page da SOULAB.

## Onde está cada coisa
- `gratia/index.html` — o site inteiro (HTML, CSS e JS, sem dependências).
- `gratia/assets/logo-instagram.jpg` — logo de referência (perfil do Instagram).

## Identidade visual
- Marrom Gratia `#322020` · Off-white `#EEEEEE` · Papel `#F6F3EF`
- Fonte: Inter Tight (900 para a marca, itálico para "UTERE")

## Como funciona a compra
O cliente escolhe camiseta, cor, tamanho e quantidade, monta a sacola (fica salva no navegador)
e finaliza pelo WhatsApp: a sacola vira uma mensagem pronta com itens e total.

## Antes de divulgar
- Trocar o número do WhatsApp (`const WHATS` no script) pelo número real
- Revisar produtos, preços e cores no array `PRODUCTS` (e, quando houver, trocar os desenhos por fotos reais)
- Colocar o link real do Instagram (procure por `instagram.com/`)
- Confirmar frete grátis (`FRETE_GRATIS`), prazos, trocas e formas de pagamento no FAQ
- Escolher onde publicar (domínio próprio). A pasta `site/` continua sendo só a SOULAB.

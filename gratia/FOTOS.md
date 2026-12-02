# Fotos para o provador (pessoa real + camiseta real)

Para cada camiseta, em cada cor, são dois tipos de foto.

## 1. A peça sozinha (para os cartões, a loja e a sacola)
- 1 foto da camiseta de frente, esticada numa superfície ou num cabide, sem a pessoa.
- Luz natural ou difusa, sem sombra forte. Foto de frente, sem inclinação.

## 2. Você vestindo a camiseta, girando no lugar (giro 360°)
- **Celular parado** num tripé ou apoiado, **na altura do peito**, a uns 2,5 m de distância. Ele não se mexe durante a sequência.
- **Fundo liso e claro** (parede branca ou lençol), sem objetos atrás. Isso facilita recortar o fundo.
- Enquadramento: da cabeça até o meio da coxa (ou até os pés, desde que seja igual em todas).
- Marque no chão onde ficam os pés (fita adesiva) e **gire sempre para a sua esquerda**, um pouquinho por foto, até dar a volta completa.
- Quantidade: **o mínimo são 4 fotos** (frente, lado, costas, outro lado). **8 fotos** já fica bom; **24 fotos** fica bem suave.
- Postura igual em todas: braços relaxados ao lado do corpo, olhando para a frente (para onde o corpo aponta).
- Mesma roupa no resto (calça escura, sem acessórios na frente da camiseta).
- Dica: grave um vídeo girando devagar (uns 10 segundos para a volta toda) em vez de tirar as fotos. Eu tiro os quadros do vídeo.

## Fundo transparente
O provador fica muito melhor com a pessoa **recortada** (PNG sem fundo). Dá para recortar no iPhone (tocar e segurar na pessoa → "Copiar"/"Compartilhar"), em sites de remover fundo, ou eu recorto se você mandar com fundo liso.

## Onde as fotos ficam no site
```
gratia/fotos/<camiseta>/<cor>/peca.png
gratia/fotos/<camiseta>/<cor>/giro/01.png, 02.png, 03.png...
```
E no `produtos.js`, dentro da camiseta:
```js
fotos:{ marrom:{ peca:'fotos/gratia-plena/marrom/peca.png',
                 giro:{pasta:'fotos/gratia-plena/marrom/giro', qtd:24, ext:'png'} } }
```
Camisetas/cores sem fotos continuam com o modelo 3D.

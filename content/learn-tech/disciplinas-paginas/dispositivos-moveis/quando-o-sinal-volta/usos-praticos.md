# Quando o sinal volta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Insistir cada vez menos
Para tentar de novo depois de uma falha, o guia do Android sugere aumentar o intervalo a cada tentativa. E diz que a decisão de continuar depende também do tipo de erro.

**O que fazer:** separe os erros em dois grupos: os que passam com o tempo e os que não passam. Só repita os primeiros.

**Fonte:** [Android, apps que funcionam sem rede](https://developer.android.com/topic/architecture/data-layer/offline-first)
## 2. O erro que ninguém viu
O manual do React Native pede para tratar os erros do `fetch`. Sem isso, eles somem em silêncio: nada quebra, e nada avisa.

**O que fazer:** procure no código cada `fetch` sem tratamento de erro. Desligue a rede e veja o que a tela diz.

**Fonte:** [React Native, rede](https://reactnative.dev/docs/network)
## 3. Pagou duas vezes
**Exemplo nosso:** a tela da loja trava, e a cliente aperta “pagar” de novo. Saem duas cobranças. O conserto foi criar um código por compra, antes do primeiro toque. O segundo pedido chega com o mesmo código, e o servidor o reconhece.

**O que fazer:** dê um código à compra, e não ao toque. E faça o servidor responder com o resultado da primeira.

# Pôr em ordem, uma caixa por vez: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O teste passou, e os empates se misturaram
Alguns motores de JavaScript já usaram um método estável para listas curtas e outro, não estável, para as longas. Quem testava com poucos itens via os empates na ordem certa. Com a lista de verdade, eles podiam se misturar.

A história terminou com a estabilidade virando regra da linguagem JavaScript.

**A lição para os seus testes:** quando a ordem dos empates importa, teste com uma lista comprida e com valores repetidos.

**Fonte:** [V8, Stable Array.prototype.sort](https://v8.dev/features/stable-sort)

## 2. A inserção ainda trabalha
Os métodos rápidos dividem a lista em pedaços cada vez menores. Num pedaço bem pequeno, a organização custa mais do que o serviço, e a inserção, que é simples, ganha.

Por isso, ela continua dentro de ordenações famosas. O texto sobre a ordenação do V8 conta que o método antigo mudava para a inserção quando o pedaço tinha até 10 itens.

**A ideia que se leva:** um método "pior" no papel pode ser o melhor para o tamanho que você tem.

**Fonte:** [V8, Getting things sorted in V8](https://v8.dev/blog/array-sort)

## 3. O 10 que veio antes do 9
**Exemplo nosso.** Uma tela mostrava os andares de um prédio nesta ordem: 1, 10, 2, 9. O código era só `andares.sort()`.

Sem outra instrução, o JavaScript compara como **texto**. No texto, "10" vem antes de "2", porque "1" vem antes de "2". A MDN avisa.

Para números, diga como comparar: `andares.sort((a, b) => a - b)`. O resultado negativo põe o `a` na frente; o positivo, o `b`; e zero deixa os dois como estavam.

**Para conferir:** [MDN, Array.prototype.sort](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)

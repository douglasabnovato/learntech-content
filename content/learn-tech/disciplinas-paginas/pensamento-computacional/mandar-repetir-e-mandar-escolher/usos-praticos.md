# Mandar repetir e mandar escolher: usos práticos

As fontes foram lidas em 28/12/2026.

## 1. Os filtros de verdade
O guia do canvas ensina os mesmos dois filtros: inverter, com 255 menos a cor, e cinza, com a média das três. Ele cita ainda uma média com pesos, em que o verde conta mais.

**O que fazer:** calcule à mão o cinza de (255, 0, 0) pela média. Dá 85. Depois compare com o filtro de um editor de fotos.

**Fonte:** [MDN, pixels no canvas (em inglês)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Pixel_manipulation_with_canvas)
## 2. O erro que tem número
Errar por um é tão comum que está na CWE, uma lista pública de fraquezas de software, com o número 193: usar um máximo ou um mínimo com 1 a mais ou 1 a menos.

**O que fazer:** em toda repetição, teste três casos: o primeiro, o último e a lista vazia.

**Fonte:** [CWE-193, erro por um (em inglês)](https://cwe.mitre.org/data/definitions/193.html)
## 3. A folha de pagamento
“Para cada funcionário, se fez hora extra, some.” É a mesma dupla dos filtros, com pessoas no lugar de pixels.

**O que fazer:** escreva uma tarefa sua com as palavras “para cada” e “se”. Se couber, uma planilha ou um programa pode fazê-la.

**Exemplo nosso, inventado:** a folha de uma oficina.

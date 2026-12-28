# A lista que responde: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O 80 antes do 9
A documentação do `sort` avisa: sem uma função de comparação, os itens viram texto antes de comparar. O exemplo dela é o 80, que fica antes do 9.

**O que fazer:** procure `.sort()` sem nada dentro no seu código. Se a lista é de números, passe a função.

**Fonte:** [MDN, Array.prototype.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
## 2. A porta mais comum
O MDN diz que o `innerHTML` é provavelmente o caminho mais comum para o ataque em que o texto de um estranho roda na página dos outros.

**O que fazer:** para mostrar texto, use `textContent`. Procure `innerHTML` no projeto e pergunte, em cada um, quem escreveu aquele conteúdo.

**Fonte:** [MDN, innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
## 3. A chamada da escola
**Exemplo nosso:** a professora marca as faltas numa lista de 32 nomes. Com os dados num vetor, contar os presentes é uma linha. Com os dados só na tela, é contar com o dedo.

**O que fazer:** guarde os dados num lugar só, e faça a tela sair deles. Nunca leia a tela para saber o que está guardado.

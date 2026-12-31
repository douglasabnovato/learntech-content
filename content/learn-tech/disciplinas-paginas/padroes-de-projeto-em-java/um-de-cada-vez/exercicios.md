# Um de cada vez: exercícios resolvidos

O carrinho pode estar na prateleira, emprestado, em conserto ou aposentado. Na sala de festas, um centro combina som, luz e porta.

## As situações

### 1. Três campos soltos
**Enunciado.** Um programa guarda a situação em três campos de sim ou não. Quantas combinações existem?

**Resolução.** Cada campo tem dois valores: 2 × 2 × 2 = 8.

**Resposta:** **são 8 combinações, mesmo as que não fazem sentido**. Se só quatro valem, há quatro defeitos esperando.

### 2. Em conserto
**Enunciado.** O carrinho está em conserto. Pela tabela do capítulo, o que o método `pode()` devolve?

**Resolução.** Procure a linha `conserto`. Ela tem duas ações: uma volta para a prateleira, e a outra aposenta.

**Resposta:** **devolve a lista `['consertar', 'aposentar']`, com as duas ações**. Emprestar não aparece ali.

### 3. E quando se perde?
**Enunciado.** Inclua na tabela a situação “perdido”, com a volta para quando o brinquedo for achado. O que muda nas funções?

**Resolução.** Em `emprestado`, entre a ação `perder: 'perdido'`. Depois, a situação nova: `perdido: { achar: 'prateleira' }`.

**Resposta:** **nada muda nas funções: só a tabela cresce**. É o bom de ter o desenho num lugar.

### 4. A mistura impossível
**Enunciado.** O programa antigo tinha dois campos: `emprestado` e `quebrado`. Pela regra da casa, que combinação não faz sentido?

**Resolução.** Brinquedo quebrado volta e vai para o conserto. Então não pode estar com a criança ao mesmo tempo.

**Resposta:** **os dois com “sim”: emprestado e quebrado**. Se a Marta quiser saber que quebrou na casa da criança, falta uma situação.

## Um item por vez

### 5. O item pulado
**Enunciado.** O laço percorre `['a', 'b', 'c', 'd']` e tira o `b` quando o encontra. Por que o `c` não é visto?

**Resolução.** Contando a partir de 1: ao tirar o item da posição 2, o `c` passa da 3 para a 2. O laço já vai para a 3, onde está o `d`. No código, a contagem começa em 0.

**Resposta:** **porque ele caiu numa posição já visitada**. Nenhum erro aparece.

### 6. Conserte o laço
**Enunciado.** Escreva duas formas de tirar o `b` da lista `outra` sem pular nenhum item.

**Resolução.** Percorra uma cópia: `for (const x of [...outra])`. Ou crie a lista nova: `outra.filter((x) => x !== 'b')`.

**Resposta:** **percorrer uma cópia ou filtrar para outra lista**. As duas deixam a lista percorrida em paz.

### 7. Só os dois primeiros
**Enunciado.** A Marta só quer os dois primeiros nomes de `todos()`, que percorre duas salas. É preciso passar pelas duas?

**Resolução.** Peça o iterador com `const it = todos();` e chame `it.next().value` duas vezes. Saem urso e pipa, da primeira sala.

**Resposta:** **não: a segunda sala nem chega a ser aberta**. O iterador só anda quando alguém pede.

## O centro

### 8. Cinco peças
**Enunciado.** Com 5 peças que dependem umas das outras, quantas ligações diretas pode haver? E com um mediador no meio?

**Resolução.** Conte uma ligação por par: 5 × 4 ÷ 2 = 10. Com o centro, uma para cada peça.

**Resposta:** **10 ligações diretas, ou 5 com o mediador**. Com 10 peças, seriam 45 ou 10.

### 9. Avisar ou combinar?
**Enunciado.** Quando a festa começa, cinco programas de outras equipes querem saber. É caso de mediador ou de observador?

**Resolução.** No mediador, o centro conhece as peças e decide o que cada uma faz. Aqui, quem avisa não deve decidir pelos outros.

**Resposta:** **observador: quem avisa não conhece os cinco**. Cada equipe decide o que fazer com a notícia.

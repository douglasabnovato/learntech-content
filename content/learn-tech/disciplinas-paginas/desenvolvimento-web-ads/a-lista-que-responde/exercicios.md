# A lista que responde: exercícios resolvidos

Os avisos moram num vetor, e a tela é o retrato dele. Mude os dados e desenhe de novo.

## O vetor

### 1. Dez, nove e um
**Enunciado.** O que sai de `[10, 9, 1].sort()`? Como ordenar pelo valor?

**Resolução.** Sem ajuda, o `sort` compara como texto, e “10” vem antes de “9”.

**Resposta:** **sai 1, 10, 9**. Para os números, use `sort((a, b) => a - b)`, que dá 1, 9, 10.

### 2. O buraco
**Enunciado.** O mural tem 5 avisos. O programa tirou 2 deles com `delete`, e a página escreve `avisos.length`. Que número aparece?

**Resolução.** O `delete` esvazia o lugar, mas não fecha o buraco.

**Resposta:** **5, e não 3**. Para tirar de verdade, use `filter`, que devolve uma lista só com os avisos que ficam.

### 3. Dois nomes
**Enunciado.** Depois de `const lista = avisos`, você faz `lista.push(novo)`. O `avisos` mudou?

**Resolução.** O sinal de igual não copiou nada: deu outro nome ao mesmo vetor.

**Resposta:** **mudou**. Para uma cópia da lista, escreva `[...avisos]`; os avisos dentro dela continuam os mesmos.

## Procurar e mudar

### 4. Sem mexer no original
**Enunciado.** Marque o aviso de número 1 como devolvido, criando outra lista e deixando a antiga como estava.

**Resolução.** O `map` devolve uma lista nova. Copie só o aviso que muda.

**Resposta:** **`avisos.map((a) => (a.id === 1 ? { ...a, devolvido: true } : a))`**.

### 5. Ninguém foi achado
**Enunciado.** O `lista.find(...)` devolveu `undefined`, e o programa quebrou em `.nome`. Como evitar?

**Resolução.** O `find` devolve isso quando nenhum item serve.

**Resposta:** **confira antes: `if (!aviso) return;`**. E diga à pessoa que o aviso não existe mais.

### 6. Azul guarda
**Enunciado.** A busca “azul guarda” não acha “Guarda-chuva azul”. O que mudar?

**Resolução.** O texto inteiro não aparece nessa ordem. Separe a busca em palavras.

**Resposta:** **exija que cada palavra apareça, em qualquer ordem**: `const palavras = simples(busca).split(/\s+/);` e `palavras.every((p) => simples(nome).includes(p))`. A `simples` é a do texto: tira acentos e maiúsculas.

## A tela

### 7. Qual foi o botão?
**Enunciado.** Cada aviso tem um botão “devolver”. Como o programa sabe de qual aviso é o botão tocado?

**Resolução.** A posição na tela muda quando se filtra ou se ordena. O número do aviso, não.

**Resposta:** **guarde o `id` no botão**, com `botao.dataset.id`, e ponha um ouvinte só, na lista inteira. Ele volta como texto: use `Number(botao.dataset.id)` antes de comparar.

### 8. Só quebra às vezes
**Enunciado.** O mural conta os avisos com `const total = lidos;` e depois `if (chegouNovo) total = lidos + 1;`. Por que ele só para quando chega um aviso novo?

**Resolução.** Uma `const` não aceita outro valor. E a linha do defeito só roda quando `chegouNovo` é verdadeiro.

**Resposta:** **a troca da `const` dá erro só nesse caminho**. Escolha de uma vez: `const total = chegouNovo ? lidos + 1 : lidos;`.

### 9. Cinquenta mil
**Enunciado.** Com 50 mil avisos, a página trava enquanto a pessoa digita. O que fazer?

**Resolução.** O navegador recebe e desenha tudo a cada letra. Ninguém lê 50 mil linhas.

**Resposta:** **mostre só os primeiros 50, e deixe a busca com o servidor**.

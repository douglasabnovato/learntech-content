# Embrulhar sem abrir: exercícios resolvidos

O carrinho custa R$ 4. A pilha soma 2, a sacola soma 1, e as semanas multiplicam. O procurador do álbum só busca a foto quando alguém pede.

## Decoradores

### 1. Pilha em dobro
**Enunciado.** Quanto custa `comPilha(comPilha(carrinho))`, com o carrinho a R$ 4 e a pilha a R$ 2? E faz sentido?

**Resolução.** De dentro para fora: 4, depois 4 + 2 = 6, depois 6 + 2 = 8.

**Resposta:** **R$ 8, e talvez não faça sentido**. O padrão não impede; quem monta precisa decidir.

### 2. As duas ordens
**Enunciado.** Confira na mão: pilha, sacola e depois 2 semanas; e pilha, 2 semanas e depois sacola. O carrinho custa R$ 4.

**Resolução.** Primeira: (4 + 2 + 1) × 2 = 14. Segunda: (4 + 2) × 2 + 1 = 13.

**Resposta:** **R$ 14 na primeira e R$ 13 na segunda**. Na segunda, a sacola é cobrada uma vez só.

### 3. Um desconto
**Enunciado.** Escreva um embrulho que tira R$ 1 do preço, sem deixar o total ficar negativo.

**Resolução.** `const comDesconto = (b) => ({ nome: () => b.nome() + ' − desconto', preco: () => Math.max(0, b.preco() - 1) });`

**Resposta:** **o carrinho com pilha cai de R$ 6 para R$ 5**. O `Math.max` segura o preço no zero.

## Qual embrulho é?

### 4. Mesma forma, outra intenção
**Enunciado.** O `comPilha` tem a mesma forma do carrinho que embrulha. Por que não é um procurador?

**Resolução.** Ele soma um serviço, e outros podem ser empilhados. O procurador controla o acesso a um objeto, e costuma criá-lo ou escolhê-lo.

**Resposta:** **pela intenção: ele soma, e não controla o acesso**. No desenho, os dois são quase iguais.

### 5. Outra forma por fora
**Enunciado.** Uma classe oferece `enviar(texto)` e, por dentro, chama `postMessage({ body })` de outra. É um decorador?

**Resolução.** Compare a forma de fora com a de dentro. Uma recebe um texto; a outra, um objeto com `body`.

**Resposta:** **não: é um adaptador, porque a forma muda**. Decorador e procurador mantêm a forma.

## Procuradores

### 6. Quantas buscas?
**Enunciado.** O álbum tem três fotos, com procurador. Quantas buscas se ninguém clicar? E se clicarem nas três, duas vezes cada?

**Resolução.** Abrir o álbum não busca nada. Cada foto é buscada no primeiro clique e guardada para o segundo.

**Resposta:** **nenhuma busca; e depois, três, uma por foto**. Sem guardar, seriam seis.

### 7. Só para sócios
**Enunciado.** Escreva um procurador que só mostra a foto a quem é sócio da brinquedoteca.

**Resolução.** `const soSocio = (foto, pessoa) => ({ mostrar: () => (pessoa.socio ? foto.mostrar() : 'só para sócios') });`

**Resposta:** **mesma forma por fora, com uma pergunta antes**. Quem não é sócio recebe o aviso.

### 8. Dois procuradores
**Enunciado.** Dá para juntar a foto que só busca quando pedem e a foto só para sócios? Em que ordem?

**Resolução.** Escreva `soSocio(fotoPreguicosa('urso'), pessoa)`. A pergunta sobre o sócio vem antes da busca.

**Resposta:** **sim, com a conferência do sócio por fora**. Assim, quem não é sócio nem provoca a busca.

### 9. O relatório que quebrou
**Enunciado.** A classe do carrinho ganhou `tamanho()`, e um relatório quebrou quando recebeu o carrinho embrulhado. Por quê?

**Resolução.** O embrulho repassa só `nome` e `preco`. Ninguém ensinou `tamanho` a ele.

**Resposta:** **o embrulho não repassa o método novo**. Ponha `tamanho` em todos os embrulhos. Entregar o carrinho sem embrulho só serve se o relatório não usa nome nem preço: ele perderia os extras.

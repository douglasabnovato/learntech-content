# Todos, algum, nenhum: exercícios resolvidos

Em JavaScript, `every` responde “todos”, `some` responde “algum” e `filter` devolve quem torna a frase verdadeira.

## Negar sem errar

### 1. O extintor
**Enunciado.** Escreva a negação de “toda barraca tem extintor”. Quantas barracas é preciso achar para derrubar a frase?

**Resolução.** Troque “toda” por “alguma” e negue o resto. Uma basta.

**Resposta:** **alguma barraca não tem extintor**. Não é “nenhuma barraca tem”.

### 2. A pulseira
**Enunciado.** Escreva a negação de “existe uma criança sem pulseira”. O que é preciso olhar para ter certeza?

**Resolução.** Troque “existe” por “toda” e negue “sem”. É preciso olhar todas as crianças.

**Resposta:** **toda criança tem a sua pulseira**. Negar “existe” obriga a olhar o grupo inteiro.

### 3. Duas partes
**Enunciado.** Escreva a negação de “todos vieram e alguém trouxe bolo”. O que acontece com o “e”?

**Resolução.** Basta uma das partes falhar. A primeira falha se alguém não veio; a segunda, se ninguém trouxe bolo.

**Resposta:** **alguém não veio, ou ninguém trouxe bolo**. O “e” virou “ou”.

## No programa

### 4. Quem serve?
**Enunciado.** No grupo {1, 2, 3, 4}, qual é o conjunto verdade de “x + 2 > 4”?

**Resolução.** 1 dá 3 e 2 dá 4: não passam. 3 dá 5 e 4 dá 6: passam.

**Resposta:** **{3, 4}, o que o `filter` devolveria**. A frase aberta virou um grupo.

### 5. Algum, no vazio
**Enunciado.** Em JavaScript, o que devolve `[].some(p)`, seja qual for a pergunta p?

**Resolução.** “Algum” precisa de alguém que sirva de exemplo. Na lista vazia não há ninguém.

**Resposta:** **devolve `false`, seja qual for a pergunta**. O `every`, na mesma lista, devolve `true`.

### 6. Um caixa só
**Enunciado.** Como testar, em JavaScript, se há exatamente um caixa aberto na lista `caixas`?

**Resolução.** `some` deixaria passar dois. Conte os abertos: `caixas.filter((c) => c.aberto).length === 1`.

**Resposta:** **conte com `filter` e compare com 1**. “Exatamente um” não é “algum”.

## Ler com cuidado

### 7. A ordem das palavras
**Enunciado.** “Para todo inteiro x existe um y maior.” “Existe um y maior que todo inteiro x.” Quais são verdadeiras?

**Resolução.** Na primeira, y pode mudar com x: use x + 1. Na segunda, um y só teria de ser maior até que ele mesmo.

**Resposta:** **a primeira é verdadeira, e a segunda, falsa**. São as mesmas palavras, em outra ordem.

### 8. Nem todos
**Enunciado.** “Nem todos pagaram” quer dizer o mesmo que “ninguém pagou”? Dê um caso que separe as duas.

**Resolução.** Com nove pagos e um não, a primeira frase é verdadeira, e a segunda, falsa.

**Resposta:** **não: “nem todos” é “algum não pagou”**. Os outros podem ter pago.

### 9. Zero pagamentos
**Enunciado.** O sistema diz: “todos os pagamentos de hoje foram conferidos”. Hoje não houve nenhum. É mentira?

**Resolução.** Não há pagamento sem conferir. No grupo vazio, “todos” é verdadeiro.

**Resposta:** **não é mentira, mas engana quem lê**. Mostre o número: “0 pagamentos hoje”.

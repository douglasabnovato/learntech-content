# O roteiro fixo e a visita: exercícios resolvidos

No capítulo, `Fechamento` fixa a ordem de fechar a sala. O acervo tem urso, dominó e damas em caixas. A regra da Marta é “até 6 anos e sem pilha”.

## O roteiro

### 1. O roteiro sozinho
**Enunciado.** O que faz `new Fechamento().fechar()` em JavaScript? E em Java, com a classe abstrata?

**Resolução.** O roteiro chega ao passo de conferir, que é obrigatório e não foi escrito. Em Java, não se cria objeto de classe abstrata.

**Resposta:** **em JavaScript, o erro `diga como esta sala confere`; em Java, nem compila**. O gancho opcional não daria erro.

### 2. A sala de fantasias
**Enunciado.** Escreva a sala de fantasias: conferir é “ver botões”, e o passo extra é “pendurar”. O que ela responde?

**Resolução.** `class SalaDeFantasias extends Fechamento { conferir() { return ['ver botões']; } extra() { return ['pendurar']; } }`

**Resposta:** **contar → ver botões → anotar → pendurar → apagar a luz**. A ordem veio pronta.

### 3. Outra ordem
**Enunciado.** Uma sala precisa anotar antes de conferir. O modelo do capítulo serve para ela?

**Resolução.** A ordem é justamente o que o modelo fixa. Trocar só numa sala quebraria a promessa.

**Resposta:** **não: essa sala precisa de outro roteiro**. Ou o modelo muda para todas, com um gancho novo antes de conferir.

## A visita

### 4. Contar brinquedos
**Enunciado.** Escreva um visitante que conta quantos brinquedos há no acervo, mesmo dentro de caixas.

**Resolução.** `{ brinquedo: () => 1, caixa: (c) => c.partes.reduce((a, x) => a + x, 0) }`. Cada brinquedo vale 1, e a caixa soma.

**Resposta:** **no acervo do capítulo, a resposta é 3**. Nenhuma peça do acervo mudou.

### 5. Chegou a fantasia
**Enunciado.** O acervo ganhou um tipo novo, “fantasia”. Há três visitantes: o que soma valores, o que lista os antigos e o que conta. Quantos mudam?

**Resolução.** Cada visitante tem uma resposta para cada tipo. Nenhum deles sabe o que fazer com a fantasia.

**Resposta:** **os três visitantes precisam aprender o tipo novo**. É o preço do padrão: pergunta nova é fácil, tipo novo é caro.

### 6. A caixa vazia
**Enunciado.** O visitante dos antigos junta as listas de dentro com `flat()`. O que ele devolve para uma caixa vazia?

**Resolução.** Não há partes, então a lista de partes é `[]`. Achatar uma lista vazia dá outra lista vazia.

**Resposta:** **uma lista vazia, `[]`, sem dar erro**. Nenhum caso especial foi preciso.

### 7. Na saída da pasta
**Enunciado.** Para apagar uma pasta com tudo dentro, por que o programa a apaga na saída, e não na entrada?

**Resolução.** Na entrada, os arquivos ainda estão lá. A pasta só pode ser apagada quando estiver vazia.

**Resposta:** **porque só na saída ela já está vazia**. Primeiro os arquivos, depois a pasta.

## A regra que vira árvore

### 8. Falta o ou
**Enunciado.** Escreva a regra “até 3 anos ou com pilha”. A linguagem do capítulo só tem `ate`, `temPilha`, `nao` e `e`.

**Resolução.** Crie a peça que falta: `const ou = (x, y) => ({ vale: (b) => x.vale(b) || y.vale(b), texto: '(' + x.texto + ' ou ' + y.texto + ')' })`.

**Resposta:** **`ou(ate(3), temPilha)`: ficam o urso e o robô**. Os parênteses evitam confusão quando o “ou” entra num “e”.

### 9. Negar um e
**Enunciado.** A regra `nao(e(ate(6), temPilha))` é igual a “acima de 6 anos e sem pilha”? Teste com o urso, indicado a partir de 1 ano e sem pilha.

**Resolução.** Negar um “e” dá um “ou”: acima de 6 anos ou sem pilha. O urso não tem pilha, e isso já basta.

**Resposta:** **não: o urso passa na primeira e cai na segunda**. Um caso diferente prova que não são iguais.

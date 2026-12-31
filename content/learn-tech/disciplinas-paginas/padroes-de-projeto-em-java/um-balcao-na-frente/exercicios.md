# Um balcão na frente, uma caixa dentro da outra: exercícios resolvidos

A `recepcao` consulta cadastro, estoque e agenda. Na doação, uma caixa pode ter brinquedos e outras caixas, e tudo responde a `contar`.

## A fachada

### 1. Quem é Ana?
**Enunciado.** Ana não tem cadastro. O que responde `recepcao.emprestar('ana', 'urso', 'sexta')`?

**Resolução.** A recepção procura o cadastro antes de tudo. Sem ele, não consulta o estoque nem escreve na agenda.

**Resposta:** **responde `não achei o cadastro` e para ali**. O urso continua na prateleira.

### 2. Recusar antes
**Enunciado.** No exemplo do capítulo, por que as recusas vêm antes de escrever na agenda?

**Resolução.** Se a agenda fosse escrita primeiro, um pedido recusado deixaria uma linha falsa.

**Resposta:** **para nada ficar pela metade quando há recusa**. Confira tudo, e só depois mude.

### 3. Caiu no meio
**Enunciado.** E se o programa cair depois de escrever na agenda e antes de mudar o estoque?

**Resolução.** A agenda diria que o urso saiu, e o estoque, que ele está na prateleira. A fachada não tem como voltar atrás.

**Resposta:** **os dois discordam, e a fachada não resolve**. Num banco, as duas escritas vão na mesma transação.

### 4. Quarenta métodos
**Enunciado.** A recepção cresceu e hoje tem 40 métodos. O que fazer com ela?

**Resolução.** Veja quem usa cada método. Quem empresta não organiza festas nem recebe doações.

**Resposta:** **dividir por quem pede: empréstimos, doações e festas**. Cada balcão volta a caber na cabeça.

### 5. Fachada ou adaptador?
**Enunciado.** A fachada e o adaptador ficam na frente de outra coisa. Qual é a diferença entre os dois?

**Resolução.** O adaptador existe porque a forma não encaixa, e segue uma forma que já existe. A fachada inventa uma forma nova.

**Resposta:** **o adaptador traduz, e a fachada simplifica**. A fachada costuma cobrir várias peças.

## Caixas dentro de caixas

### 6. Conte de dentro
**Enunciado.** Quantas peças há em `caixa('a', caixa('b', brinquedo('pipa', 3)), brinquedo('bola', 1))`?

**Resolução.** A caixa `b` pergunta à pipa e responde 3. A bola responde 1. A caixa `a` soma.

**Resposta:** **são 4 peças no total: 3 + 1**. A caixa de fora não soube que havia outra dentro.

### 7. O maior de todos
**Enunciado.** Escreva `maiorNumero`, que devolve o maior número de peças de um brinquedo em toda a árvore.

**Resolução.** No brinquedo: `() => pecas`. Na caixa: `() => Math.max(0, ...dentro.map((x) => x.maiorNumero()))`.

**Resposta:** **cada caixa devolve o maior entre os de dentro**. O `0` cuida da caixa vazia: sem ele, sairia `-Infinity`.

### 8. Uma lista simples
**Enunciado.** Você tem uma lista de brinquedos, sem nada dentro de nada. Precisa do composto?

**Resolução.** O composto serve quando a profundidade varia. Numa lista, ela é sempre a mesma.

**Resposta:** **não: um laço comum já resolve**. Guarde o padrão para quando houver caixa em caixa.

### 9. A volta sem fim
**Enunciado.** Puseram a doação dentro da caixa de jogos, que está dentro da doação. O que acontece ao chamar `contar`?

**Resolução.** A doação pergunta aos jogos, que perguntam à doação, que pergunta aos jogos.

**Resposta:** **ela se chama sem parar, até estourar a pilha de chamadas**. O programa para com erro. A recusa tem de estar em quem guarda.

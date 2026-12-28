# Do pedido ao diagrama: exercícios resolvidos

Quem pede um sistema conta o que faz. Para cada palavra da conversa, há uma pergunta que decide que peça ela é.

## Entidade, atributo ou regra?

### 1. Cidade
**Enunciado.** No cadastro de moradores, "cidade" é uma entidade ou um atributo do morador?

**Resolução.** Pergunte se é preciso guardar mais de uma informação sobre ela. Se só aparece escrita na ficha, não. Se cada cidade tem a sua taxa de entrega, sim.

**Resposta:** **depende**: só o nome, é atributo; com dados próprios, é entidade.

### 2. Mais de um telefone
**Enunciado.** Um morador pode ter vários telefones. Como desenhar isso, e o que vira nas tabelas?

**Resolução.** É um atributo que se repete, de nenhum a vários. Com `telefone1` e `telefone2`, o terceiro número obriga a mudar o banco.

**Resposta:** é um atributo com vários valores, (0, N), e vira **uma tabela de telefones**.

### 3. Idade ou nascimento
**Enunciado.** A ficha pede a idade da pessoa. É melhor guardar a idade ou a data de nascimento?

**Resolução.** A idade muda sozinha todo ano, e a data não. Da data se calcula a idade. Antes, pergunte se alguém precisa disso: dado pessoal sem uso só traz risco.

**Resposta:** a **data de nascimento**, e só se ela for mesmo necessária.

### 4. Pessoa ou empresa
**Enunciado.** Há clientes que são pessoas e clientes que são empresas. Uma coluna "tipo" basta, ou é uma especialização?

**Resolução.** Veja o que muda entre eles. Se é só o rótulo, a coluna basta. Aqui, um tem nascimento, e o outro tem um responsável.

**Resposta:** **é especialização**, porque cada tipo tem dados próprios.

## Quem se liga a quem

### 5. Ler em frases
**Enunciado.** Leia em português: Morador (0, N) — empresta — Exemplar (0, N).

**Resolução.** O primeiro número é o mínimo, e o segundo, o máximo. Leia um lado de cada vez, sem esquecer que o tempo passa.

**Resposta:** um morador pode levar **nenhum ou vários** exemplares, e um exemplar pode sair **nenhuma ou várias** vezes ao longo do tempo.

### 6. Uma pessoa de cada vez
**Enunciado.** "Um exemplar só pode estar com uma pessoa de cada vez." Então o (0, N) do desenho está errado?

**Resolução.** O (0, N) conta a história toda. "De cada vez" fala só dos empréstimos que ainda não voltaram. São duas coisas.

**Resposta:** **não está errado**. A frase é uma regra a mais: anote, e o capítulo 8 mostra o índice que a garante.

### 7. O item da nota
**Enunciado.** Uma nota de venda tem itens numerados: 1, 2, 3. O item é uma entidade fraca?

**Resolução.** "Item 2" só faz sentido dentro de uma nota. Sozinho, não identifica nada.

**Resposta:** **sim**. A chave é o número da nota mais o número do item.

### 8. Chefe e funcionário
**Enunciado.** Um funcionário é chefe de outros. Quantas entidades são, e quais os mínimos?

**Resolução.** Chefe e chefiado são funcionários: a mesma entidade, ligada a ela mesma. Escreva o papel em cada ponta. Alguém, no topo, não tem chefe.

**Resposta:** **uma entidade só**. O chefe tem de nenhum a vários chefiados, e cada um tem nenhum ou um chefe.

## Conversar com quem pede

### 9. Um relatório com tudo
**Enunciado.** A pessoa pede: "quero um relatório com tudo". Que pergunta ajuda mais?

**Resolução.** "Tudo" esconde a necessidade. O que ela vai decidir mostra que dados são precisos e de que período.

**Resposta:** "**Que decisão você toma com ele?**" O relatório é uma consulta, e quase nunca é uma tabela.

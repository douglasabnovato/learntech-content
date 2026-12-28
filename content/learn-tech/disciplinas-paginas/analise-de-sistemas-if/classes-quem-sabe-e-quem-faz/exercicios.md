# Classes: quem sabe e quem faz: exercícios resolvidos

Em cada um, procure quem tem os dados para decidir.

## É classe? Quantos de cada lado?

### 1. Cor da placa
**Enunciado.** "Cor da placa" deve virar uma classe? Quando a resposta mudaria?

**Resolução.** Não, enquanto for só um nome. Se cada cor tiver preço e estoque, ela passa a saber coisas próprias e vira classe.

### 2. Quantos de cada lado?
**Enunciado.** Aluno e turma: quantos podem existir de cada lado da ligação?

**Resolução.** Um aluno pode estar em nenhuma ou várias turmas; uma turma tem de zero a muitos alunos. Para guardar a nota, que é do par, surge a classe Matrícula.

## Onde mora a regra

### 3. O dono da regra
**Enunciado.** Em que classe mora a regra "não excluir cliente com encomenda em aberto"?

**Resolução.** Em quem consegue ver as encomendas do cliente. Aqui a lista está no Cliente, e a regra é dele: `podeSerExcluido`. O botão da tela não serve: haverá outra tela.

### 4. A idade
**Enunciado.** A idade de uma pessoa: é melhor guardar ou calcular?

**Resolução.** Calcular. Guarde a data de nascimento. A idade guardada fica errada no próximo aniversário.

### 5. O total da nota
**Enunciado.** O total de uma nota já emitida: é melhor guardar ou calcular?

**Resolução.** Guardar. É um documento do que aconteceu, e não pode mudar com a tabela.

## Quando o desenho muda

### 6. Três placas numa encomenda
**Enunciado.** A encomenda passa a poder ter três placas. O que muda no desenho?

**Resolução.** Encomenda passa a ter uma ou mais placas, e o preço soma todas. A agenda precisa de outra pergunta: três vagas no mesmo dia, ou o dia da última?

### 7. Herança ou papel?
**Enunciado.** Alguém propõe Cliente e Fornecedor herdando de Pessoa. Qual é o problema?

**Resolução.** E quando o fornecedor encomendar uma placa? A mesma pessoa teria dois cadastros. São **papéis**, e não tipos. Guarde a pessoa uma vez e ligue os papéis a ela.

### 8. Por que é privado?
**Enunciado.** Por que, na classe Encomenda, o campo `#pago` é privado?

**Resolução.** Porque só `confirmar` e `entregar` conferem o valor. Se fosse público, uma linha em qualquer lugar mudaria o saldo sem passar pela regra.

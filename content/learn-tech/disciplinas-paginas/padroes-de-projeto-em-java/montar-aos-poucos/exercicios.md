# Montar aos poucos, copiar o pronto: exercícios resolvidos

As peças são as do capítulo: `MontaReserva`, com criança, brinquedo e dia obrigatórios; o kit de festa, que se copia; e o `LivroDeEmprestimos`, que é único.

## Passo a passo

### 1. Só o brinquedo
**Enunciado.** O que sai de `new MontaReserva().leva('pipa').pronta()`? Lembre-se do que é obrigatório.

**Resolução.** Foi dito só o brinquedo. A `pronta` confere os três campos e junta os que faltam numa mensagem.

**Resposta:** **um erro, com a mensagem `falta: crianca, dia`**. Nenhuma reserva sai pela metade.

### 2. Por que uma cópia?
**Enunciado.** O método `pronta` devolve `Object.freeze({ ...this.#dados })`. Por que uma cópia, e não os próprios dados?

**Resolução.** Quem montou ainda tem o montador na mão. Congelar os dados dele faria o próximo `noDia` dar erro. Sem cópia e sem congelar, `noDia` mudaria uma reserva já entregue.

**Resposta:** **para separar a reserva entregue do montador**. Cada um segue a sua vida.

### 3. Dois parâmetros
**Enunciado.** Uma classe `Ponto` tem só dois parâmetros, os dois obrigatórios. Vale um construtor passo a passo?

**Resolução.** O padrão ajuda com muitas partes, ou com várias opcionais. Aqui são duas, e nenhuma é opcional.

**Resposta:** **não: `new Ponto(3, 4)` já é claro**. Padrão a mais também tem preço.

## Copiar

### 4. Congelado até onde?
**Enunciado.** A reserva pronta está congelada com `Object.freeze`. Uma lista guardada dentro dela também estaria?

**Resolução.** O `Object.freeze` protege os campos do objeto. A lista é outro objeto, e continua aceitando itens.

**Resposta:** **não: ele protege só o primeiro nível**. É o mesmo cuidado da cópia rasa.

### 5. Outro nome
**Enunciado.** Depois de `const b = a;`, com `a` sendo um objeto, `b` é uma cópia?

**Resolução.** O `b` passa a apontar para o mesmo objeto. Mudar um campo por `b` aparece em `a`.

**Resposta:** **não: são dois nomes para o mesmo objeto**. É menos ainda que a cópia rasa.

### 6. O nome da festa
**Enunciado.** Na cópia rasa do kit, trocar o nome para “festa da Bia” mudou o nome do exemplar?

**Resolução.** O nome é um texto, e a cópia ganhou um campo próprio. Só a lista de itens era a mesma nos dois.

**Resposta:** **não: só a lista estava dividida**. Texto e número não sofrem com a cópia rasa.

## O único

### 7. Sozinhos passam, juntos falham
**Enunciado.** Dois testes passam quando rodam sozinhos e falham quando rodam juntos. Os dois usam `LivroDeEmprestimos.pegar()`. O que houve?

**Resolução.** O livro é um só no programa. O que o primeiro teste escreveu continua lá quando o segundo começa.

**Resposta:** **o segundo achou as linhas do primeiro**. Faça o código receber o livro como parâmetro, em vez de chamar `pegar()`, e entregue um novo a cada teste.

### 8. A segunda sala
**Enunciado.** A Marta abriu uma segunda sala, com outro computador. O singleton garante que o urso não saia duas vezes?

**Resolução.** O único vale para um programa rodando. Dois computadores são dois programas, com dois livros.

**Resposta:** **não: cada computador tem o seu único**. A garantia vai para o banco: um empréstimo aberto por brinquedo.

### 9. O usuário atual
**Enunciado.** “Guarde o usuário atual num singleton”, sugeriram, num servidor que atende cem pessoas. O que pode acontecer?

**Resolução.** Haveria um campo só para as cem. O último a entrar troca o usuário de todos os outros.

**Resposta:** **uma pessoa pode ver os dados da outra**. O usuário atual é um por pedido, e não por programa.

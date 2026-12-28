# O cadastro inteiro: exercícios resolvidos

Três camadas: a tela mostra, as regras decidem, os dados gravam.

## O dia de hoje

### 1. O hoje de fora
**Enunciado.** Por que a função que calcula o atraso recebe `hoje` como parâmetro, em vez de chamar `date.today()` por dentro?

**Resolução.** Pense no teste de um livro atrasado. Com o relógio de verdade, seria preciso esperar.

**Resposta:** **para testar qualquer dia, sem esperar**. Quem sabe que dia é hoje é a tela.

### 2. A beirada
**Enunciado.** Um livro saiu em 01/05, com prazo de 14 dias. Há atraso em 15/05? E em 16/05?

**Resolução.** Vence em 15/05. O atraso começa no dia seguinte.

**Resposta:** **em 15/05, zero; em 16/05, um dia**. Teste sempre a beirada.

## A lista

### 3. Ninguém levou nada
**Enunciado.** A função `fora` entrega, com `yield`, os livros emprestados. Quando nenhum está fora, o que ela entrega, e o que a tela deve mostrar?

**Resolução.** Não entregar nada não é erro, mas um quadro em branco parece defeito. Como a função usa `yield`, junte tudo numa lista antes de conferir: `livros = list(caderno.fora(hoje))`.

**Resposta:** **não entrega nenhum item, e a tela escreve “nenhum livro fora”** se `livros` estiver vazio.

### 4. Iracema e iracema
**Enunciado.** “Iracema” e “iracema” passam como dois livros. Como consertar?

**Resolução.** Compare pela chave, sem acento e em minúsculas. Ou evite digitar: deixe escolher.

**Resposta:** **guarde a chave numa coluna e ponha nela o índice único, só entre os que não voltaram**, ou crie uma tabela de livros e deixe a pessoa escolher na lista.

## A história

### 5. O devolvido some?
**Enunciado.** O empréstimo que já foi devolvido some do banco?

**Resolução.** A linha ganha a data em `voltou`. Quem está fora é quem tem `voltou` vazio.

**Resposta:** **não some: a história fica guardada**.

### 6. Para sempre?
**Enunciado.** É preciso guardar para sempre quem leu cada livro?

**Resolução.** O que alguém leu é dado pessoal. Guarde só enquanto houver motivo.

**Resposta:** **não: combine um prazo**, por exemplo, um ano depois da devolução, e então troque o nome por “apagado”.

### 7. Emprestado sem querer
**Enunciado.** Um livro foi marcado como emprestado sem querer. Como desfazer?

**Resolução.** Devolver já resolve o balcão. Mas a história diria que alguém leu o livro.

**Resposta:** **crie `cancelar`**, que apaga aquela linha, com confirmação.

## Crescer e testar

### 8. A pasta da rede
**Enunciado.** Dois computadores usam o mesmo `caderno.db`, numa pasta da rede. Pode?

**Resolução.** O SQLite avisa que a trava de arquivos falha em muitas pastas de rede, e o banco pode se corromper.

**Resposta:** **evite: use um banco em servidor**. A tela e as regras continuam; na parte dos dados mudam a conexão, o sinal do valor e um ou outro comando.

### 9. O teste calado
**Enunciado.** O teste tenta emprestar um livro que já está fora e mostra o erro. Por que ele tem também a linha `print('passou, e não devia')`?

**Resolução.** Se a regra quebrar, nenhum erro aparece. Sem a linha, o teste não mostraria nada.

**Resposta:** **para o teste falar quando nada acontece**.

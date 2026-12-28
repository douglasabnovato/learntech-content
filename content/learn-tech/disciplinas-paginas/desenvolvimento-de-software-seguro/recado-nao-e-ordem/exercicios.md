# Recado não é ordem: exercícios resolvidos

Procure o lugar em que o texto de fora se junta a uma ordem sua. Teste só em sistemas seus.

## Quem lê o texto?

### 1. Três linguagens
**Enunciado.** Diga quem vai ler o texto colado: (a) `rm ${nome}`; (b) `WHERE id = ${id}`; (c) `<p>${recado}</p>`.

**Resolução.** Cada um é escrito numa linguagem: uma do sistema, uma do banco e uma da página.

**Resposta:** **(a) o interpretador de comandos; (b) o banco, como SQL; (c) o navegador, como HTML**.

### 2. A planilha
**Enunciado.** O recado `=1+1` vai para uma planilha que a Dalva abre. Isso é injeção?

**Resolução.** O programa de planilha lê o sinal de igual como fórmula, e muitas vezes também `+`, `-` e `@` no começo. O dado virou ordem.

**Resposta:** **é injeção**. Exporte a célula como texto, e avise quem abre.

### 3. O nosso próprio banco
**Enunciado.** O dado veio do nosso próprio banco. Posso colar na consulta?

**Resolução.** Um dia ele entrou no banco, vindo de alguém. O D'Ávila está guardado lá, com apóstrofo.

**Resposta:** **não pode colar**. Use o `?` do mesmo jeito.

## O banco

### 4. Trocar as aspas
**Enunciado.** Trocar cada `'` por `''` no texto resolve a injeção de SQL?

**Resolução.** Só ajuda dentro de aspas, e só se ninguém esquecer. Em `WHERE id = 2 OR 1=1` não há aspas nenhuma.

**Resposta:** **não resolve**. Mande o valor à parte, com `?`.

### 5. O texto no lugar do número
**Enunciado.** Com o `?`, o texto `2 OR 1=1` não apagou nada no SQLite. Dá para contar com isso em qualquer banco?

**Resolução.** Outros bancos reclamam do tipo. E há os que convertem o começo do texto, e apagariam o recado 2.

**Resposta:** **não dá para contar com isso**. Por isso a mesa confere antes se é um número.

### 6. Escolher a ordem
**Enunciado.** A coluna de ordenar vem do endereço: `?ordem=nome`. O `?` da consulta não serve para nome de coluna. Como fazer?

**Resolução.** O texto de fora não entra na consulta. Ele só escolhe numa lista sua: `const ORDENS = { nome: 'nome', dia: 'id' }`.

**Resposta:** **uma lista fixa, com um padrão**: `Object.hasOwn(ORDENS, ordem) ? ORDENS[ordem] : 'id'`.

### 7. Por que hasOwn?
**Enunciado.** Na lista de colunas, por que usar `Object.hasOwn`, e não só `ORDENS[ordem] ?? 'id'`?

**Resolução.** Todo objeto já nasce com alguns nomes, como `constructor`. Pedindo esse nome, viria uma função.

**Resposta:** **porque só valem os nomes que você pôs** na lista.

## Outras camadas

### 8. A pasta sem nome
**Enunciado.** Uma função junta o nome à pasta `/radio/publico` e devolve o caminho, ou `recusado` se ele cair fora de `/radio/publico/`. Ela recebe um nome vazio. O que ela devolve?

**Resolução.** O caminho resolvido é a própria pasta, `/radio/publico`, sem a barra no fim. A comparação exige a barra.

**Resposta:** **`recusado`**, porque não há arquivo nenhum depois da pasta.

### 9. A conta com menos poder
**Enunciado.** A conta do site no banco só pode ler e inserir. O que muda com o `DELETE` colado?

**Resolução.** O banco nega o apagar, tanto o torto como o honesto. O apagar legítimo passa para outra conta, usada só pelo painel.

**Resposta:** **o estrago fica menor, e o defeito continua lá**. É a segunda camada.

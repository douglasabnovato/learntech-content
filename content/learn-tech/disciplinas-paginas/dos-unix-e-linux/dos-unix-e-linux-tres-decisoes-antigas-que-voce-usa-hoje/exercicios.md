# DOS, UNIX e Linux: três decisões antigas que você usa hoje: exercícios resolvidos

Tente responder antes de abrir. Em quase todos, a pergunta é a mesma: que decisão antiga explica isto?

## As decisões e as suas marcas

### 1. O arquivo aux.js
**Enunciado.** Uma pessoa quer dar o nome `aux.js` ao arquivo de funções auxiliares do projeto. Por que é melhor não fazer isso?

**Resolução.** `AUX` é nome reservado no Windows, mesmo com extensão. Quem baixar o projeto lá terá problema.

**Resposta:** use outro nome, como `auxiliar.js`.

### 2. O DOS sem permissões
**Enunciado.** O DOS não separava usuários nem tinha permissões de arquivo. Foi um erro de quem o fez?

**Resolução.** Para uma pessoa e um disquete, não. O problema veio quando o uso mudou e a decisão ficou.

**Resposta:** não foi erro para a época. A resposta era boa para outra pergunta.

### 3. Reescrever o que já funcionava
**Enunciado.** O UNIX já funcionava quando o núcleo foi reescrito em C, em 1973. Para que serviu esse trabalho?

**Resolução.** O texto em C pode ser levado a outro processador. O da linguagem da máquina teria de ser refeito.

**Resposta:** para o sistema não morrer com a máquina.

### 4. Clone ou cópia?
**Enunciado.** O Linux é chamado de clone do UNIX. Isso quer dizer que ele é uma cópia do código?

**Resolução.** Do comportamento, em boa parte. Do código, não: ele foi escrito de novo.

**Resposta:** não. Ele se comporta de modo parecido, com outro código por dentro.

### 5. "Instalei o Linux 24.04"
**Enunciado.** Alguém conta: "Instalei o Linux 24.04". O que há de impreciso nessa frase?

**Resolução.** Esse é o número de uma distribuição, e não do núcleo.

**Resposta:** o número do núcleo é outro, e aparece com `uname -r`.

## No terminal e no servidor

### 6. Só os dois mais comuns
**Enunciado.** O comando do exemplo mostra todos os erros, do mais comum ao mais raro. O que acrescentar para mostrar só os dois primeiros?

**Resolução.** Mais uma peça no fim, que deixa passar só as duas primeiras linhas. Ninguém precisa mudar as outras.

**Resposta:** `| head -n 2`.

### 7. As imagens que somem
**Enunciado.** O site abre bem no seu Windows, e as imagens somem no servidor Linux. Por onde você começa a procurar?

**Resolução.** No servidor, `Logo.png` e `logo.png` são dois arquivos. No Windows, por padrão, são o mesmo.

**Resposta:** compare, letra por letra, o nome no código e o do arquivo. Maiúsculas são a primeira suspeita.

### 8. Quantas linhas têm ok?
**Enunciado.** No registro do exemplo, você quer saber quantas linhas têm a palavra `ok`. Que comando responde?

**Resolução.** Uma peça escolhe as linhas, e outra conta: `grep ok registro.txt | wc -l`. O `grep` também sabe contar sozinho: `grep -c ok registro.txt`.

**Resposta:** qualquer um dos dois. No exemplo, o resultado é **1**.

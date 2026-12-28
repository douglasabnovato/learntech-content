# O defeito que vira porta: exercícios resolvidos

Para cada caso, pergunte: quem ganha o quê com esse erro? Dois exemplos voltam aqui. No teste de conexão, o servidor devolve a palavra que recebeu, com o tamanho que a pessoa disse. Na conferência de permissão, a versão fechada nega a entrada quando o banco não responde.

## Separar

### 1. Só defeito ou vulnerabilidade?
**Enunciado.** Classifique: (a) um botão desalinhado; (b) a página de administração abre sem pedir senha; (c) a soma dos votos conta duas vezes quem aperta rápido.

**Resolução.** Em (a), ninguém ganha nada. Em (b), um estranho entra. Em (c), alguém muda o resultado da votação.

**Resposta:** **(a) só defeito; (b) e (c) vulnerabilidade**.

### 2. Quem errou?
**Enunciado.** No primeiro teste de conexão, alguém disse que a palavra tinha 47 letras, e ela tinha 2. Quem errou: quem pediu ou quem respondeu?

**Resolução.** Quem pede pode mentir. Quem decide se acredita é o programa.

**Resposta:** **quem respondeu**, porque acreditou no tamanho sem conferir.

### 3. Nunca caiu
**Enunciado.** “Nosso sistema nunca caiu, então é seguro.” O que há de errado na frase?

**Resolução.** Não cair é acertar com quem usa direito. Falta saber de quem tenta de propósito, e de quem já entrou sem fazer barulho.

**Resposta:** **isso mostra que é confiável, e não que é seguro**.

### 4. A função não usada
**Enunciado.** Um componente tem uma vulnerabilidade numa função que você não usa. É urgente?

**Resolução.** O perigo depende de alguém chegar até ela. Hoje talvez não chegue. Mas o uso muda, e a anotação se perde.

**Resposta:** **é menos urgente**. Confirme que ninguém chega a ela, anote e atualize assim que der.

## Decidir antes

### 5. O sim exato
**Enunciado.** A versão fechada só libera quando a resposta do banco é exatamente `true`. Por que não aceitar qualquer resposta que “pareça” sim?

**Resolução.** A consulta pode devolver um texto ou um objeto. Num `if`, quase todos valem como sim, até o texto `'negado'`.

**Resposta:** **porque quase tudo parece sim num `if`**. Só o `true` exato deve liberar.

### 6. A catraca sem energia
**Enunciado.** A catraca de um prédio fica sem energia. Ela deve falhar aberta ou fechada?

**Resolução.** Pense em cada sentido. Quem quer sair pode estar fugindo de um incêndio. Quem quer entrar pode esperar.

**Resposta:** **para sair, aberta; para entrar, fechada**. É a mesma catraca, com duas decisões.

### 7. O endereço escondido
**Enunciado.** “Ninguém vai achar esse endereço, ele não está em nenhum menu.” Isso protege a página?

**Resolução.** Endereço vaza em histórico, em registro e em mensagem encaminhada. A proteção não pode depender de ele ser segredo.

**Resposta:** **não protege**. Confira a permissão na própria página.

## Diminuir e testar

### 8. O que sai primeiro?
**Enunciado.** O site tem uma busca antiga, uma busca nova e uma tela de teste. O que você tira primeiro?

**Resolução.** Cada tela a mais é um lugar a mais para defender. A de teste não serve ao ouvinte e costuma ser a menos cuidada.

**Resposta:** **a tela de teste**. Depois, a busca antiga.

### 9. O teste que falta
**Enunciado.** O conserto do teste de conexão recusa o tamanho que não bate com a palavra. Ele só foi testado com o pedido honesto: palavra “oi”, tamanho 2. O que falta?

**Resolução.** O pedido honesto já passava antes do conserto. Ele não mostra se algo mudou.

**Resposta:** **os casos tortos**: tamanho maior, menor, negativo, com vírgula, e texto no lugar do número.

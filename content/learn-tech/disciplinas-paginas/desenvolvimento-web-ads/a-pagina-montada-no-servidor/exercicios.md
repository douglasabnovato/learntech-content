# A página montada no servidor: exercícios resolvidos

O servidor executa o PHP, e o navegador recebe só o resultado. O PHP desta página foi escrito para a versão 8.1 ou mais nova e não foi executado por nós.

## A linguagem

### 1. Aspas simples
**Enunciado.** No PHP, `$nome` vale “Ana”. O que mostra `echo 'Oi, $nome';`, com aspas simples?

**Resolução.** As aspas simples não trocam a variável pelo valor. As duplas trocam.

**Resposta:** **mostra `Oi, $nome`, assim mesmo**, com o nome da variável à vista.

### 2. Textos iguais?
**Enunciado.** No PHP, comparar os textos `'10' == '1e1'` dá verdadeiro. Por quê?

**Resolução.** Com dois sinais, textos que parecem número são comparados como número. E 1e1 é 1 vezes 10.

**Resposta:** **porque os dois valem dez como número**. Use `===`, que compara valor e tipo.

### 3. A função não enxerga
**Enunciado.** Uma função não encontra a variável `$avisos`, criada fora dela. É defeito do PHP?

**Resolução.** No PHP, a função só vê o que recebe ou cria.

**Resposta:** **não é defeito: passe `$avisos` como parâmetro**. O `global` funciona, mas esconde de onde vem o valor.

## Contar e trazer

### 4. Os devolvidos
**Enunciado.** Cada aviso tem um campo `devolvido`, que é verdadeiro ou falso. Conte os devolvidos com um laço.

**Resolução.** Comece do zero e some 1 quando o campo for verdadeiro.

**Resposta:** **`$total = 0; foreach ($avisos as $a) { if ($a['devolvido']) { $total++; } }`**

### 5. Sem laço
**Enunciado.** Conte os avisos com `devolvido` verdadeiro sem escrever um laço.

**Resolução.** Primeiro separe os que servem; depois conte.

**Resposta:** **use `array_filter` e depois `count`**: `count(array_filter($avisos, fn ($a) => $a['devolvido']))`

### 6. Trazer as funções
**Enunciado.** Para trazer o arquivo de funções, `include` ou `require`?

**Resolução.** Se o arquivo faltar, o `include` só avisa e continua, quebrado.

**Resposta:** **`require`: sem o arquivo, o programa para**.

## Mostrar

### 7. O código na tela
**Enunciado.** Você abriu o arquivo `.php` com dois cliques, e o código apareceu na tela. O que houve?

**Resolução.** O navegador não entende PHP. Quem executa é o servidor, e ele não participou.

**Resposta:** **ninguém executou**. Abra pelo endereço do servidor, como `http://localhost:8000`.

### 8. A cor que falta
**Enunciado.** O aviso não tem o campo `cor`, e a página usa `$aviso['cor']`. Como evitar o aviso de erro?

**Resolução.** O sinal `??` dá um valor para quando falta.

**Resposta:** **escreva `$aviso['cor'] ?? 'sem cor'`**, que mostra “sem cor” quando o campo falta.

### 9. Tratar antes de guardar?
**Enunciado.** O `htmlspecialchars` troca `<` por `&lt;`. Por que não tratar o texto antes de guardar no banco?

**Resolução.** O mesmo texto vai também para o e-mail, o relatório e a busca.

**Resposta:** **porque o `&lt;` apareceria nesses lugares**. Guarde como veio e trate em cada saída.

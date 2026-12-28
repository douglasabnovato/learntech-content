# Um site inteiro: exercícios resolvidos

Os números são do site de 4 perguntas do capítulo, com 4 opções em cada uma.

## Contar o site

### 1. Quantas páginas?
**Enunciado.** Um site tem 12 perguntas com 5 opções cada, início e fim.

**Resolução.** Cada pergunta: 1 + 4 erros = 5. São 12 × 5 + 2 = **62**.

### 2. Quantos links?
**Enunciado.** No nosso site de 4 perguntas, quantos links há ao todo?

**Resolução.** Cada pergunta tem 4 opções, e cada erro, 1 volta: 7. São 4 × 7 = 28, mais o "começar" e o "começar de novo": **30**.

### 3. O menor caminho
**Enunciado.** Quem acerta tudo visita quantas páginas? E quem erra todas as opções antes de acertar?

**Resolução.** Acertando: início, 4 perguntas e fim, **6**. Errando 3 vezes em cada: cada erro soma a página do erro e a volta à pergunta, 2. São 6 + 4 × 3 × 2 = **30**.

## O texto e o código

### 4. A opção vem primeiro
**Enunciado.** Você copiou a pergunta 2 para fazer a 3, e a resposta certa continuou levando a `pergunta-3.html`. O que acontece?

**Resolução.** A pergunta 3 leva a si mesma, e ninguém passa dela. O teste acusa: a 4 e o fim ficam **soltos**.

### 5. O sinal de menor
**Enunciado.** Uma opção é `<h1>`. Sem a limpeza, o que a pessoa vê?

**Resolução.** Um link vazio: o navegador abre um título e não mostra o texto. Com `seguro`, sai `&lt;h1&gt;`, e na tela aparece `<h1>`.

### 6. A ordem das trocas
**Enunciado.** E se a troca fosse feita em etapas, com `<` primeiro e `&` por último?

**Resolução.** `<` vira `&lt;`, e depois o `&` vira `&amp;`: sai `&amp;lt;`, e na tela aparece `&lt;`. Troque tudo de uma vez, como aqui, ou o `&` **primeiro**.

## Caminhos e nomes

### 7. Qual caminho?
**Enunciado.** A página está em `/perguntas/fase2/p1.html`, e o estilo, em `/perguntas/estilo.css`. Escreva o caminho relativo.

**Resolução.** `../estilo.css`: sobe de `fase2` para `perguntas`.

### 8. Funciona aqui, não funciona lá
**Enunciado.** O arquivo é `Logo.PNG`, e a página pede `logo.png`. Por que no Windows aparece?

**Resolução.** O Windows trata maiúsculas e minúsculas como iguais nos nomes de arquivo. A maioria dos servidores usa Linux, que não trata. Renomeie o arquivo e confira a pasta toda.

## Mudar o conteúdo

### 9. A pergunta com duas certas
**Enunciado.** O arquivo marca duas opções com `"certa": true`. O que o programa faz?

**Resolução.** Para e avisa: "Pergunta 1: 2 respostas certas, e precisa de 1." Nenhuma página é escrita. É melhor não gerar do que gerar errado.

### 10. Acrescente uma pergunta
**Enunciado.** Inclua a quinta pergunta. Quantas páginas novas, e o que mais muda?

**Resolução.** **4** páginas novas: 5 × 4 + 2 = 22. A certa da pergunta 4 deixa de levar ao fim e passa a levar à 5, e os textos "de 4" viram "de 5". No arquivo, você só escreveu a pergunta: o resto o programa refez.

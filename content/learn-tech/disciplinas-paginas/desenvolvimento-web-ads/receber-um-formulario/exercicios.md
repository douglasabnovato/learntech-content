# Receber um formulário: exercícios resolvidos

No navegador, a pessoa manda. No servidor, manda você: confira de novo. O PHP desta página não foi executado por nós.

## Pedir e mudar

### 1. GET ou POST?
**Enunciado.** Escolha entre GET e POST: (a) fazer uma busca; (b) entrar com senha; (c) apagar um aviso; (d) ir à próxima página.

**Resolução.** GET pergunta, e POST muda ou manda algo reservado.

**Resposta:** **(a) GET; (b) POST; (c) POST; (d) GET**. Apagar por link é perigoso: um robô que segue links apagaria tudo.

### 2. O campo que não chega
**Enunciado.** O campo tem `id="email"`, e o servidor não recebe o valor. O que falta?

**Resolução.** O `id` serve à página: rótulo, CSS e JavaScript.

**Resposta:** **falta o `name`**: é ele que vai no envio.

### 3. A caixa vazia
**Enunciado.** A caixa “aceito” não foi marcada. O que chega em `$_POST['aceito']`?

**Resolução.** O navegador não envia caixa desmarcada.

**Resposta:** **nada: a chave nem existe**. Teste com `isset($_POST['aceito'])`.

## Conferir

### 4. De um a dez
**Enunciado.** A quantidade precisa ser de 1 a 10. O `filter_var` com `FILTER_VALIDATE_INT` devolve o número ou `false`. Por que comparar com `=== false`?

**Resolução.** Numa faixa que aceite o 0, ele também parece falso no `if`.

**Resposta:** **para não confundir o número 0 com erro**.

### 5. O bairro da lista
**Enunciado.** O bairro vem de um `<select>`, com opções prontas. Precisa conferir no servidor?

**Resolução.** O pedido pode ser montado sem o formulário, com um bairro que não está na lista.

**Resposta:** **precisa**: veja se ele está na sua lista, com `in_array($bairro, $bairros, true)`.

### 6. A mensagem boa
**Enunciado.** O formulário de achados pede o dia, e a pessoa deixou em branco. Escreva a mensagem.

**Resolução.** “Campo obrigatório” não diz qual nem como resolver.

**Resposta:** **por exemplo: “Escolha o dia em que você achou.”**

## O que pode dar errado

### 7. Já foi enviado
**Enunciado.** O PHP reclama: “headers already sent”. O que aconteceu?

**Resolução.** O número da resposta e o `Location` vão antes do conteúdo. Algo saiu antes deles, às vezes uma linha em branco.

**Resposta:** **a página já tinha começado a sair**. Decida tudo no alto do arquivo e só depois mostre.

### 8. O formulário do vizinho
**Enunciado.** A pessoa entrou no seu site. Outro site pode mandar um formulário para o seu, em nome dela?

**Resolução.** O navegador dela pode levar o crachá junto. O ataque se chama CSRF.

**Resposta:** **pode tentar**. A defesa é um código secreto, sorteado por sessão, num campo escondido, e conferido no servidor.

### 9. Pedir o endereço?
**Enunciado.** O mural deve pedir o endereço da casa de quem achou o objeto?

**Resolução.** Para devolver, basta combinar a retirada, num lugar público.

**Resposta:** **não deve**. Dado que não se pede não vaza.

# Buscar sem recarregar: exercícios resolvidos

A página pede só os dados e redesenha só a lista. A rede pode demorar, voltar vazia ou falhar.

## Os dados que viajam

### 1. O que some no JSON?
**Enunciado.** Um objeto tem uma data, um campo `undefined` e uma função. O que sobra depois do `JSON.stringify`?

**Resolução.** O JSON só conhece texto, número, verdadeiro, falso, nulo, lista e objeto.

**Resposta:** **só a data, e como texto**. O campo `undefined` e a função somem.

### 2. Veio HTML
**Enunciado.** O programa esperava JSON, e o servidor mandou uma página de erro em HTML. O que acontece no `JSON.parse`?

**Resolução.** O primeiro sinal é `<`, que não começa nenhum JSON.

**Resposta:** **dá `SyntaxError`**. Confira o `ok` antes de ler e trate também esse erro.

### 3. A chave por uma semana
**Enunciado.** Uma chave de serviço ficou uma semana na página. Você a tirou do arquivo. Resolveu?

**Resolução.** Quem copiou ainda a tem, e ela ainda vale.

**Resposta:** **não resolveu**. Cancele a chave no serviço, crie outra e veja se houve uso que não é seu.

## O tempo

### 4. Uma letra, um pedido?
**Enunciado.** É bom mandar um pedido a cada letra que a pessoa digita?

**Resolução.** “guarda” são seis letras: seis pedidos, e só o último interessa.

**Resposta:** **melhor esperar ela parar, por uns 300 milésimos de segundo**: seis pedidos viram um.

### 5. O relógio
**Enunciado.** Para esperar a pessoa parar de digitar, o que o programa faz a cada letra?

**Resolução.** Se o relógio não for zerado, cada letra gera o seu pedido, só que atrasado.

**Resposta:** **cancela o relógio anterior e começa outro**, com `clearTimeout` e `setTimeout`.

### 6. A lista de antes
**Enunciado.** A rede caiu, e a lista da busca anterior continua na tela. O que dizer?

**Resolução.** Apagar tiraria da pessoa o que ela lia. Calar faria parecer que a lista é da busca nova.

**Resposta:** **por exemplo: “Não consegui procurar. A lista abaixo é da busca anterior.”**

## Para todo mundo

### 7. O link do resultado
**Enunciado.** A busca sem recarregar funciona, mas não dá para mandar o link do resultado. Como consertar?

**Resolução.** O endereço não mudou, e por isso o link abre a página sem a busca.

**Resposta:** **escreva a busca no endereço, com `history.replaceState`, e leia o endereço ao abrir**.

### 8. O pedido bloqueado
**Enunciado.** O navegador diz que o pedido a outro site foi bloqueado por “CORS”. É defeito do seu código?

**Resolução.** O outro site não autorizou páginas de fora a lerem a resposta.

**Resposta:** **quase sempre, não**. Peça a autorização a ele, ou faça o pedido pelo seu servidor.

### 9. Quem ouve a página
**Enunciado.** A lista mudou, e o leitor de tela não disse nada. O que falta?

**Resolução.** Ele só anuncia sozinho as áreas marcadas para isso.

**Resposta:** **um texto com `role="status"`, como “2 avisos com ‘praça’”**. Mude só esse texto, sem levar o foco embora.

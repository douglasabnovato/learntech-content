# Do clique à resposta: exercícios resolvidos

O navegador pede, e o servidor responde. O mural de achados e perdidos do bairro serve de exemplo.

## Quem manda em quê

### 1. O preço escondido
**Enunciado.** Numa loja, o preço do produto vem num campo escondido do formulário. Qual é o perigo?

**Resolução.** Escondido não é trancado: a pessoa pode mudar o valor antes de enviar.

**Resposta:** **ela escolhe quanto paga**. O servidor deve receber só o código do produto e buscar o preço no banco.

### 2. Onde cada um roda
**Enunciado.** Diga se roda no cliente ou no servidor: (a) o CSS; (b) a consulta ao banco; (c) o menu que abre ao toque.

**Resolução.** Pergunte quem faz: o aparelho da pessoa ou o computador que responde?

**Resposta:** **(a) cliente; (b) servidor; (c) cliente**.

### 3. A senha no JavaScript
**Enunciado.** A senha do banco pode ficar no JavaScript da página, num lugar bem escondido?

**Resolução.** Tudo o que vai ao cliente pode ser lido, inclusive o que não aparece na tela.

**Resposta:** **não pode**. Ela fica no servidor, que é quem fala com o banco.

## A conversa

### 4. Pão & leite
**Enunciado.** A busca é “pão & leite”. Se ela for escrita no endereço sem tratamento, o que o servidor recebe?

**Resolução.** No endereço, o `&` separa um campo do outro. O `URLSearchParams` troca o sinal por `%26`.

**Resposta:** **só “pão ”: o “ leite” viraria outro campo**. Tratada, a busca vai como `q=p%C3%A3o+%26+leite`.

### 5. 404 ou 500?
**Enunciado.** O endereço está certo, mas o banco caiu. O servidor deve responder 404 ou 500?

**Resolução.** O 404 diz que o endereço não existe. Aqui, o pedido era bom.

**Resposta:** **500: quem falhou foi o servidor**.

### 6. Sem memória
**Enunciado.** Por que se diz que o HTTP não tem memória? Como o site reconhece quem já entrou?

**Resolução.** Cada pedido chega sozinho, sem lembrar do anterior. O servidor precisa de um sinal que volte em todos.

**Resposta:** **cada pedido é novo**. O servidor entrega um *cookie*, e o navegador o devolve a cada pedido.

## Contar e confiar

### 7. Quantos pedidos?
**Enunciado.** Uma página tem 1 HTML, 2 arquivos de CSS, 1 de JavaScript e 6 fotos. Quantos pedidos ela faz na primeira visita?

**Resolução.** É um pedido por arquivo: 1 + 2 + 1 + 6.

**Resposta:** **dez pedidos**. Na segunda visita, o navegador pode ter guardado parte.

### 8. O cadeado
**Enunciado.** O cadeado do navegador garante que o site é honesto?

**Resolução.** Ele diz que a conversa vai cifrada até aquele endereço. Não diz quem é o dono dele.

**Resposta:** **não garante**. Um site falso também pode ter cadeado.

### 9. Noventa dias
**Enunciado.** A regra “aviso vale 30 dias” vai mudar para 90. Num sistema de três camadas, com um servidor no meio, onde você mexe?

**Resolução.** A regra mora no servidor, e os programas de cada máquina só perguntam.

**Resposta:** **no servidor, num lugar só**. Ninguém precisa instalar nada.

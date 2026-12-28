# Servir uma página: exercícios resolvidos

Do endereço ao arquivo, com as permissões de todo o caminho. Os números de permissão são os do Linux.

## Achar o arquivo

### 1. Do pedido ao caminho
**Enunciado.** A pasta do site é `/srv/circo`. Chega um pedido de `circo.test/fotos/leao.jpg`. Que arquivo o servidor procura?

**Resolução.** Junte a pasta do site e o caminho do pedido, nessa ordem.

**Resposta:** **`/srv/circo/fotos/leao.jpg`**, com as mesmas maiúsculas e minúsculas.

### 2. Dois sites, um endereço
**Enunciado.** Dois sites moram na mesma máquina, com o mesmo endereço IP. Como o servidor sabe qual mostrar?

**Resolução.** O endereço é igual para os dois. O que muda é o nome que a pessoa digitou, e o navegador manda esse nome.

**Resposta:** **pelo nome que vem no pedido**. Sem nome conhecido, ele mostra o primeiro.

## Permissões

### 3. A pasta das fotos
**Enunciado.** A pasta das fotos está em 750, e o servidor não é dono nem do grupo. Que permissão deixa a foto sair, sem abrir demais?

**Resolução.** Para passar por uma pasta, o servidor precisa do “entrar”, que vale 1. Para mostrar a lista, precisaria também do “ler”, que vale 4.

**Resposta:** **751 basta para a foto sair**, se o arquivo puder ser lido. Com 755, as contas da máquina também veem a lista. No site, ela só aparece se o Apache deixar.

### 4. A página com 600
**Enunciado.** A página da escola tem permissão 600. Quem consegue ler, e o que o servidor responde?

**Resolução.** O 6 é do dono: ler e gravar. Os dois zeros são do grupo e dos demais. O servidor está entre os demais.

**Resposta:** **só o dono lê, e o servidor responde 403**.

### 5. Tudo certo e proibido
**Enunciado.** O navegador mostra `Forbidden`, com todas as pastas em 755 e o arquivo em 644. O que olhar?

**Resolução.** Se o endereço é o de uma pasta, veja se há `index.html` nela. Sem a página, e com a lista desligada, a resposta é 403.

**Resposta:** **a página da pasta, a regra `Require` e o registro de erros**. Em algumas distribuições, também o SELinux.

## Com segurança

### 6. Recarregar sem testar
**Enunciado.** Mudei a configuração do Apache e recarreguei sem testar. Qual é o risco?

**Resolução.** Um erro de digitação impede a configuração nova de entrar. Se a máquina reiniciar, o servidor pode nem subir.

**Resposta:** **um erro pode parar todos os sites**, e não só o que você mexeu.

### 7. O servidor sem poderes
**Enunciado.** Por que o servidor web não atende os pedidos com a conta do administrador?

**Resolução.** Se alguém tomar o servidor por uma falha, terá os poderes da conta que ele usa. O Apache começa como administrador e atende com outra.

**Resposta:** **para limitar o estrago de uma invasão**. O invasor fica com uma conta fraca.

### 8. A pasta dos envios
**Enunciado.** O site recebe fotos enviadas pelo público. Em que pasta o servidor pode gravar?

**Resolução.** Quem grava na pasta das páginas pode trocar as páginas. E um arquivo enviado pode ser um programa disfarçado.

**Resposta:** **só na dos envios, separada**. E nada ali deve ser executado.

### 9. De fora não abre
**Enunciado.** A página funciona com `curl` dentro da máquina e não abre no celular. Onde está o problema?

**Resolução.** O servidor respondeu, então a página e as permissões estão boas. Falta o que há entre o celular e a máquina.

**Resposta:** **no caminho até ela**: a barreira de rede do fornecedor, a da máquina ou o nome do site.

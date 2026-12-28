# Ler documentação em inglês: exercícios resolvidos

Achar a parte certa, ler o exemplo e entender o erro.

## Achar a parte certa

### 1. Onde eu clico?
**Enunciado.** Você já usa a função `sendEmail`, mas esqueceu a ordem dos valores. O menu tem [*Getting started*]{en}, [*Guide*]{en}, [*Reference*]{en} e [*Changelog*]{en}. Onde clicar?

**Resolução.** Você sabe o nome e quer um detalhe. [*Getting started*]{en} é para quem nunca usou, e [*Changelog*]{en} conta o que mudou.

**Resposta:** **em [*Reference*]{en}**. É ali que cada função aparece com os valores que recebe.

### 2. Funcionava ontem
**Enunciado.** Você atualizou uma biblioteca, e o programa parou. Que parte da documentação abrir primeiro?

**Resolução.** O código é o mesmo. O que mudou foi a versão.

**Resposta:** **as notas da versão, [*Release notes*]{en} ou [*Changelog*]{en}**. Procure por [*breaking changes*]{en}, as mudanças que quebram o que funcionava.

### 3. Novidade demais
**Enunciado.** Ao lado de uma função, a página diz [*New in version 5.2*]{en}. O seu projeto usa a 4.8. O que concluir?

**Resolução.** A função chegou na 5.2, e 4.8 vem antes.

**Resposta:** **pela página, ela não existe na sua versão**. Abra a documentação da 4.8 e procure outro caminho, ou planeje a atualização.

## As palavras que mandam

### 4. Quantos por página?
**Enunciado.** A página diz: [*`pageSize`: Optional. Defaults to 25. Must not exceed 200.*]{en} Quantos itens vêm, se você não disser nada? E pode pedir 300?

**Resolução.** [*Defaults to*]{en} é o valor usado quando você não escolhe. [*Must not exceed*]{en} é “não pode passar de”.

**Resposta:** **vêm até 25, e 300 não pode**. O máximo é 200.

### 5. Tenho de fechar?
**Enunciado.** A página diz: [*You should close the connection when you are done.*]{en} É obrigatório?

**Resolução.** [*Should*]{en} recomenda. [*Must*]{en} é que obriga.

**Resposta:** **não é obrigatório, é recomendado**. Só deixe de fazer sabendo o que acontece: cada conexão aberta gasta memória, e o servidor costuma ter um limite delas.

### 6. Arquivos antigos
**Enunciado.** A página diz: [*Old files are deleted unless you set `keep` to true.*]{en} O que acontece com os arquivos antigos, se você não fizer nada?

**Resolução.** [*Unless*]{en} quer dizer “a não ser que”. Sem o `keep`, vale a primeira parte da frase.

**Resposta:** **eles são apagados**. Para guardar, ponha `keep` como verdadeiro antes de rodar.

## O erro e a pergunta

### 7. Chegou outra coisa
**Enunciado.** Apareceu a mensagem [*TypeError: expected an array, but received undefined.*]{en} O que procurar no seu código?

**Resolução.** [*Expected*]{en} é o que ele queria: uma lista. [*Received*]{en} é o que chegou: nada.

**Resposta:** **de onde essa lista deveria ter vindo**. Costuma ser um nome escrito errado, ou um valor que ninguém preencheu.

### 8. É uma licença?
**Enunciado.** A página diz: [*The first request may take up to a minute.*]{en} Alguém deu permissão para demorar?

**Resolução.** [*May*]{en} tem dois usos: “pode, se quiser” e “pode acontecer”. Um pedido não escolhe demorar.

**Resposta:** **não: é um aviso**. O primeiro pedido pode levar até um minuto, então não desista em dez segundos.

### 9. Ajude quem vai ajudar
**Enunciado.** Um colega escreveu num fórum: [*“My program is broken. Please help!!!”*]{en} Que quatro dados faltam?

**Resolução.** Quem lê não sabe o que ele usa, nem o que aconteceu.

**Resposta:** **o que usa, com a versão; o que esperava; o que veio; e o menor código que mostra o problema**. Antes de colar, tire senhas, chaves e nomes de pessoas.

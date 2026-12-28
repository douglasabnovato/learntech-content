# Entrar e sair: exercícios resolvidos

A senha vai uma vez; depois, o navegador mostra um crachá a cada pedido. O PHP desta página não foi executado por nós.

## A senha guardada

### 1. A mesma senha
**Enunciado.** Duas pessoas escolheram a mesma senha. Os resumos guardados são iguais?

**Resolução.** Cada `password_hash` sorteia um sal, que entra na conta e fica guardado junto.

**Resposta:** **são diferentes**. Por isso se confere com `password_verify`, e não com `==`.

### 2. Quarenta letras
**Enunciado.** A coluna do resumo foi criada com 40 letras. O resumo comum de hoje tem 60. O que acontece num banco que corta o que passa?

**Resolução.** O resumo guardado fica pela metade, e a conferência nunca dá certo.

**Resposta:** **ninguém mais entra**. O manual do PHP sugere 255, porque o tamanho pode crescer.

### 3. O padrão mudou
**Enunciado.** O algoritmo padrão de resumo mudou. É preciso pedir senha nova a todo mundo?

**Resolução.** Na hora em que a pessoa entra, você tem a senha certa em mãos, por um instante.

**Resposta:** **não: refaça o resumo na próxima entrada**, se `password_needs_rehash` disser que precisa.

## O que a tela conta

### 4. Este e-mail não existe
**Enunciado.** “Este e-mail não existe” é uma mensagem mais clara. Por que não usar na entrada?

**Resolução.** Um estranho pode testar e-mails e descobrir quem tem conta.

**Resposta:** **porque ela conta quem tem conta**. Diga “E-mail ou senha não conferem”, e deixe perto o “Esqueci a senha”.

### 5. O resumo de ninguém
**Enunciado.** Por que gerar um resumo de senha mesmo quando a conta não existe?

**Resolução.** O resumo é lento de propósito. Sem ele, a recusa voltaria muito mais depressa.

**Resposta:** **para o relógio não contar o que a mensagem escondeu**.

### 6. Ana duas vezes
**Enunciado.** `Ana@example.com` e `ana@example.com` viram duas contas? A coluna é `UNIQUE COLLATE NOCASE`.

**Resolução.** O `NOCASE` trata maiúsculas e minúsculas de A a Z como iguais.

**Resposta:** **não viram: o banco recusa a segunda**.

## O crachá

### 7. Sair é um link
**Enunciado.** O botão “sair” é um link comum. Qual é o problema?

**Resolução.** Um programa que abre links antes do clique, ou uma imagem com esse endereço, também “clica”.

**Resposta:** **a pessoa sai sem querer**. Sair muda algo: use POST, com o código secreto.

### 8. Entrou, e agora?
**Enunciado.** A pessoa entrou no mural. Ela já pode marcar qualquer aviso como devolvido?

**Resolução.** Entrar responde quem é. Falta responder o que ela pode.

**Resposta:** **ainda não: confira a permissão no servidor, em cada ação**. Esconder o botão não basta.

### 9. Esqueci a senha
**Enunciado.** A pessoa esqueceu a senha e pede ajuda ao site. O que ele deve mandar?

**Resolução.** Se o site consegue mandar a senha antiga, é porque a guardou, e isso já é o erro.

**Resposta:** **mande um link com um código sorteado, que vale uma vez e por pouco tempo**. Guarde só o resumo do código.

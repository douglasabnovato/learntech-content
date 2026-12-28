# O segredo não mora no aplicativo: exercícios resolvidos

O app está na mão de qualquer um: o que vai dentro dele é público.

## A chave

### 1. Embaralhada
**Enunciado.** “A chave está embaralhada no app, então ninguém acha.” O que você responde?

**Resolução.** Para usar a chave, o app precisa desembaralhá-la.

**Resposta:** **quem tem o app pode fazer o mesmo**, ou olhar a conversa que ele envia. Embaralhar só atrasa.

### 2. Já apaguei
**Enunciado.** A chave vazou ontem e já foi apagada do código. O problema acabou?

**Resolução.** Quem copiou ainda tem a chave, e as versões antigas do app também.

**Resposta:** **não acabou: troque a chave** e veja se alguém a usou.

### 3. O que a busca não vê
**Enunciado.** Uma busca procura textos com a palavra “chave”, “token” ou “senha”. Que segredo ela deixa passar?

**Resolução.** Ela depende da palavra, e não do segredo.

**Resposta:** **um código solto, sem a palavra por perto**. Ferramentas próprias procuram também textos que parecem sorteados.

## Guardar e conversar

### 4. Do AsyncStorage ao cofre
**Enunciado.** O código de sessão sai do `AsyncStorage` e vai para o cofre do sistema. O que melhora? E o que não melhora?

**Resolução.** O `AsyncStorage` não é cifrado. O cofre guarda com uma chave protegida pelo sistema.

**Resposta:** **melhora contra quem copia os arquivos; não protege um celular desbloqueado** na mão de outra pessoa.

### 5. Entrar mais rápido
**Enunciado.** O app guarda a senha da pessoa “para ela entrar mais rápido”. Dê uma alternativa.

**Resolução.** O que ela quer é não digitar de novo. Para isso, a senha não precisa ficar.

**Resposta:** **guarde o código de sessão no cofre e peça a digital para usá-lo**. A senha é esquecida.

### 6. O teste em http
**Enunciado.** O teste não conecta em `http://`, e o colega libera a conversa sem proteção no app inteiro. Qual é a troca segura?

**Resolução.** A proteção do sistema está certa. O que falta é o endereço de teste.

**Resposta:** **exceção só para o endereço de teste, e só na versão de teste**. Melhor ainda é usar HTTPS também no teste.

## Quem decide

### 7. O botão escondido
**Enunciado.** O app esconde o botão “apagar” de quem não pode apagar. Isso protege a anotação?

**Resolução.** O pedido pode ser feito sem o app. O botão só ajuda quem usa a tela.

**Resposta:** **não protege**. Serve à pessoa; a defesa é o servidor conferir a cada pedido.

### 8. Por que 404?
**Enunciado.** A Bete tenta apagar a anotação da Iara. Por que o servidor responde “não encontrei”, e não “é da Iara”?

**Resolução.** A segunda resposta conta duas coisas que a Bete não sabia.

**Resposta:** **para não contar que a anotação existe nem de quem é**.

### 9. Sou a dona
**Enunciado.** O pedido chega com o campo `souDona: true`. O servidor pode usar esse campo para decidir?

**Resolução.** Quem escreve o pedido escolhe o que vai nele.

**Resposta:** **não pode: a dona sai da sessão**, que o próprio servidor criou na entrada.

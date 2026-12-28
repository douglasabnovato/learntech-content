# O que sai também conta: exercícios resolvidos

Os cinco sinais: `&`, `<`, `>`, aspas e apóstrofo. O lugar decide a troca.

## Escapar

### 1. À mão
**Enunciado.** Escape à mão, para o HTML, o texto `a < b & c`.

**Resolução.** Dois dos cinco sinais aparecem: o menor e o “e” comercial. Troque cada um uma vez só.

**Resposta:** **`a &lt; b &amp; c`**, e o resto fica igual.

### 2. O e comercial
**Enunciado.** Por que trocar o `&`, se ele não abre marca nenhuma?

**Resolução.** Pense em quem escreve `&lt;` e quer ver essas quatro letras na tela.

**Resposta:** **porque, sem trocar, a tela mostraria `<`** no lugar do que a pessoa escreveu.

### 3. Guardar já escapado
**Enunciado.** Guardar o recado já escapado no banco poupa trabalho?

**Resolução.** Poupa até o dia do e-mail, da planilha e do aplicativo, que não leem HTML.

**Resposta:** **guarde o original** e escape em cada saída, do jeito daquele lugar.

### 4. Sem aspas em volta
**Enunciado.** A página traz `<input value=${escapar(nome)}>`, sem aspas em volta do valor. O texto está escapado. Ainda há perigo?

**Resolução.** Um espaço no nome termina o valor. O que vem depois é lido como outro atributo.

**Resposta:** **há perigo, sim**. As aspas em volta fazem parte da proteção.

## O que sai demais

### 5. Só o primeiro nome
**Enunciado.** A tela mostra só o primeiro nome, e a resposta do servidor traz o nome todo e o endereço. É vazamento?

**Resolução.** O que chega ao navegador já foi entregue. Qualquer pessoa abre as ferramentas dele e lê.

**Resposta:** **é vazamento**. Esconder na tela não desfaz.

### 6. O servidor de nome estranho
**Enunciado.** Reescreva a mensagem: “Usuário não encontrado no servidor LDAP-02, linha 88.”

**Resolução.** Ela conta que o usuário não existe e como é a rede por dentro. Separe os dois leitores.

**Resposta:** **“Não foi possível entrar. Confira os dados ou peça uma nova senha. Código: K7Q2.”** O resto vai para o registro.

### 7. Os asteriscos
**Enunciado.** O registro guarda `entrou: lia, senha: ****`, com o número certo de asteriscos. O que há de errado?

**Resolução.** Conte os asteriscos: eles dizem o tamanho da senha.

**Resposta:** **não registre nada da senha**, nem o tamanho.

## Outros lugares

### 8. O endereço sem começo
**Enunciado.** Uma função devolve o endereço, se ele é completo e começa com `https` ou `http`, ou `null`. Ela recebe `example.org`. O que ela devolve?

**Resolução.** Sem `https://` ou `http://` na frente, não é um endereço completo. Ela não adivinha.

**Resposta:** **`null`**. Avise a pessoa para escrever o endereço inteiro.

### 9. A ferramenta já escapa
**Enunciado.** A ferramenta de tela escapa os textos sozinha. O que ainda sobra para você?

**Resolução.** Ela cuida do texto dentro das marcas. Veja os outros lugares: o endereço, o registro, a planilha e a resposta.

**Resposta:** **os lugares que ela não cobre, e as portas de fuga dela**, como `innerHTML`.

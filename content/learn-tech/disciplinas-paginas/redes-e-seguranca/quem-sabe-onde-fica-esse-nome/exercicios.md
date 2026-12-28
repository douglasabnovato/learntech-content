# Quem sabe onde fica esse nome?: exercícios resolvidos

Pergunte sempre: quem guardou esta resposta, e até quando ela vale?

## A caminhada do nome

### 1. Quem responde?
**Enunciado.** Que servidor sabe o número de `www.example.com`, o site da padaria: a raiz, o do `.com` ou o da padaria?

**Resolução.** O da **padaria**. Os outros só indicam o próximo.

### 2. Conte
**Enunciado.** Cem pessoas do mesmo provedor pedem o mesmo nome dentro da mesma hora, com validade de 3.600. Quantas perguntas saem para o mundo?

**Resolução.** **Três**, na primeira vez. As outras 99 recebem o que está guardado.

## A validade

### 3. O pior caso
**Enunciado.** A validade é de 4 horas, e o número muda às 10h. Até que horas alguém pode ver o antigo?

**Resolução.** Até **14h**, se perguntou logo antes das 10h.

### 4. Tarde demais
**Enunciado.** A validade é de um dia. Você a baixa para 5 minutos e troca o número logo depois. Adiantou?

**Resolução.** Não. Quem já tinha guardado usa a validade **antiga**. Faltou esperar um dia.

## O correio

### 5. O correio
**Enunciado.** O domínio tem três registros MX: `20 reserva`, `10 principal`, `30 emergencia`. Em que ordem se tenta?

**Resolução.** Do menor número para o maior: principal, reserva, emergencia.

### 6. A caixa cheia
**Enunciado.** O provedor avisa que a caixa de e-mail da loja encheu. O computador usa IMAP. Apagar mensagens antigas nele libera espaço no provedor?

**Resolução.** **Sim**, depois de esvaziar a lixeira. Com IMAP, o computador mostra a caixa que está no servidor. Por isso elas somem do celular também: guarde antes uma cópia do que importa.

### 7. TCP ou UDP?
**Enunciado.** Uma pergunta ao DNS costuma ir por UDP. Por que não há problema em perder uma?

**Resolução.** Ela é curta, e basta perguntar de novo. Respostas grandes vão por TCP.

### 8. Só o e-mail
**Enunciado.** Depois da mudança, o site abre, mas ninguém recebe e-mail. Onde olhar primeiro?

**Resolução.** No registro **MX**. É ele que diz quem recebe o e-mail, e é comum esquecê-lo ao mudar o `A`.

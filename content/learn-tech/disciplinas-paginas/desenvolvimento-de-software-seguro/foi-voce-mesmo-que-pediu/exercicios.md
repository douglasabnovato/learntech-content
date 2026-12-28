# Foi você mesmo que pediu?: exercícios resolvidos

As três perguntas: quem pede, se saiu daqui e se o dado é dele.

## A sessão

### 1. O código com o nome
**Enunciado.** O código da sessão da Lia é `lia-2026-12-26`. O que há de errado?

**Resolução.** Troque o nome, e você tem o da Rosa. Quem apresenta o código é a pessoa, para o site.

**Resposta:** **dá para adivinhar**. Ele tem de ser sorteado por um gerador feito para segurança.

### 2. Trinta e dois bytes
**Enunciado.** O código da sessão tem 32 bytes sorteados. Quantos códigos diferentes existem?

**Resolução.** Cada byte tem 8 bits: 32 × 8 = 256. Cada bit dobra as possibilidades.

**Resposta:** **2²⁵⁶ códigos**. Na prática, ninguém acha um deles no chute.

### 3. Trocar ao entrar
**Enunciado.** Por que o código da sessão muda quando a pessoa entra com a senha?

**Resolução.** Alguém pode ter plantado um código conhecido no navegador dela, antes.

**Resposta:** **para o código de antes deixar de valer**. Senão, os dois entrariam.

### 4. O minuto 30
**Enunciado.** A sessão da Lia vence no minuto 30. O pedido feito no minuto 30 foi recusado. Por quê?

**Resolução.** A conta é “vence menor ou igual a agora”. No minuto 29, ainda valeria.

**Resposta:** **porque o minuto 30 já conta como vencido**.

## O pedido

### 5. O link que apaga
**Enunciado.** O endereço `GET /apagar?id=7` confere a sessão e o dono. Ainda há problema?

**Resolução.** Abrir um endereço é fácil de provocar: basta um link em outra página. O navegador da pessoa faz o resto.

**Resposta:** **há: abrir um endereço não deve mudar nada**. Use `POST` ou `DELETE`, com o código do formulário.

### 6. O botão escondido
**Enunciado.** “Escondemos o botão Apagar de quem não é o dono.” Isso protege o recado?

**Resolução.** O pedido pode ser feito sem o botão, por um programa ou pelas ferramentas do navegador.

**Resposta:** **não protege**. É bom para a tela, e o servidor confere o dono do mesmo jeito.

## O dono e a ação grave

### 7. O perfil no endereço
**Enunciado.** A rota `/perfil?pessoa=lia` mostra o telefone. Como consertar o desenho?

**Resolução.** Quem troca o nome no endereço vê o telefone do outro. A rota não precisa perguntar quem é: a sessão já sabe.

**Resposta:** **tire a pessoa do endereço**: a rota mostra o perfil de quem está na sessão.

### 8. A senha de novo
**Enunciado.** O painel pede a senha outra vez antes de apagar tudo. Para que, se a Dalva já entrou?

**Resolução.** Ela entrou de manhã. O computador pode estar aberto na mesa.

**Resposta:** **para ter uma prova recente** de que é ela, numa ação que não volta.

### 9. O suporte pede o código
**Enunciado.** O suporte pede ao ouvinte o código que está no *cookie*, “para ajudar”. O que responder?

**Resolução.** Quem tem aquele código é a pessoa, para o site. Mandar o código é entregar a conta aberta.

**Resposta:** **nunca mande**. O suporte precisa de uma ferramenta própria, com registro de quem usou.

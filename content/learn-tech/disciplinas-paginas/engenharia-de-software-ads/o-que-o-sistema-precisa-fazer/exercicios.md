# O que o sistema precisa fazer: exercícios resolvidos

Se não dá para conferir, ainda não é requisito. Os casos são da agenda de uma oficina de bicicletas.

## De que tipo é?

### 1. O banco escolhido
**Enunciado.** “A agenda deve usar o banco SQLite.” Isso diz o que o sistema faz, ou é um limite?

**Resolução.** A pessoa no balcão não percebe qual banco está por trás.

**Resposta:** **é uma restrição, do grupo dos não funcionais**. Ela limita o como, e não muda o que se faz.

### 2. Só quem coordena
**Enunciado.** “Só quem coordena apaga um conserto.” Isso já valia no caderno. Que tipo de requisito é?

**Resolução.** Se vale com ou sem computador, vem do trabalho, e não do programa.

**Resposta:** **regra do negócio**. Dela nasce um requisito funcional: recusar o pedido de quem não coordena.

## Tornar conferível

### 3. Deve ser seguro
**Enunciado.** Reescreva de um jeito que dê para conferir: “o sistema deve ser seguro”.

**Resolução.** Quebre em partes, e diga o que se vê em cada uma.

**Resposta:** **por exemplo: “sem entrar com senha, ninguém vê telefones”** e “depois de cinco senhas erradas, espera um minuto”.

### 4. O botão verde
**Enunciado.** Um cartão diz: “como usuário, quero um botão verde”. O que falta nele?

**Resolução.** Pergunte para que serve o verde. Pode ser para achar o botão debaixo do sol.

**Resposta:** **falta o para quê**. Com ele, a resposta talvez seja mais contraste, e não a cor verde.

### 5. A história de seis semanas
**Enunciado.** Uma história de usuário foi estimada em seis semanas de trabalho. Como dividir?

**Resolução.** Banco e tela separados não servem a ninguém. Um uso pequeno, de ponta a ponta, serve.

**Resposta:** **por uso: marcar, depois recusar o dia cheio, depois avisar**. Cada parte já dá para mostrar.

## Desacordo e mudança

### 6. Quatro ou sem limite
**Enunciado.** Seu Nilo quer no máximo quatro consertos por dia. O Caio quer sem limite. O que faz quem está programando?

**Resolução.** Escolher no código esconde a decisão. Traga um caso: “no sábado com seis, quantos ficaram prontos?”.

**Resposta:** **leva o caso a quem responde pela oficina**, e escreve a decisão. O código só cumpre o combinado.

### 7. Mudou no meio
**Enunciado.** O pedido mudou no meio do trabalho. Alguém errou?

**Resolução.** Ver a primeira versão funcionando ensina o que se quer. Também acontece de alguém ter entendido mal.

**Resposta:** **depende, e o caminho é o mesmo**: anote a mudança, veja o que ela afeta e troque por algo do mesmo tamanho.

### 8. O teste sem pedido
**Enunciado.** Um teste confere se o botão fica azul, e nenhum requisito fala disso. Apago o teste?

**Resolução.** Pode ser um pedido que ninguém escreveu, ou gosto de quem fez.

**Resposta:** **pergunte antes de apagar**. Se era pedido, ganha um código, como R5. Se era gosto, sai.

### 9. Quem confere o quê?
**Enunciado.** Quem diz que o requisito está certo: quem vai usar ou quem vai programar?

**Resolução.** Uma pessoa sabe do que precisa. A outra sabe se o texto está claro e se não briga com outro.

**Resposta:** **os dois, em conferências diferentes**: quem usa valida; quem faz verifica.

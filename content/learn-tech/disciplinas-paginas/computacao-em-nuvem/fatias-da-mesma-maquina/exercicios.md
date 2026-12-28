# Fatias da mesma máquina: exercícios resolvidos

Molde de um lado, cópias do outro, e nada importante dentro da cópia.

## Molde e cópia

### 1. Parado e funcionando
**Enunciado.** Explique a diferença entre imagem e instância para o palhaço Biribinha, que faz os próprios sapatos.

**Resolução.** O molde do sapato não anda. O que anda é cada sapato feito a partir dele.

**Resposta:** **a imagem é o molde parado, e a instância é uma cópia funcionando**.

### 2. Dez cópias, quantos moldes?
**Enunciado.** O site tem dez cópias ligadas, todas da mesma versão. Quantos moldes existem?

**Resolução.** A imagem é uma por versão. O número de cópias não muda isso.

**Resposta:** **um só molde**, e dele saem quantas cópias a hora pedir.

### 3. A última versão
**Enunciado.** A receita da imagem começa com `FROM node:latest`, ou seja, “a última versão”. Qual é o risco?

**Resolução.** A última de hoje não é a última de amanhã. A mesma receita pode gerar duas imagens diferentes.

**Resposta:** **a imagem muda sem você mudar nada**. Escreva o número da versão.

### 4. Cinquenta cópias com a mesma falha
**Enunciado.** Preciso corrigir uma falha do sistema em 50 cópias ligadas. Devo entrar em cada uma?

**Resolução.** O conserto feito na cópia some quando ela é trocada. Quem gera todas é a receita.

**Resposta:** **não: corrija a receita**, gere outra versão e troque as cópias aos poucos.

## O que não mora na cópia

### 5. As fotos no disco da cópia
**Enunciado.** O site guarda as fotos enviadas no disco da própria cópia. O que acontece quando há três cópias?

**Resolução.** Cada envio cai em uma cópia. As outras duas nunca viram aquela foto.

**Resposta:** **a foto aparece numa visita e some na outra**. O lugar dela é um armazenamento separado.

### 6. A senha dentro da imagem
**Enunciado.** Por que não pôr a senha do banco de dados dentro da imagem?

**Resolução.** Quem recebe a imagem recebe tudo o que há nela. E trocar a senha obrigaria a fazer outra imagem.

**Resposta:** **quem tem a imagem tem a senha**. Ela deve vir de fora, na hora de ligar.

### 7. O contêiner apagado
**Enunciado.** Um contêiner foi apagado, e o relatório estava só dentro dele. O contêiner já não vinha com cópia de segurança?

**Resolução.** O contêiner é uma cópia que nasce do molde. O que foi criado depois só existia ali.

**Resposta:** **não vinha, e o relatório se perdeu**. O que importa fica fora do contêiner.

## O lugar

### 8. Cabe mais um?
**Enunciado.** Uma máquina de 16 processadores e 64 GB já tem dois clientes de 4 processadores e 24 GB. Cabe mais um igual?

**Resolução.** Processadores: 16 − 8 = 8 livres. Memória: 64 − 48 = 16 GB livres. O pedido quer 4 processadores e 24 GB.

**Resposta:** **não cabe**. Sobram processadores, mas faltam 8 GB de memória.

### 9. Lento às três da tarde
**Enunciado.** Às 15h, uma das três cópias ficou lenta. As outras duas, com o mesmo programa, vão bem. Qual é a primeira suspeita?

**Resolução.** Se fosse o programa, em geral as três ficariam lentas. O que muda de uma para outra é o lugar onde ela roda.

**Resposta:** **um vizinho barulhento**, na mesma máquina física. Troque a cópia de lugar e compare.

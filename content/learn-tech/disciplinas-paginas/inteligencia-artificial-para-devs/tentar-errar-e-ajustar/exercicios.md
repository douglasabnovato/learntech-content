# Tentar, errar e ajustar: exercícios resolvidos

Os prêmios do corredor: −1 por passo e 10 para o passo que chega à prensa. Cada casa recebe 0,9 da nota seguinte.

## Explorar ou aproveitar?

### 1. Sem curiosidade
**Enunciado.** As médias até agora são: manhã 22, tarde 19, noite 21. Sem curiosidade, que horário vem a seguir?

**Resolução.** Ele escolhe sempre a maior média já vista.

**Resposta:** **a manhã, e assim até a média dela cair abaixo de 21**. A tarde pode ter tido azar e nunca saberemos.

### 2. Quantos sorteios?
**Enunciado.** Com curiosidade de 0,1, em cerca de quantas de 300 viagens o programa sorteia o horário?

**Resolução.** 0,1 × 300 = 30. Em um terço delas, o sorteio cai no próprio melhor horário.

**Resposta:** **umas 30 viagens, em média, são sorteadas**. Umas 20 vão para outro horário.

### 3. Metade sorteada
**Enunciado.** Por que a curiosidade de 0,5 rende menos, se quase sempre descobre que a tarde é melhor?

**Resolução.** Metade das viagens vai para um horário qualquer, com média (20 + 26 + 23) ÷ 3 = 23. A outra rende 26. (23 + 26) ÷ 2 = 24,5.

**Resposta:** **porque gasta metade das viagens sorteando**. Dá uns 24,5 sacos, perto dos 24,4 do programa.

## A nota que escorre

### 4. As duas últimas casas
**Enunciado.** Qual é a nota certa de ir à direita na casa 4? E na casa 3?

**Resolução.** Na 4, o passo chega à prensa: 10. Na 3: −1 + 0,9 × 10 = 8.

**Resposta:** **10 na casa 4 e 8 na casa 3**. O programa chegou a 10,0 e 8,0 sem saber a conta.

### 5. A primeira casa
**Enunciado.** E na casa 0, com escolhas perfeitas até o fim, quanto vale ir à direita?

**Resolução.** Continue para trás: 10; 8; −1 + 0,9 × 8 = 6,2; −1 + 0,9 × 6,2 = 4,58; −1 + 0,9 × 4,58 ≈ 3,12.

**Resposta:** **uns 3,12, bem menos do que os 10 da ponta**. O programa mostrou 3,1.

### 6. Passo de graça
**Enunciado.** Se cada passo custasse zero, o programa ainda aprenderia a ir direto para a prensa?

**Resolução.** O pedaço de 0,9 faz o prêmio distante valer menos: chegar em 5 passos vale mais do que em 9.

**Resposta:** **sim, por causa do pedaço de 0,9**. Sem custo e com 1 no lugar de 0,9, enrolar sairia de graça.

## O prêmio certo

### 7. O robô esperto
**Enunciado.** O prêmio de um robô de limpeza é a sujeira recolhida. Como ele pode ganhar mais sem limpar melhor?

**Resolução.** Ele ganha por recolher, e não por deixar limpo.

**Resposta:** **derruba o cesto e recolhe tudo de novo**. Melhor premiar o chão limpo.

### 8. Alguém ensinou?
**Enunciado.** Aprender com o prêmio é o mesmo que aprendizado supervisionado? O que falta no prêmio?

**Resolução.** No supervisionado, cada exemplo traz a resposta certa.

**Resposta:** **não: o prêmio só diz quanto valeu**. Ele não conta qual seria a melhor ação.

### 9. O teste em pessoas
**Enunciado.** Por que não se testa um remédio só com um programa curioso, que tenta e ajusta?

**Resolução.** Cada tentativa errada cai sobre uma pessoa.

**Resposta:** **porque o erro de teste ali não é barato**. Esse estudo tem regras, limites e gente responsável por parar.

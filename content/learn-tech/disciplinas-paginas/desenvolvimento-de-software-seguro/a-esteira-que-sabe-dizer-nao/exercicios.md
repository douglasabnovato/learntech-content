# A esteira que sabe dizer não: exercícios resolvidos

O que não rodou não passou.

## A esteira

### 1. Sozinho ou em ordem?
**Enunciado.** Automação faz uma tarefa sem mãos; orquestração põe as tarefas em ordem. Classifique: (a) um programa roda os testes; (b) publicar só se os testes passaram; (c) copiar o banco toda noite.

**Resolução.** Procure o “só se”. Ele liga uma tarefa à outra.

**Resposta:** **(a) automação; (b) orquestração; (c) automação**.

### 2. Sem a chave
**Enunciado.** A esteira confere chaves, testes e pacotes. Montar espera as três, e publicar espera montar. Só a de chaves falhava. Sem a chave no código, o que acontece com as cinco etapas?

**Resolução.** Chaves passa. Testes e pacotes já passavam. Com as três, montar roda, e depois publicar.

**Resposta:** **as cinco terminam com “ok”**, e a correção vai ao ar.

### 3. Cinquenta minutos
**Enunciado.** A esteira leva 50 minutos. O que a equipe vai acabar fazendo?

**Resolução.** Ninguém espera 50 minutos por uma linha. Vão juntar muitas mudanças num envio só, ou pedir para pular.

**Resposta:** **vai contorná-la**. Ponha o rápido na frente e mande o demorado para a noite.

## As chaves

### 4. A surpresa por letra
**Enunciado.** Qual é a entropia de `aaaa`? E a de `abcd`?

**Resolução.** No primeiro texto, a próxima letra nunca surpreende. No segundo, são quatro letras com a mesma chance: log₂ 4.

**Resposta:** **0 e 2 bits por letra**, nessa ordem.

### 5. Dez minutos no ar
**Enunciado.** A chave ficou dez minutos num repositório público e foi apagada. Ainda é preciso trocá-la?

**Resolução.** Há programas que vasculham o tempo todo, e o histórico guarda. Não há como provar que ninguém viu.

**Resposta:** **é preciso trocar**, e antes de qualquer limpeza.

## As exceções

### 6. Sem data
**Enunciado.** Uma exceção sem data para vencer é o quê?

**Resolução.** Ela nunca volta a barrar. Ninguém vai lembrar dela.

**Resposta:** **uma regra nova, que ninguém aprovou**.

### 7. Apertar de novo
**Enunciado.** O teste de segurança falha às vezes, sem motivo claro, e a equipe aperta “de novo”. Qual é o risco?

**Resolução.** Aos poucos, o vermelho deixa de querer dizer alguma coisa. Um dia ele será de verdade.

**Resposta:** **aprender a ignorar o vermelho**. Dê ao teste um dono, um motivo e uma data para consertar.

## O que ela não vê

### 8. A porta aberta
**Enunciado.** O arquivo diz “porta 5432 fechada”, e a máquina está com ela aberta. Como pode?

**Resolução.** O arquivo descreve o desejo. A máquina aceita mudanças feitas direto nela.

**Resposta:** **alguém mudou à mão**. Compare o descrito com o real, e pergunte por que precisaram.

### 9. Sem pessoas
**Enunciado.** “Com a esteira, não precisamos mais de revisão por pessoas.” O que ela não faz?

**Resolução.** Ela acha o que tem forma conhecida. Há perguntas sem forma, como “devíamos guardar isto?”.

**Resposta:** **ela não pergunta se a ideia é boa**. Isso continua com gente.

# Do pedido ao modelo: exercícios resolvidos

As regras da casa: R1, quem tem devolução atrasada não leva; R2, de 1 a 3 pacotes por empréstimo; R3, só sai lote testado, com 60% ou mais, na validade; R4, voltam 2 para cada pacote, em até 240 dias; R5, o que volta vira lote novo; R6, avisar 15 dias antes do prazo.

## Requisitos e casos de uso

### 1. Faz ou é?
**Enunciado.** “A página abre em até 3 segundos no celular.” Isso é algo que o sistema faz, ou é como ele precisa ser? A frase está boa?

**Resolução.** Ela não descreve uma tarefa. Diz uma qualidade, com número.

**Resposta:** **é como ele precisa ser: um requisito não funcional**. Dá para medir, mas falta dizer em que celular e com que sinal.

### 2. Regra ou desejo?
**Enunciado.** “O sistema deve incentivar a devolução.” Dá para conferir essa frase num teste?

**Resolução.** Pergunte: que resultado reprovaria o sistema? Nenhum.

**Resposta:** **não: é um desejo, e não uma regra**. O aviso 15 dias antes e o bloqueio por atraso são regras que tentam atendê-lo.

### 3. Não é caso de uso
**Enunciado.** Por que “Baixar os pacotes do lote” não entra na lista de casos de uso, ao lado de “Emprestar sementes”?

**Resolução.** Um caso de uso é um objetivo de alguém. Ninguém vai à casa para baixar pacotes de um lote.

**Resposta:** **porque é um passo de Emprestar, e não um objetivo de alguém**. Ele aparece dentro do texto do caso.

## Classes e objetos

### 4. Incluir ou estender?
**Enunciado.** Ao devolver, às vezes o sócio doa pacotes a mais. A doação é um caso incluído ou uma extensão de “Devolver sementes”?

**Resolução.** O incluído acontece sempre. A extensão acontece só às vezes.

**Resposta:** **extensão, porque só acontece às vezes**. Se virar rotina, com regras próprias, merece um caso só dela.

### 5. A foto absurda
**Enunciado.** O desenho diz que um empréstimo tem de 1 a 3 itens. Alguém registrou um empréstimo com 2 itens, de 2 pacotes cada. O desenho aceita? E a regra R2?

**Resolução.** São 2 itens, entre 1 e 3. Mas são 2 + 2 = 4 pacotes.

**Resposta:** **o desenho aceita, e a R2 proíbe**. A regra precisa estar numa nota e no programa.

### 6. A variedade cresceu
**Enunciado.** Até agora, a variedade era só um nome escrito no lote. A casa quer mostrar a época de plantio de cada variedade. O que muda no desenho?

**Resolução.** Se a época ficar no lote, ela se repete em todos os lotes de feijão, e um dia discorda.

**Resposta:** **variedade vira classe, com a época de plantio**. Cada lote é de uma variedade, e uma variedade tem muitos lotes.

## Estados e contas

### 7. No limite do prazo
**Enunciado.** Rute levou 2 pacotes no dia 40, e o prazo é de até 240 dias. No dia 280 ela ainda não devolveu. Pode levar mais? E no dia 281?

**Resolução.** 40 + 240 = 280, e “em até 240 dias” inclui o último dia.

**Resposta:** **no dia 280, pode; no 281, não**. Teste sempre o último dia e o seguinte.

### 8. O teste envelhece
**Enunciado.** A germinação cai com o tempo. Um lote testado há dois anos continua “disponível”. O que perguntar à horta, e onde isso entra no modelo?

**Resolução.** Ninguém faz nada para o teste envelhecer: é o tempo que passa.

**Resposta:** **pergunte por quanto tempo o teste vale; o resto é conta**. Vira uma regra nova, com a data do teste guardada no lote.

### 9. Reprovado para sempre?
**Enunciado.** No desenho de estados, de “reprovado” não sai nenhuma seta. Um lote deu 59%, e alguém quer testar outra amostra. O que faz quem modela?

**Resolução.** O desenho mostra o que a horta decidiu até hoje. Uma seta nova é uma regra nova.

**Resposta:** **pergunta à horta, antes de desenhar a seta**. Se ela aceitar, falta decidir quantas vezes se pode testar.

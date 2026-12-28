# A placa e o laço: exercícios resolvidos

Escolher a placa, tirar a espera e usar o cão de guarda. Faça as contas de corrente com calma: elas protegem o pino.

## Que placa?

### 1. Dez minutos de sono
**Enunciado.** É preciso medir a temperatura a cada dez minutos, num lugar sem tomada. Que tipo de placa usar?

**Resolução.** A placa trabalha alguns segundos e pode dormir o resto do tempo. Um computador pequeno gasta mais e quer tomada.

**Resposta:** **um microcontrolador**, que dorme entre uma medida e outra e vive de pilha.

### 2. Um ano de leituras
**Enunciado.** Agora o trabalho é guardar um ano de leituras e mostrar um painel. Que tipo de máquina usar?

**Resolução.** Isso pede banco de dados e vários programas ao mesmo tempo. O microcontrolador roda um programa só.

**Resposta:** **um computador pequeno na tomada**, ou um serviço na nuvem.

### 3. Por que a luzinha
**Enunciado.** Por que o primeiro programa de quase todo mundo é fazer uma luz piscar?

**Resolução.** Se a luz pisca, a placa liga, o cabo presta, o programa entrou e o fio está certo. São quatro testes num só.

**Resposta:** **porque testa tudo com o mínimo de peças**. Se der errado, há pouca coisa para olhar.

## O laço

### 4. Mil olhadas por segundo
**Enunciado.** No exemplo do capítulo, quantas vezes por segundo o programa sem espera olha a porta?

**Resolução.** Cada volta do laço dura um milissegundo na placa de mentira, e um segundo tem mil milissegundos.

**Resposta:** **mil vezes por segundo**. Numa placa de verdade, depende do que mais o laço faz.

### 5. O cão que late todo dia
**Enunciado.** O programa trava, e o cão de guarda reinicia a placa todo dia. O problema está resolvido?

**Resolução.** O cão mantém o sistema de pé. Ele não conserta a causa, e ninguém fica sabendo se ninguém contar.

**Resposta:** **não, o defeito continua lá**. Conte os reinícios e mande esse número com as leituras.

### 6. O aviso no lugar errado
**Enunciado.** O aviso de vida pode sair de uma função que roda sozinha, por tempo marcado, fora do laço principal?

**Resolução.** Imagine o laço travado. A função continua rodando e avisando, e o cão ouve que está tudo bem.

**Resposta:** **não deve sair dali**. O aviso tem de vir do laço que faz o trabalho, ou o cão nunca late.

## O pino e o fio

### 7. A conta do resistor
**Enunciado.** Uma luz com queda de 2 volts é ligada a um pino de 3,3 volts, com um resistor de 130 ohms. Que corrente passa?

**Resolução.** Sobram 3,3 − 2 = 1,3 volt para o resistor. Pela lei de Ohm, 1,3 ÷ 130 = 0,01 ampere.

**Resposta:** **10 miliamperes, ou 0,01 ampere**. Resistor maior deixa passar menos corrente.

### 8. A luz que não acende
**Enunciado.** O programa está certo, e a luz não acende. O que conferir primeiro, com o cabo desligado?

**Resolução.** A luz só funciona num sentido, e virá-la é o teste mais rápido. Depois vêm o número do pino e o fio.

**Resposta:** **o lado da luz, depois o pino e o fio**. Comece pelo que é mais fácil de errar.

### 9. O relé no reinício
**Enunciado.** O relé do ventilador liga quando o pino está baixo. O que pode acontecer quando a placa reinicia?

**Resolução.** Enquanto a placa liga, o pino passa um instante num estado que o seu programa ainda não escolheu. O relé obedece a esse estado.

**Resposta:** **o ventilador pode ligar ou desligar sozinho**. Teste o reinício com o motor desconectado e escolha o relé para que o repouso seja o estado seguro.

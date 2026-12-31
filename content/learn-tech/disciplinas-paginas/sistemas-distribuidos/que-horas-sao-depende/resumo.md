# Que horas são? Depende

O registro diz que a resposta chegou **antes** da pergunta. Ninguém adulterou nada: os dois computadores tinham relógios diferentes. Em sistemas distribuídos, "depois" não se decide olhando a hora.

**Antes de começar:** nada além de noções de rede.

## A ideia central: ordem não precisa de hora
Relógios de verdade atrasam, adiantam e são acertados. Mas uma coisa é certa: ninguém recebe uma carta antes de ela ser enviada. Leslie Lamport construiu a ordem [em cima disso](https://lamport.azurewebsites.net/pubs/time-clocks.pdf).

A regra do **relógio lógico**:

1. Cada um tem um número e soma 1 a cada acontecimento.
2. A mensagem leva o número de quem enviou.
3. Quem recebe fica com o **maior** dos dois e soma 1.

## Exemplo completo: Ana, Beto e Caio
Ana envia algo a Beto. Depois Beto envia a Caio.

| Acontecimento | O que é | Número | Vetor (Ana, Beto, Caio) |
|---|---|---|---|
| a1 | Ana trabalha | 1 | 1, 0, 0 |
| a2 | Ana envia a Beto | 2 | 2, 0, 0 |
| b1 | Beto trabalha | 1 | 0, 1, 0 |
| b2 | Beto recebe | 3 | 2, 2, 0 |
| b3 | Beto envia a Caio | 4 | 2, 3, 0 |
| c1 | Caio trabalha | 1 | 0, 0, 1 |
| c2 | Caio recebe | 5 | 2, 3, 2 |

O b2 recebeu 2 e tinha 1: o maior é 2, mais 1 dá **3**.

**O que o número garante:** se um causou o outro, o número dele é menor. a2 (2) antes de b2 (3).

**O que não garante:** o contrário. c1 tem 1, e a2 tem 2. Mas Caio não sabia de nada de Ana. Ninguém influenciou ninguém.

## O vetor responde o resto
No **vetor**, cada um guarda o que sabe de **todos**. Compare posição por posição:

- a1 `1, 0, 0` e c2 `2, 3, 2`: nenhum valor do primeiro é maior. a1 veio **antes**.
- c1 `0, 0, 1` e a2 `2, 0, 0`: um ganha numa posição, o outro, em outra. Aconteceram **ao mesmo tempo**: ninguém sabia do outro.

"Ao mesmo tempo" é a resposta importante. Se os dois mudaram o mesmo cadastro, há **conflito**, e alguém precisa decidir. A hora do relógio escolheria um calada, e a outra mudança sumiria.

A [demonstração](/laboratorio/que-horas-sao-depende) marca os números de Ana, Beto e Caio, compara os vetores e acerta três relógios.

## Acertar o relógio de verdade
Às vezes é preciso a hora mesmo. Pergunte a quem sabe, e desconte a viagem. Você perguntou, e a resposta levou 40 milésimos ao todo. Suponha metade para cada lado: a hora é a recebida **mais 20**, com erro de até **20**. O [NTP](https://www.rfc-editor.org/rfc/rfc5905.html) refina isso com várias perguntas.

Se ninguém sabe a hora certa, combine uma. No método de **Berkeley**, três relógios marcam 10h00, 10h12 e 9h54. A média é 10h02. Cada um recebe a sua correção: **+2**, **−10** e **+8**. Para atrasar, não se volta o relógio: ele anda mais devagar até acertar.

## Onde está cada um?
A viagem da mensagem também diz a **distância**. Saber a distância até um marco põe você num círculo em volta dele. Com dois marcos, sobram dois pontos. Com três que não estejam em linha, um só.

Os marcos ficam em (0, 0), (10, 0) e (0, 8), e as distâncias medidas são 5; 6,7082 e 6,4031. O nosso programa responde **(4, 3)**.

No espaço, três marcos deixariam dois pontos, e um deles nem fica na Terra. Mesmo assim o GPS precisa de um [quarto satélite](https://en.wikipedia.org/wiki/Global_Positioning_System). A distância sai do tempo, e o relógio do seu celular é ruim: um milionésimo de segundo errado são 300 metros. O quarto dá a conta que falta para acertar também o relógio.

A mesma ideia serve à rede. Meça a demora até alguns marcos conhecidos e dê a cada computador uma **posição**. Aí se estima a demora entre dois que nunca conversaram, e se escolhe a cópia mais próxima. É uma estimativa: a rede tem atalhos que o mapa não mostra.

## Passo a passo: ordem no seu sistema
1. A ordem importa? Entre quais acontecimentos?
2. Tudo passa por um banco? Use a numeração dele.
3. Vários lugares mudam o mesmo dado? Guarde a versão que cada um tinha visto.
4. Versões que não se conheciam: mostre o conflito ou junte com uma regra escrita.
5. Horas: guarde em UTC e sincronize as máquinas.
6. Para medir **duração**, use o relógio que só anda para a frente, e não a hora do dia.

## Para fazer hoje
Rode `git log --graph` num projeto com duas branches. Ache dois commits "ao mesmo tempo".

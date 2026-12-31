# Um botão só

O portão da garagem tem um botão. Um. Apertou, abre. Apertou de novo, no meio do caminho, volta. O mesmo botão faz coisas diferentes, e ninguém estranha. É que o portão sabe em que ponto da história está.

**Antes de começar:** o flip-flop, do [capítulo 5](/disciplinas/circuitos-digitais/na-hora-certa), e a tabela com grupos, do [capítulo 1](/disciplinas/circuitos-digitais/quando-o-desenho-engana).

## A ideia central: a resposta depende de onde se está
**Estado** é o resumo do passado que basta para decidir o futuro. O portão não precisa lembrar quantas vezes abriu. Precisa saber só se está fechado, abrindo, aberto ou fechando.

Uma **máquina de estados** são três coisas: os estados, o que faz passar de um a outro, e o que sai em cada um. Aqui, ela liga um motor.

## Exemplo completo: do portão às portas
Entradas: **B**, o botão foi apertado agora; **F**, chegou ao fim do caminho.

**1. A tabela, em palavras:**

| Estado | Nada | B | F |
|---|---|---|---|
| fechada | fechada | abrindo | fechada |
| abrindo | abrindo | fechando | aberta |
| aberta | aberta | fechando | aberta |
| fechando | fechando | abrindo | fechada |

E se B e F chegam juntos, no movimento? É preciso decidir. Aqui, F ganha: chegou, parou.

**2. Um código para cada estado,** com dois bits, P e Q:

`fechada 00 · abrindo 01 · aberta 11 · fechando 10`

É a ordem de Gray: no caminho normal, muda um bit por vez.

**3. A tabela em bits.** São 16 linhas: P, Q, B e F. Para cada uma, o próximo P e o próximo Q.

**4. Os grupos.** O programa do capítulo 1 dá:

- próximo P = `PB'F' + QF + QB`
- próximo Q = `Q'BF' + P'BF + QB'`

**5. A saída.** O motor sobe em `P'Q` e desce em `PQ'`. Os dois juntos são impossíveis: subir pede P = 0, e descer pede P = 1. Vale conferir, porque os dois juntos queimariam o motor.

**6. Monte:** dois flip-flops guardam P e Q, e as portas acima calculam o próximo.

A [demonstração](/laboratorio/um-botao-so) leva o portão de estado em estado, segura o botão e limpa um sinal com ruído.

## Antes da máquina: arrumar o sinal
O dedo aperta uma vez, e o contato treme. O sinal sobe e desce devagar, com ruído. Duas peças ajudam.

**O Schmitt** tem duas marcas em vez de uma. Só liga ao passar da de cima, e só desliga ao cair da de baixo. No meio, fica como estava. É a [histerese](https://en.wikipedia.org/wiki/Schmitt_trigger). Um sinal com ruído, e as marcas em 2 e 3:

| Sinal | 1,0 | 2,6 | 2,4 | 3,1 | 2,8 | 2,3 | 2,6 | 1,9 | 2,2 |
|---|---|---|---|---|---|---|---|---|---|
| marca só em 2,5 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 0 |
| Schmitt | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |

Três apertos viraram um. Num botão de verdade, um resistor e um capacitor vêm **antes** dele: alisam o tremor, e o Schmitt decide. O termostato faz igual: liga a 18 graus e desliga a 20, para não ficar batendo.

**O monoestável** dá **um** pulso de tamanho fixo quando a entrada sobe, e depois descansa. O que chega durante o pulso não conta. Há também o que **recomeça** a contagem a cada aperto, bom para "apague a luz 5 minutos depois do último movimento". Com um pulso de 4 passos:

| Botão | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 0 |
|---|---|---|---|---|---|---|---|---|---|
| pulso | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |

O [555](https://en.wikipedia.org/wiki/555_timer_IC) faz isso com um resistor e um capacitor: o tempo é cerca de 1,1 vez o produto dos dois. Com 10.000 ohms e 100 milionésimos de farad, `1.1*10000*100e-6` dá 1,1 segundo. Um detalhe: ele dispara quando a entrada **cai** abaixo de um terço da alimentação, e não quando sobe.

## Dois enganos que a tabela não mostra
**O botão segurado.** Se B fica em 1 enquanto o dedo aperta, a cada volta do relógio o portão muda de ideia. "Apertado **agora**" é outra coisa: B em 1 e, na volta anterior, em 0. Um flip-flop a mais resolve.

**O sensor errado.** Há dois sensores, um em cada ponta. Ao começar a abrir, o de **baixo** ainda está ligado. Se F fosse "qualquer sensor", o portão se daria por aberto na hora. F tem de ser o sensor do **fim deste movimento**: um [mux](/disciplinas/circuitos-digitais/uma-torneira-para-muitos-canos), com o estado escolhendo qual ouvir.

## Passo a passo: desenhar uma máquina
1. Liste os estados, com nome. Se dois reagem igual a tudo, são um só. Como achá-los sem adivinhar está em [Linguagens Formais, capítulo 3](/disciplinas/linguagens-formais/conferir-a-maquina-antes-de-ligar).
2. Para cada estado e cada entrada, um destino. **Sem casa vazia.**
3. Decida o que acontece quando duas entradas vêm juntas.
4. Decida o estado inicial. Na falta de luz, volta para onde?
5. Dê os códigos. O que fazer com os que sobram?
6. Tire as portas ou escreva o código.
7. Teste as passagens, uma a uma, e as proibidas.

## Para fazer hoje
Desenhe os estados do seu micro-ondas. O que acontece se abrir a porta em cada um?

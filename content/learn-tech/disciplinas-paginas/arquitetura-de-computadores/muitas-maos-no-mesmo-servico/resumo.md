# Muitas mãos no mesmo serviço

Acabou o campeonato: 240 súmulas para passar a limpo, uma por minuto. Sozinha, Lia leva quatro horas. Chamou onze amigos, e terminaram em menos de uma. Chamou trinta, e **demorou mais**. Alguém tinha de distribuir o papel e juntar o resultado.

**Para quem é.** Quem sabe o que é um processador. **Para ir mais fundo:** a parte que não se divide manda no total, em [Mais rápido quanto, e em quê?](/disciplinas/organizacao-de-computadores/mais-rapido-quanto-e-em-que); e as etapas de uma instrução, em [A linha de montagem](/disciplinas/organizacao-de-computadores/a-linha-e-os-seus-engasgos).

## A ideia central: dividir custa
Por muitos anos, o processador ficava mais rápido subindo o relógio. O calor pôs um limite. A saída foi pôr **mais processadores** na mesma pastilha: os **núcleos**.

Só que dois núcleos não fazem um programa correr o dobro sozinhos. Alguém precisa:

1. **dividir** o trabalho em partes que não dependam umas das outras;
2. **esperar** a parte mais demorada;
3. **juntar** os resultados.

O ganho está na conta. O preço está nas três.

## Exemplo completo: quantas pessoas chamar?
Combinar custa 4 minutos. Passar a limpo, 240 minutos divididos por todos. Juntar, 2 minutos por pessoa, um de cada vez.

```js
const tempo = (pessoas) => 4 + 240 / pessoas + 2 * pessoas;
for (const p of [1, 2, 4, 8, 11, 16, 30]) console.log(`com ${p}: ${tempo(p).toFixed(0)} min`);
let melhor = 1;
for (let p = 1; p <= 60; p++) if (tempo(p) < tempo(melhor)) melhor = p;
console.log('melhor:', melhor);
```
```tela
com 1: 246 min
com 2: 128 min
com 4: 72 min
com 8: 50 min
com 11: 48 min
com 16: 51 min
com 30: 72 min
melhor: 11
```

A partir de certo ponto, cada pessoa a mais **atrapalha**. Repare também que de 8 para 11 quase nada muda. Oito pessoas saem mais barato, e o resultado é praticamente o mesmo.

**E se juntar fosse em pares?** Dois a dois, ao mesmo tempo, como num campeonato. O custo passa a crescer bem devagar:

```js
const emPares = (pessoas) => 4 + 240 / pessoas + 2 * Math.ceil(Math.log2(pessoas));
for (const p of [8, 16, 32]) console.log(`${p} pessoas: ${tempo(p).toFixed(0)} min em fila, ${emPares(p).toFixed(1)} em pares`);
```
```tela
8 pessoas: 50 min em fila, 40.0 em pares
16 pessoas: 51 min em fila, 27.0 em pares
32 pessoas: 76 min em fila, 21.5 em pares
```

Mudar **como** se junta rendeu mais do que chamar gente.

## Dividir igual nem sempre é justo
Oito tarefas, duas pessoas. Metade para cada uma, ou uma fila em que quem termina pega a próxima?

```js
const tarefas = [9, 8, 7, 6, 2, 2, 1, 1];
const soma = (lista) => lista.reduce((a, b) => a + b, 0);
const metade = Math.max(soma(tarefas.slice(0, 4)), soma(tarefas.slice(4)));
const mesas = [0, 0];
for (const t of tarefas) mesas[mesas.indexOf(Math.min(...mesas))] += t;
console.log(`metade para cada: ${metade} min; fila: ${Math.max(...mesas)} min`);
```
```tela
metade para cada: 30 min; fila: 18 min
```

Nas duas, cada pessoa fez quatro tarefas. Só a fila equilibrou o **tempo**.

## Que tipo de muitas mãos?
Em 1966, Michael Flynn separou os computadores por duas perguntas: quantas **ordens** ao mesmo tempo, e quantos **dados**?

| \ | Um dado | Muitos dados |
|---|---|---|
| **Uma ordem** | SISD: uma pessoa, uma súmula | SIMD: "todos, somem a linha 3!" |
| **Muitas ordens** | MISD: quase não existe | MIMD: cada um no seu serviço |

- **SIMD** é ótimo quando se faz a **mesma** conta em muitos números: clarear uma foto, misturar som. As placas de vídeo vivem disso.
- **MIMD** é o processador comum de hoje: cada núcleo com o seu programa.

E há um truque no meio: o núcleo que atende **duas filas** e aproveita os tempos mortos de uma para adiantar a outra (SMT, ou *hyper-threading*). O sistema enxerga dois, mas as peças de fazer conta são as mesmas. Quatro núcleos com duas filas **não** são oito núcleos.

## A mesma folha em duas mesas
Cada núcleo tem uma memória pequena e rápida só dele, a *cache*. Se dois copiam o mesmo placar e um muda, o outro está com um número velho. O hardware resolve avisando: "essa folha mudou, jogue a sua fora". Chama-se **coerência de cache**.

Funciona, mas o aviso custa. Dois núcleos que escrevem o tempo todo no **mesmo** número passam mais tempo avisando do que contando. A cura é a das súmulas: cada um soma o seu, e junta-se **uma vez**, no fim.

Em máquinas grandes, há mais uma diferença: ou toda memória fica à mesma distância de todos (UMA), ou cada processador tem uma perto e as outras longe (NUMA). No segundo caso, importa **onde** o dado está.

## Mais complexo ou mais numeroso?
A **regra de Pollack** é uma observação da indústria: dobrar a complexidade de um núcleo rende [perto da raiz quadrada](https://en.wikipedia.org/wiki/Pollack%27s_rule) do aumento. Com o dobro de peças, uns 40% a mais. Com as mesmas peças em **dois** núcleos, até 100%, **se** o serviço se dividir. Por isso muitos aparelhos misturam: poucos núcleos fortes, para o que não se divide, e vários simples.

## Passo a passo: vale a pena dividir?
1. Meça com um só. Demora mesmo?
2. As partes dependem umas das outras? Então não divida ali.
3. Calcule o custo de repartir e de juntar.
4. Partes desiguais? Use uma fila de tarefas pequenas.
5. Teste com 1, 2, 4 e 8, e pare quando o ganho sumir.
6. Compare o **resultado** com o de um só. Rápido e errado não conta.

## Para fazer hoje
- [ ] Pense na última tarefa que a sua equipe dividiu. Quanto tempo foi de fazer, e quanto de combinar e juntar?

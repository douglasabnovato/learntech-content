# Ganhou mesmo?

"O meu método venceu por 19 a 3." Parece encerrado. Aí alguém mede de outro jeito, com os mesmos programas e o mesmo mapa, e o outro vence por 15 a 5. Ninguém mentiu nas contas. Este capítulo mostra o que houve.

**Antes de começar:** GRASP, no [capítulo 3](/disciplinas/inteligencia-computacional/um-pouco-de-sorte-de-proposito), e ILS, no [capítulo 5](/disciplinas/inteligencia-computacional/sacudir-sem-estragar).

## A ideia central: um sorteio não prova nada
Métodos com sorteio dão respostas diferentes a cada vez. Comparar uma execução de cada é jogar uma moeda. Rode **várias sementes** e olhe o conjunto.

## Exemplo completo: 40 pontos, 30 sementes
Os mapas saem do programa do [capítulo 1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos), agora com 40 pontos. O GRASP usa folga 0,2, e o conserto dos dois é inverter trechos.

**Primeira medida.** Cada método pode fazer 30 consertos. No mapa 2, quanto menor, melhor:

| Com 30 consertos \ método | GRASP | ILS |
|---|---|---|
| Média | **563,5** | 569,2 |
| Vitórias | **19** | 3 |

E 8 empates. O GRASP venceu, com folga.

**Só que 30 consertos não custam o mesmo.** O GRASP parte de rotas novas, e cada conserto dá muitos passos. O ILS parte de uma rota quase boa, e o conserto é curto. O GRASP gastou bem mais.

**Segunda medida.** Os dois podem examinar as mesmas **300 mil** rotas. O GRASP faz uns 19 consertos, e o ILS, uns 89:

| Com 300 mil rotas \ método | GRASP | ILS |
|---|---|---|
| Média | 565,4 | **563,1** |
| Vitórias | 5 | **15** |

E 10 empates. Virou.

**Então o ILS é melhor?** Nos três mapas, com o mesmo gasto:

| Mapa | GRASP venceu | ILS venceu | Empates |
|---|---|---|---|
| 1 | **24** | 5 | 1 |
| 2 | 5 | **15** | 10 |
| 3 | 12 | 9 | 9 |

Depende do mapa. A resposta honesta é: "com este gasto e estes ajustes, nenhum dos dois ganha sempre". O resultado mais claro é o do mapa 1, a favor do GRASP. O do mapa 2 é bem mais fraco, como se vê a seguir.

## Foi sorte?
Suponha que os dois sejam iguais, e cada vitória, uma moeda. Qual é a chance de um placar tão desigual, para qualquer lado?

| Placar | Chance por acaso |
|---|---|
| 2 a 1 | 100% |
| 3 a 0 | 25% |
| 8 a 2 | 11% |
| 9 a 1 | 2% |
| 15 a 5 | 4% |
| 25 a 5 | 0,03% |

A conta soma as chances dos placares iguais ou piores que este, e dobra, porque o azar pode cair para qualquer lado:

```js
function acaso(a, b) {                   // o placar, sem os empates
  const n = a + b;
  let jeitos = 1;                        // de quantos jeitos o pior ganha k vezes
  let soma = 0;
  for (let k = 0; k <= Math.min(a, b); k++) {
    soma += jeitos;
    jeitos = (jeitos * (n - k)) / (k + 1);
  }
  return Math.min(1, (2 * soma) / 2 ** n);
}
console.log(acaso(3, 0), acaso(15, 5).toFixed(3)); // 0.25 0.041
```

"Ganhou três de três" acontece uma vez em quatro com métodos **iguais**. Os empates ficam de fora da conta.

Olhe de novo o 15 a 5 do mapa 2: 4% por acaso. Mas foram **três** mapas, e três chances de achar algo. Uma correção simples divide o limite de 5% por três: 1,7%. Com ela, o 15 a 5 não passa. O 24 a 5 do mapa 1 passa com folga.

E chance pequena não diz que a diferença é **grande**. No mapa 2, são 2 quilômetros em 563 (565,4 − 563,1 = 2,3): menos de meio por cento. Alguém se importa?

## Os jeitos de se enganar
- **Ajustar um só.** Você afinou o seu por um mês e usou o outro como veio.
- **Escolher a melhor execução.** Mostre a mediana e a pior também.
- **Testar no mesmo caso em que ajustou.** Guarde casos que ninguém viu.
- **Tentar até dar.** Vinte comparações sem diferença nenhuma dão, em média, uma "de 5%".
- **Contar consertos** em vez de tempo ou gasto.

A [demonstração](/laboratorio/ganhou-mesmo) mede os mesmos métodos de dois jeitos, joga moedas, divide o limite por três mapas e separa média de mediana.

## Passo a passo: uma comparação justa
1. Escreva **antes**: a pergunta, a medida e quantas sementes.
2. O mesmo limite de tempo ou de gasto, na mesma máquina.
3. O mesmo esforço de ajuste nos dois.
4. Vários casos, separados dos usados no ajuste.
5. As mesmas sementes para todos, guardadas.
6. Mostre mediana, melhor, pior e o placar.
7. Diga o tamanho da diferença, e se ela importa.
8. Publique também o caso em que o seu perdeu.

## Para fazer hoje
Pegue a última comparação que você fez. Quantas repetições? O gasto era o mesmo?

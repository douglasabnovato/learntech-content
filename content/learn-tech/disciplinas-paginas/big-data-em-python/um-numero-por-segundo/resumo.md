# Um número por segundo

Às 3h12 da madrugada, a Rute estava no plantão. O painel mostrou que o bairro Porto tinha parado de consumir água. Zero litro. Ela já ia chamar a equipe de rua quando, às 3h20, o número pulou sozinho para o valor de sempre.

A água nunca tinha parado. Uma antena ficou fora do ar por dez minutos, e as leituras chegaram depois, todas juntas.

— O painel não mentiu — disse o Davi, de manhã. — Ele só confundiu a hora em que a água passou com a hora em que a notícia chegou.

**Para quem é.** Para quem vai lidar com dados que não param de chegar.

## A ideia central: a conta que nunca termina
Até aqui, o arquivo tinha fim. Isso é o processamento em **lote** (*batch*). Quando os dados chegam sem parar, fala-se em **fluxo** (*streaming*). Não dá para esperar o fim, então a conta é feita por **janelas** de tempo.

Os medidores são parte da **Internet das Coisas** (IoT): objetos com sensor e rede. Três fatos valem para quase todos eles:

| Fato | O que causa |
|---|---|
| a mensagem **atrasa** | a leitura das 3h10 chega às 3h20 |
| a mensagem **se repete** | sem confirmação, o aparelho manda outra vez |
| a mensagem **some** | acabou a bateria, caiu a antena |

Por isso cada leitura carrega dois tempos: o **do evento**, quando a água passou, e o **da chegada**, quando a companhia soube. As contas usam o do evento.

Resta decidir até quando esperar pelos atrasados. Esse limite se chama **marca d'água** (*watermark*). O nome não tem a ver com a companhia; é o termo usado pelas ferramentas.

## Exemplo completo: a antena que caiu
Janelas de dez minutos. Cada leitura traz a casa, o minuto do evento e os litros, e elas aparecem na ordem de chegada. Os minutos foram encurtados para caber na tela; os medidores de Serra Clara mandam de quinze em quinze.

```js
const criarFluxo = (tamanho, espera) => {
  const abertas = new Map(), vistas = new Set();
  let maior = 0, repetidas = 0, tarde = 0;
  return {
    receber({ casa, minuto, litros }) {
      const chave = `${casa}@${minuto}`;
      if (vistas.has(chave)) { repetidas++; return []; }
      vistas.add(chave);
      const janela = Math.floor(minuto / tamanho) * tamanho;
      if (janela + tamanho <= maior - espera) { tarde++; return []; }
      abertas.set(janela, (abertas.get(janela) ?? 0) + litros);
      maior = Math.max(maior, minuto);
      const fechadas = [...abertas].filter(([j]) => j + tamanho <= maior - espera).sort((a, b) => a[0] - b[0]);
      for (const [j] of fechadas) abertas.delete(j);
      return fechadas;
    },
    resumo: () => ({ repetidas, tarde, abertas: abertas.size }),
  };
};
const chegadas = [
  { casa: 1, minuto: 1, litros: 5 }, { casa: 2, minuto: 4, litros: 5 },
  { casa: 1, minuto: 12, litros: 5 }, { casa: 1, minuto: 12, litros: 5 },
  { casa: 2, minuto: 8, litros: 7 }, { casa: 1, minuto: 23, litros: 5 },
  { casa: 2, minuto: 14, litros: 5 }, { casa: 1, minuto: 36, litros: 5 },
  { casa: 2, minuto: 6, litros: 9 },
];
for (const espera of [0, 5, 30]) {
  const f = criarFluxo(10, espera);
  const saiu = chegadas.flatMap((c) => f.receber(c));
  console.log(`espera ${espera}:`, saiu.map(([j, l]) => `${j}-${j + 10}min=${l}`).join(' ') || '(nada fechou)', f.resumo());
}
```
```tela
espera 0: 0-10min=10 10-20min=5 20-30min=5 { repetidas: 1, tarde: 3, abertas: 1 }
espera 5: 0-10min=17 10-20min=10 20-30min=5 { repetidas: 1, tarde: 1, abertas: 1 }
espera 30: (nada fechou) { repetidas: 1, tarde: 0, abertas: 4 }
```

São três respostas para os mesmos dados. **Sem espera**, o painel fala logo e perde os atrasados. **Com cinco minutos**, entram os dois que se atrasaram um pouco, e um fica de fora. **Com trinta**, nada se perde, e nenhuma janela fechou ainda.

Não há valor certo para todos. Para cobrar a conta do mês, espere dias. Para avisar de um cano estourado, espere minutos e aceite corrigir depois. O importante é **contar os que ficaram de fora**, para saber quanto se está perdendo.

Repare também no cuidado com a repetida: a chave é *casa e minuto*. No nosso exemplo, `vistas` cresce para sempre. Num sistema de verdade, chaves de janelas fechadas são jogadas fora, ou a memória acaba.

### Silêncio não é zero
A história da abertura tem outra lição. "Ninguém gastou água" e "ninguém me contou" são coisas diferentes, e o painel mostrava as duas como zero.

```js
const estado = (recebidas, esperadas, litros) => {
  const parte = recebidas / esperadas;
  if (!(parte >= 0.5)) return `sem notícia (${recebidas} de ${esperadas} medidores)`;
  return `${litros} L${parte < 0.95 ? ' (parcial)' : ''}`;
};
console.log('Porto: ', estado(0, 900, 0));
console.log('Lagoa: ', estado(880, 900, 4100));
console.log('Morro: ', estado(700, 900, 2900));
```
```tela
Porto:  sem notícia (0 de 900 medidores)
Lagoa:  4100 L
Morro:  2900 L (parcial)
```

### Como fica em PySpark

> O bloco abaixo **não foi executado aqui**. Ele mostra a forma, conferida com o guia do Spark. Os nomes das pastas são inventados.

```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("fluxo").getOrCreate()

leituras = (
    spark.readStream
    .schema("casa INT, quando TIMESTAMP, litros INT")
    .json("cru/chegando")
)
por_janela = (
    leituras.withWatermark("quando", "5 minutes")
    .dropDuplicates(["casa", "quando"])
    .groupBy(F.window("quando", "10 minutes"))
    .agg(F.sum("litros").alias("litros"))
)
consulta = por_janela.writeStream.outputMode("append").format("console").start()
consulta.awaitTermination()
```

É quase o mesmo código de um arquivo parado. Mudam a leitura, que pede o formato declarado, a marca d'água, a saída e o fato de que ele não termina. Com `append`, cada janela aparece uma vez só, depois de fechada.

## Passo a passo: uma conta em fluxo
1. Pergunte se precisa mesmo ser na hora. Um lote por hora é bem mais simples.
2. Garanta que cada mensagem traz a hora do evento e uma chave.
3. Escolha o tamanho da janela pela decisão que ela apoia.
4. Escolha a espera e diga ao usuário que o número é parcial.
5. Conte repetidas, atrasadas e ausentes. Mostre "sem notícia", e não zero.
6. Refaça o dia em lote, com tudo o que chegou, e compare.

## Para fazer hoje
- [ ] Olhe um painel ou aplicativo que você usa e descubra: ele mostra a hora do dado ou a hora em que atualizou a tela?

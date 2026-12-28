# Só quando pedirem

O Davi estreou um programa novo no conjunto de máquinas da companhia. Mandou ler o ano inteiro, ficar só com a madrugada, juntar com o cadastro e calcular a média. Cada ordem voltou na mesma hora.

— Um ano de leituras em meio segundo! — comemorou ele.

Aí pediu para mostrar as dez primeiras linhas. O programa pensou por vários minutos.

— Ele não tinha feito nada — disse a Rute. — Só anotou o seu pedido.

**Para quem é.** Para quem vai ler ou escrever um primeiro programa em Spark.

## A ideia central: primeiro o plano, depois o trabalho
O [Spark](https://spark.apache.org/docs/latest/rdd-programming-guide.html) divide um cálculo entre várias máquinas e pode manter os dados na memória entre uma etapa e outra. Em Python, ele se chama **PySpark**. As operações são de dois tipos:

| Tipo | Exemplos | O que faz |
|---|---|---|
| **transformação** | filtrar, escolher colunas, agrupar, juntar | anota no plano e devolve outro conjunto |
| **ação** | contar tudo, mostrar, gravar | executa o plano |

Contar **por grupo** é transformação, porque devolve outra tabela. O nome disso é **avaliação preguiçosa**. A preguiça tem motivo: com o plano todo na mão, o programa pode reorganizar. Se você só quer a madrugada, dá para filtrar **antes** de juntar, e muito menos dado viaja.

Há ainda uma diferença entre as transformações. Filtrar e escolher colunas são **estreitas**: cada máquina resolve com o que tem. Agrupar e juntar tabelas costumam ser **largas**: pedem o embaralhamento do [capítulo 2](/disciplinas/big-data-em-python/dividir-a-conta-entre-muitos), pela rede.

## Exemplo completo: um Spark de brinquedo
Vinte linhas bastam para ver a preguiça. O contador `lidas` mostra quando o trabalho acontece de verdade.

```js
let lidas = 0;
const arquivo = Array.from({ length: 9600 }, (_, i) => ({ casa: i % 100, hora: Math.floor(i / 100) % 24, litros: (i * 7) % 40 }));

class Conjunto {
  constructor(fonte, plano = []) { this.fonte = fonte; this.plano = plano; }
  com(etapa) { return new Conjunto(this.fonte, [...this.plano, etapa]); }
  filtrar(f) { return this.com(function* (it) { for (const x of it) if (f(x)) yield x; }); }
  mudar(f) { return this.com(function* (it) { for (const x of it) yield f(x); }); }
  *andar() { yield* this.plano.reduce((it, etapa) => etapa(it), this.fonte()); }
  contar() { let n = 0; for (const _ of this.andar()) n++; return n; }
  primeiros(n) { const r = []; for (const x of this.andar()) { r.push(x); if (r.length === n) break; } return r; }
  guardar() { let copia; const eu = this; return new Conjunto(() => (copia ??= [...eu.andar()])); }
}
const ler = () => new Conjunto(function* () { for (const l of arquivo) { lidas++; yield l; } });

const madrugada = ler().filtrar((l) => l.hora < 4).mudar((l) => ({ casa: l.casa, litros: l.litros }));
console.log('depois de duas transformações, lidas:', lidas);
console.log('três primeiras:', madrugada.primeiros(3).map((l) => `${l.casa}:${l.litros}`).join(' '), '| lidas:', lidas);
console.log('contar:', madrugada.contar(), '| lidas:', lidas);
```
```tela
depois de duas transformações, lidas: 0
três primeiras: 0:0 1:7 2:14 | lidas: 3
contar: 1600 | lidas: 9603
```

Duas transformações, zero linhas lidas. As três primeiras pararam cedo. Contar precisou ir até o fim. No Spark de verdade, a regra é a mesma, e quanto ele lê para mostrar poucas linhas depende do plano: um agrupamento no meio obriga a ler tudo antes.

### A armadilha: o plano roda de novo
Cada ação executa o plano desde a leitura. Quem usa o mesmo resultado várias vezes paga várias vezes, a não ser que peça para **guardar**.

```js
lidas = 0;
madrugada.contar(); madrugada.contar(); madrugada.contar();
console.log('três ações, sem guardar:', lidas, 'lidas');

lidas = 0;
const guardada = madrugada.guardar();
guardada.contar(); guardada.contar(); guardada.contar();
console.log('três ações, guardando:', lidas, 'lidas');
```
```tela
três ações, sem guardar: 28800 lidas
três ações, guardando: 9600 lidas
```

No Spark, isso é `cache()` ou `persist()`. Guardar também é preguiçoso: só acontece quando uma ação passa pelos dados. E ocupa memória; use quando for reaproveitar, e solte com `unpersist()`.

### Como fica em PySpark

> O bloco abaixo **não foi executado aqui**. Ele mostra a forma, conferida com o guia do Spark. Os nomes das pastas e colunas são inventados.

```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("madrugada").getOrCreate()

leituras = spark.read.parquet("limpo/leituras")
cadastro = spark.read.parquet("limpo/casas")

madrugada = leituras.filter(F.hour("quando") < 4).select("casa", "litros")
por_bairro = (
    madrugada.join(cadastro, on="casa", how="left")
    .groupBy("bairro")
    .agg(F.avg("litros").alias("media"), F.count("*").alias("leituras"))
)

por_bairro.show()                                # ação: aqui o trabalho começa
por_bairro.write.parquet("pronto/madrugada")      # outra ação: o plano roda de novo
```

Com `how="left"`, a casa sem cadastro fica num grupo de bairro vazio, em vez de sumir. Se a pasta `pronto/madrugada` já existir, gravar dá erro; `mode("overwrite")` troca o conteúdo. E confira o fuso: se a hora foi gravada em outro, a madrugada sai deslocada.

Dá para escrever a mesma pergunta em SQL, com `createOrReplaceTempView` e `spark.sql`. O plano passa pelo mesmo caminho; use o que a equipe lê melhor.

Cuidado com `collect()`: ele traz **tudo** para a memória de um computador só, o que comanda. Num conjunto grande, é o jeito mais rápido de derrubar o programa.

## Passo a passo: um primeiro programa em Spark
1. Escreva a pergunta e teste a lógica com mil linhas, numa máquina.
2. Leia só as pastas e as colunas necessárias.
3. Filtre cedo.
4. Conte quantos embaralhamentos há: cada agrupamento e cada junção grande costuma ser um.
5. Guarde o que for usado mais de uma vez.
6. Termine com uma ação que grava, e não com `collect()`.

## Para fazer hoje
- [ ] No Spark de brinquedo, acrescente um `console.log` dentro do filtro e descubra em que momento ele aparece.

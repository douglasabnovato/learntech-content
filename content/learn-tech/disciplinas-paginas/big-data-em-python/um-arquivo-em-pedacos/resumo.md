# Um arquivo em pedaços

Um ano de leituras cabe num disco. Foi o que a companhia fez: um computador na sala dos fundos, com um disco grande. Numa quinta-feira, o disco fez um clique e parou.

— E a cópia? — perguntou a Iolanda.
— Está no mesmo computador — disse a Rute. — Em outra pasta.

Na sala, havia cinco computadores velhos que ninguém usava. O Davi olhou para eles.

— E se cada um guardasse um pedaço? E se cada pedaço ficasse em três deles?

**Para quem é.** Para quem quer saber como se guarda o que é grande demais, ou importante demais, para um disco só. **Para ir mais fundo:** [A pasta que mora longe](/disciplinas/sistemas-distribuidos/a-pasta-que-mora-longe), sobre arquivos que muita gente abre pela rede.

## A ideia central: contar com a quebra
Um disco quebra de vez em quando. Com mil máquinas, alguma está sempre quebrada. O manual do [HDFS](https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html), o sistema de arquivos do Hadoop, parte daí: a falha é **a regra, e não a exceção**. Quatro escolhas saem dessa frase:

| Escolha | O que quer dizer |
|---|---|
| **blocos** | o arquivo é cortado em pedaços grandes, espalhados pelas máquinas |
| **cópias** | cada bloco existe em mais de uma máquina; três é o caso mais comum |
| **um índice** | uma máquina, o *NameNode*, sabe onde está cada bloco; as outras, os *DataNodes*, guardam |
| **escrever uma vez** | o arquivo pronto só muda no fim; não se mexe no meio |

A quinta escolha é a que liga este capítulo ao anterior: **mover a conta é mais barato que mover o dado**. O programa pequeno viaja até o bloco grande.

O **Hadoop** é o conjunto: o HDFS guarda, o MapReduce calcula, e o [YARN](https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html) reparte memória e processador entre os trabalhos. Em volta dele cresceram outros programas, como o [Hive](https://hive.apache.org/), que aceita perguntas em SQL.

## Exemplo completo: cinco computadores velhos
O arquivo de um mês tem 14 GB. Vamos cortá-lo em blocos de 128 MB, guardar três cópias de cada um e depois desligar máquinas.

```js
const maquinas = ['m1', 'm2', 'm3', 'm4', 'm5'];
const tamanhoMB = 14_000, blocoMB = 128, copias = 3;
const quantos = Math.ceil(tamanhoMB / blocoMB);

const indice = Array.from({ length: quantos }, (_, i) =>
  Array.from({ length: copias }, (_, c) => maquinas[(i + c * (1 + i % 2)) % 5]));

console.log('blocos:', quantos, '| cópias ao todo:', indice.flat().length);
console.log('ocupa', (tamanhoMB * copias / 1000), 'GB para guardar', tamanhoMB / 1000);
for (const m of maquinas) console.log(m, 'guarda', indice.filter((b) => b.includes(m)).length, 'blocos');

const perdidos = (...fora) => indice.filter((onde) => onde.every((m) => fora.includes(m))).length;
console.log('cai m1:', perdidos('m1'), 'perdidos');
console.log('caem m1 e m2:', perdidos('m1', 'm2'), 'perdidos');
console.log('caem m1, m2 e m3 ao mesmo tempo:', perdidos('m1', 'm2', 'm3'), 'perdidos');
```
```tela
blocos: 110 | cópias ao todo: 330
ocupa 42 GB para guardar 14
m1 guarda 66 blocos
m2 guarda 66 blocos
m3 guarda 66 blocos
m4 guarda 66 blocos
m5 guarda 66 blocos
cai m1: 0 perdidos
caem m1 e m2: 0 perdidos
caem m1, m2 e m3 ao mesmo tempo: 11 perdidos
```

Com três cópias, caem duas máquinas e nada se perde. Com três ao mesmo tempo, alguns blocos somem. Por isso o sistema se refaz sozinho: cada máquina manda um **sinal de vida** ao índice. Quando uma fica calada por um tempo (no HDFS, mais de dez minutos, se ninguém mudar o ajuste), o índice manda copiar de novo, nas que sobraram, o que ela guardava.

```js
const refazer = (morta) => {
  let feitas = 0;
  for (const onde of indice) {
    const i = onde.indexOf(morta);
    if (i < 0) continue;
    onde[i] = maquinas.find((m) => m !== morta && !onde.includes(m));
    feitas++;
  }
  return feitas;
};
console.log('m1 calou; cópias refeitas:', refazer('m1'));
console.log('blocos com 3 cópias:', indice.filter((b) => new Set(b).size === 3).length, 'de', quantos);
console.log('agora caem m2 e m3:', perdidos('m2', 'm3'), 'perdidos');
```
```tela
m1 calou; cópias refeitas: 66
blocos com 3 cópias: 110 de 110
agora caem m2 e m3: 0 perdidos
```

### Três cópias não são um backup
Se alguém mandar apagar o arquivo, as três cópias somem juntas. O HDFS pode ter uma lixeira, que segura o arquivo por um tempo; ela ajuda, e não substitui o backup. Se o programa gravar lixo, há três cópias do lixo. A cópia espalhada protege da **máquina que quebra**. Do **engano**, protege uma cópia de outro dia, guardada em outro lugar.

### E o banco de dados?
Os dois guardam dados, e servem a trabalhos diferentes:

| \ | Banco relacional | HDFS |
|---|---|---|
| guarda | linhas em tabelas, com regras | arquivos, de qualquer tipo |
| é bom em | achar e mudar **uma** linha, já | ler **tudo**, de ponta a ponta |
| mudar no meio | sim, com transação | não; só acrescentar no fim |
| quem confere o formato | o banco, ao gravar | o programa, ao ler |
| em Serra Clara | cadastro das casas, contas a pagar | todas as leituras, desde o começo |

"Qual o telefone do Seu Olavo?" é pergunta para o banco. "Qual foi a hora de maior consumo em cada mês, desde o começo?" é leitura de ponta a ponta.

## Passo a passo: escolher onde guardar
1. Pergunte: vou buscar uma linha ou ler tudo?
2. Pergunte: o dado muda depois de gravado?
3. Uma linha que muda pede banco de dados. Muito dado que só cresce pede arquivo.
4. Decida quantas máquinas podem cair sem perda. As cópias são esse número mais uma.
5. Multiplique o tamanho pelas cópias antes de comprar disco.
6. Guarde também um backup, em outro lugar e com data.

## Para fazer hoje
- [ ] Escolha um arquivo que você não pode perder e responda: em quantos lugares ele está, e algum deles sobrevive se você apagar o original por engano?

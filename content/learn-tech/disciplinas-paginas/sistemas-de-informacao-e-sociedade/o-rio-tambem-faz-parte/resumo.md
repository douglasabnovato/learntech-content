# O rio também faz parte

A prefeitura limpou a margem. Tirou o mato, plantou grama, e ficou bonito na foto. Na chuva seguinte, a água subiu mais depressa. O gráfico do Caio mostrava, e ele achou que a régua tinha defeito. "A régua está boa", disse Dona Zefa. "O que mudou foi a margem."

**Para quem é.** Quem faz sistemas que medem ou afetam um lugar, e quem estuda meio ambiente pela primeira vez. Leia antes [O caderno, o rádio e o computador](/disciplinas/sistemas-de-informacao-e-sociedade/o-caderno-o-radio-e-o-computador). **Para ir mais fundo:** separar e juntar dados por grupo, em [Mudar e perguntar com cuidado](/disciplinas/banco-de-dados-ads/mudar-e-perguntar-com-cuidado).

## A ideia central: biodiversidade não é só contar bicho
A [Convenção sobre Diversidade Biológica](https://www.cbd.int/convention/articles?a=cbd-02), assinada na Rio-92, olha três níveis:

| Nível | No Beira-Rio | Se diminui |
|---|---|---|
| dentro de uma **espécie** | capivaras de famílias diferentes | uma doença pega todas |
| entre **espécies** | peixes, garças, abelhas, ingazeiros | some quem poliniza, quem come mosquito |
| entre **ambientes** | rio, brejo, mata da margem | some o lugar que segurava a água |

O Brasil está entre os [17 países chamados megadiversos](https://en.wikipedia.org/wiki/Megadiverse_countries). Em 2019, um relatório internacional estimou que [cerca de um milhão de espécies corre risco de extinção](https://news.un.org/en/story/2019/05/1037941), muitas em décadas. As causas têm a mão humana: mudar o uso da terra, explorar demais, aquecer o clima, poluir e levar espécies para onde não viviam.

Dá para defender a natureza pelo que ela **serve**: água, comida, remédio. Dá também para defendê-la porque ela **vale** por si. A segunda razão protege o bicho que ainda não descobriu como ser útil.

## Exemplo completo: dois trechos com quatro espécies
O grupo anotou cem avistamentos em cada trecho do rio:

```js
const trechos = {
  'com mata': { garça: 25, capivara: 25, martim: 25, lontra: 25 },
  'com grama': { garça: 85, capivara: 5, martim: 5, lontra: 5 },
};
for (const [nome, vistos] of Object.entries(trechos)) {
  const n = Object.values(vistos).reduce((s, x) => s + x, 0);
  const iguais = Object.values(vistos).reduce((s, x) => s + (x / n) ** 2, 0);
  console.log(`${nome}: ${Object.keys(vistos).length} espécies; diferença ${(1 - iguais).toFixed(2)}`);
}
```
```tela
com mata: 4 espécies; diferença 0.75
com grama: 4 espécies; diferença 0.27
```

Pela contagem, os dois empatam em 4. O segundo número é a chance de dois registros sorteados, com reposição, serem de espécies **diferentes**. É um [índice de diversidade](https://en.wikipedia.org/wiki/Diversity_index) conhecido, o de Gini-Simpson. Ele cai quase a um terço no trecho com grama. Um banco de dados que guardasse só "4 espécies" não teria nada a mostrar.

Cuidado: avistamento não é população. Garça branca na grama se vê de longe; lontra, não.

## Por que uma margem sem mata pode encher a rua mais depressa
A mata da margem segura parte da chuva e a solta devagar. Uma conta simples, com frações inventadas para o exercício:

```js
const escorre = (areaM2, chuvaMm, fracao) => (areaM2 * chuvaMm) / 1000 * fracao; // m³
const chuva = 50;
console.log('mata    :', escorre(10000, chuva, 0.2), 'm³');
console.log('grama   :', escorre(10000, chuva, 0.4), 'm³');
console.log('cimento :', escorre(10000, chuva, 0.9), 'm³');
```
```tela
mata    : 100 m³
grama   : 200 m³
cimento : 450 m³
```

São o mesmo terreno e a mesma chuva. Um milímetro de chuva é um litro em cada metro quadrado. Na grama, o dobro da água da mata chega ao rio; no cimento, mais ainda, e **mais depressa**. Uma faixa de margem não explica sozinha uma cheia: contam a chuva, todo o terreno que escorre para o rio e as obras rio acima.

## Impacto: o que perguntar
**Impacto ambiental** é uma mudança no ambiente causada por atividade humana. Pode ser ruim ou bom: replantar a margem também é impacto.

| Pergunta | De um lado | De outro |
|---|---|---|
| a causa age sozinha? | **direto**: lixo na água | **indireto**: o peixe some depois |
| até onde vai? | **local**: fumaça no quintal | **regional** ou **global**: o clima |
| quanto dura? | **temporário**: o barulho da obra | **permanente**: o vale que virou represa |
| dá para voltar? | **reversível** | **irreversível**: espécie extinta |

"Reversível" pode querer dizer décadas. A camada de ozônio é o exemplo bom: os países assinaram o Protocolo de Montreal em 1987, trocaram os gases que a destruíam, e ela [se recupera, com volta prevista para meados do século](https://ozone.unep.org/ozone-and-you).

No Brasil, muitas obras e atividades que podem causar dano passam por **licenciamento ambiental**. Uma [lei de 2025](https://www12.senado.leg.br/noticias/materias/2025/11/27/congresso-derruba-52-itens-de-veto-a-lei-geral-do-licenciamento-ambiental) mudou as regras e criou dispensas e caminhos mais simples; confira o texto em vigor. Nas obras de grande impacto, estuda-se o efeito **antes** (o EIA), e um relatório em linguagem comum (o RIMA) deve poder ser lido por quem mora perto. Evitar custa menos que limpar, e nem tudo se limpa.

## Passo a passo: medir um lugar
1. Escreva a pergunta: "a margem mudou a cheia?".
2. Comece **antes** da mudança. Sem o antes, não há comparação.
3. Anote quem mediu, quando, onde e como.
4. Meça igual sempre: mesma hora, mesmo tempo de observação.
5. Compare com um trecho parecido que não mudou.
6. Pergunte a quem vive ali há mais tempo.
7. Pense em quem pode usar mal o dado.

## Para fazer hoje
- [ ] Ande um quarteirão e conte: quantos metros a chuva atravessa sem achar terra?

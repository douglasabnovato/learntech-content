# A tabela na mão

A Iolanda queria uma resposta simples: quanto cada bairro gastou no domingo. Eram mais de sete milhões de linhas, menos de meio gigabyte: demais para a planilha, e pouco para a memória de um computador comum. O Davi juntou as leituras com o cadastro de casas, agrupou por bairro e somou.

O total deu mais água do que a soma das próprias leituras, antes de juntar.

— Vazou ao contrário? — brincou a Rute.

Não era vazamento. Quatro casas apareciam duas vezes no cadastro, porque tinham trocado de dono. Cada leitura delas entrou na soma em dobro.

**Para quem é.** Para quem vai limpar, juntar e resumir tabelas que cabem num computador. **Para ir mais fundo:** [O caderno da papelaria](/disciplinas/analise-de-dados/o-caderno-da-papelaria), sobre tipos de dado e faxina.

## A ideia central: juntar tabelas pode criar linhas
O [pandas](https://pandas.pydata.org/docs/user_guide/index.html) é a biblioteca de Python mais usada para tabelas que cabem na memória. A tabela se chama **DataFrame**; cada coluna, **Series**. Quatro gestos resolvem a maior parte do trabalho:

| Gesto | Pergunta | Em pandas |
|---|---|---|
| **escolher** | quais linhas e colunas? | `df[df["hora"] < 4]`, `df[["casa", "litros"]]` |
| **limpar** | o que falta, o que se repete? | `isna()`, `drop_duplicates()` |
| **juntar** | o que a outra tabela sabe disto? | `merge()` |
| **agrupar** | qual o resumo de cada grupo? | `groupby().agg()` |

O gesto perigoso é o terceiro. Se a chave se repete do outro lado, cada linha sai **multiplicada**, sem erro e sem aviso. Conte as linhas antes e depois.

O agrupar é a mesma ideia do [capítulo 2](/disciplinas/big-data-em-python/dividir-a-conta-entre-muitos), numa máquina só: [separar, aplicar e combinar](https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html).

## Exemplo completo: o domingo que rendeu demais
Escrevemos os gestos em JavaScript, para ver por dentro o que a biblioteca faz.

```js
const leituras = [
  { casa: 1, litros: 300 }, { casa: 2, litros: 500 }, { casa: 3, litros: null },
  { casa: 4, litros: 200 }, { casa: 5, litros: 400 }, { casa: 5, litros: 400 },
];
const cadastro = [
  { casa: 1, bairro: 'Lagoa', dono: 'A' }, { casa: 2, bairro: 'Lagoa', dono: 'B' },
  { casa: 2, bairro: 'Lagoa', dono: 'C' }, { casa: 3, bairro: 'Vila', dono: 'D' },
  { casa: 5, bairro: 'Vila', dono: 'E' },
];
const juntar = (esq, dir, chave) => esq.flatMap((e) => {
  const pares = dir.filter((d) => d[chave] === e[chave]);
  return pares.length ? pares.map((d) => ({ ...e, ...d })) : [{ ...e, bairro: '(sem cadastro)' }];
});
const agrupar = (linhas) => {
  const g = {};
  for (const l of linhas) (g[l.bairro] ??= []).push(l.litros);
  return Object.entries(g).map(([b, v]) => `${b}=${v.reduce((s, x) => s + x, 0)}`).join(' ');
};
const torta = juntar(leituras, cadastro, 'casa');
console.log('linhas:', leituras.length, '->', torta.length);
console.log(agrupar(torta));
```
```tela
linhas: 6 -> 7
Lagoa=1300 Vila=800 (sem cadastro)=200
```

Três problemas numa tabela de seis linhas. A casa 2 contou em dobro. A casa 5 mandou a mesma leitura duas vezes. E a casa 3, sem leitura, entrou na soma como zero, sem ninguém notar. A limpeza vem antes de juntar:

```js
const unicas = [...new Map(leituras.map((l) => [JSON.stringify(l), l])).values()];
const comValor = unicas.filter((l) => l.litros !== null);
const casas = [...new Map(cadastro.map((c) => [c.casa, { casa: c.casa, bairro: c.bairro }])).values()];
const certa = juntar(comValor, casas, 'casa');

console.log('repetidas:', leituras.length - unicas.length, '| sem leitura:', unicas.length - comValor.length);
console.log('linhas:', comValor.length, '->', certa.length);
console.log(agrupar(certa));
```
```tela
repetidas: 1 | sem leitura: 1
linhas: 4 -> 4
Lagoa=800 (sem cadastro)=200 Vila=400
```

A casa 4 não está no cadastro. Ela aparece num grupo próprio em vez de sumir, porque a junção guardou **todas as leituras**. Se jogasse fora quem não tem par, 200 litros desapareceriam do relatório.

Uma ressalva sobre a repetida: aqui ela é a mesma leitura enviada duas vezes. Com a coluna de horário, dois valores iguais em horas diferentes seriam duas leituras boas. Só se apaga repetição quando a **chave inteira** se repete.

### Como fica em pandas

> O bloco abaixo **não foi executado aqui**. Ele mostra a forma, conferida com o manual do pandas. Os nomes dos arquivos são inventados.

```python
import pandas as pd

leituras = pd.read_csv("domingo.csv", usecols=["casa", "quando", "litros"])
casas = pd.read_csv("cadastro.csv")[["casa", "bairro"]].drop_duplicates()

print(leituras["litros"].isna().sum(), "sem leitura")
leituras = leituras.dropna(subset=["litros"]).drop_duplicates(["casa", "quando"])

junta = leituras.merge(casas, on="casa", how="left", validate="many_to_one")
junta["bairro"] = junta["bairro"].fillna("(sem cadastro)")

resumo = junta.groupby("bairro")["litros"].agg(["sum", "mean", "count"])
print(resumo)
```

O `drop_duplicates()` junta as linhas iguais de casa e bairro, que é o caso da abertura: mudou o dono, e não o bairro. O `validate` é o seguro para o que sobrar: se uma casa ainda aparecer duas vezes, com dois bairros, o programa **para com erro**, em vez de somar em dobro. Os vazios saem antes das repetidas, para um reenvio bom não perder a vez para uma mensagem vazia. O `how="left"` guarda todas as leituras, com ou sem par.

Para desenhar, `resumo["sum"].plot.bar()` faz as barras, com a biblioteca matplotlib instalada. Que desenho escolher está em [Um desenho antes da conta](/disciplinas/analise-de-dados/um-desenho-antes-da-conta).

## Passo a passo: da tabela crua ao resumo
1. Olhe as primeiras linhas, os tipos das colunas e quantas linhas há.
2. Conte os vazios de cada coluna e decida o que fazer. Vazio não é zero.
3. Defina a chave e tire as repetições dela.
4. Confira se a chave é única na tabela que vai ser juntada.
5. Junte guardando todas as linhas da tabela principal; conte antes e depois.
6. Agrupe e compare o total com um número de fora, como a água produzida.

## Para fazer hoje
- [ ] Pegue um relatório que junta duas tabelas e compare o total antes e depois de juntar.

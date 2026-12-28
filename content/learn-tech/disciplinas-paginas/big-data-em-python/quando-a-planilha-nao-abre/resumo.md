# Quando a planilha não abre

A companhia de água de Serra Clara, uma cidade inventada, trocou os medidores das casas. O antigo era lido uma vez por mês, por uma pessoa com prancheta. O novo manda a leitura sozinho, a cada quinze minutos.

Na segunda-feira, a Iolanda, chefe da medição, pediu: "Davi, abre aí as leituras do domingo." O Davi abriu a planilha. Ela carregou, parou e avisou que faltou espaço. O que apareceu na tela ia da meia-noite até pouco depois das três da manhã. O resto do domingo não coube.

— Então é Big Data? — perguntou a Iolanda.
— Ainda não sei — disse o Davi. — Deixa eu fazer uma conta antes.

**Para quem é.** Para quem já programou um pouco e ouviu falar de Big Data sem saber onde ele começa. **Para ir mais fundo:** [Análise de Dados](/disciplinas/analise-de-dados), que ensina a perguntar bem com poucos números.

## A ideia central: é grande quando uma máquina não dá conta a tempo
Não existe um número de linhas que separe o pequeno do grande. O que existe é um **trabalho**, um **prazo** e as **máquinas** que você tem. Se uma máquina comum faz o trabalho dentro do prazo, use uma máquina comum. Se não faz, o jeito de guardar e de calcular precisa mudar.

A descrição mais conhecida fala em [três palavras com V](https://en.wikipedia.org/wiki/Big_data), e uma quarta entrou depois:

| Palavra | A pergunta | Em Serra Clara |
|---|---|---|
| **volume** | quanto há para guardar e ler? | milhões de leituras por dia |
| **velocidade** | quão depressa chega, e em quanto tempo a resposta serve? | leituras o dia todo; um cano estourado não espera |
| **variedade** | de quantos formatos? | leituras, fotos de vazamento, áudios de reclamação, mapas |
| **veracidade** | dá para confiar? | medidor parado, relógio errado, leitura repetida |

A planilha tem um teto escrito no manual: [1.048.576 linhas](https://support.microsoft.com/pt-br/office/especifica%C3%A7%C3%B5es-e-limites-do-excel-1672b34d-7043-467e-8e27-269d656771c3) por folha. Passar dele não faz de um arquivo Big Data. Quer dizer só que a ferramenta era outra.

## Exemplo completo: a conta do Davi
São 80 mil casas, com uma leitura a cada quinze minutos. Cada leitura ocupa uma linha de uns 60 caracteres. O disco do escritório lê perto de 100 milhões de caracteres por segundo, um valor redondo para a conta.

```js
const casas = 80_000, porDia = 24 * 4, tamanho = 60, leituraPorSegundo = 100e6;
const linhasDia = casas * porDia;
const br = (n, casas = 0) => n.toLocaleString('pt-BR', { maximumFractionDigits: casas });

console.log('linhas por dia:', br(linhasDia));
console.log('a folha enche em', br(1_048_576 / (linhasDia / 24), 1), 'horas');

for (const [nome, dias] of [['1 dia', 1], ['1 ano', 365], ['10 anos', 3650]]) {
  const bytes = linhasDia * dias * tamanho;
  console.log(`${nome}: ${br(bytes / 1e9, 1)} GB, lido em ${br(bytes / leituraPorSegundo / 60, 1)} min`);
}
```
```tela
linhas por dia: 7.680.000
a folha enche em 3,3 horas
1 dia: 0,5 GB, lido em 0,1 min
1 ano: 168,2 GB, lido em 28 min
10 anos: 1.681,9 GB, lido em 280,3 min
```

A conta tranquiliza. Um dia é lido em segundos. Um ano cabe no disco de um computador comum e é lido em menos de meia hora. Para o relatório do mês, basta **um programa que leia linha por linha**, sem abrir tudo de uma vez.

Agora mude o prazo. "Quero, em um minuto, comparar cada casa com os últimos dez anos dela." Aí uma máquina que só lê levaria horas. Ou mude o tamanho: a companhia do estado inteiro, com quarenta cidades destas. O dado é do mesmo tipo, e o trabalho mudou de lugar.

```js
const maquinas = (cidades, dias, minutos) => {
  const segundos = casas * porDia * dias * tamanho * cidades / leituraPorSegundo;
  return Math.ceil(segundos / (minutos * 60));
};
console.log('1 cidade, 1 mês, em 10 min:', maquinas(1, 30, 10));
console.log('1 cidade, 10 anos, em 1 min:', maquinas(1, 3650, 1));
console.log('40 cidades, 10 anos, em 10 min:', maquinas(40, 3650, 10));
```
```tela
1 cidade, 1 mês, em 10 min: 1
1 cidade, 10 anos, em 1 min: 281
40 cidades, 10 anos, em 10 min: 1122
```

É a conta mais otimista possível: só a leitura, dividida em partes iguais, sem tropeço. O [próximo capítulo](/disciplinas/big-data-em-python/dividir-a-conta-entre-muitos) mostra por que a vida real pede mais.

### O que veio antes de comprar
O Davi levou três perguntas para a Iolanda, e nenhuma falava de marca:

1. Que decisão sai destes dados? *"Achar vazamento dentro da casa antes de a conta chegar."*
2. Em quanto tempo a resposta ainda serve? *"No mesmo dia."*
3. Precisa de tudo? *"Para vazamento, a madrugada basta."*

A terceira resposta corta o dado para um sexto, se a madrugada for da meia-noite às quatro. É a melhoria mais barata que existe: **não ler o que não serve**.

## Passo a passo: isto é grande mesmo?
1. Escreva a decisão que vai sair dos dados.
2. Conte linhas por dia e o tamanho de uma linha.
3. Multiplique pelo tempo que precisa guardar.
4. Divida pela velocidade de leitura e compare com o prazo.
5. Corte: menos colunas, menos dias, menos detalhe.
6. Só se ainda não couber, pense em várias máquinas.

## Para fazer hoje
- [ ] Escolha um dado do seu trabalho, ou o histórico do seu celular, e calcule: linhas por dia, tamanho de uma linha e total em um ano.

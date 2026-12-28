# Introdução ao C++ e complexidade: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O jogo que demorava 6 minutos para abrir
Em 2021, um jogador investigou por que o GTA Online levava 6 minutos para abrir no computador dele. O jogo lia uma lista de uns 63 mil itens, num arquivo de 10 MB, e fazia duas coisas caras:
- para ler cada item, media de novo o tamanho do texto;
- para guardar cada item, comparava com **todos** os já guardados, à procura de repetidos.

A segunda parte é o nosso laço que encolhe: 1 + 2 + … + n. Com 63 mil itens, são cerca de **2 bilhões** de comparações.

Com o conserto que ele mesmo fez nas duas partes, a abertura caiu para 1 minuto e 50 segundos. Depois, a empresa confirmou o problema e lançou a própria correção.

**Fonte:** [t0st, How I cut GTA Online loading times by 70%](https://nee.lv/2021/02/28/How-I-cut-GTA-Online-loading-times-by-70/)

## 2. A expressão que parou sites por 27 minutos
Em 2 de julho de 2019, a Cloudflare publicou uma regra de segurança com uma expressão regular ruim, e os servidores ficaram sem processador. Muitos sites que dependiam dela saíram do ar por 27 minutos.

A própria empresa mostrou como o trabalho crescia, numa versão simplificada da expressão:

| Texto testado | Passos |
|---|---|
| `x=x` | 23 |
| `x=` e mais 20 letras `x` | 555 |
| 20 letras `x`, sem o sinal de igual | 4.067 |

O terceiro texto é mais curto que o segundo e dá muito mais trabalho. É o **pior caso**: a expressão tenta todas as combinações antes de desistir.

**Fonte:** [Cloudflare, Details of the outage on July 2, 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

## 3. Achar depressa, inserir devagar
O módulo `bisect`, do Python, mantém uma lista em ordem e usa a busca binária para achar o lugar de um valor novo. A documentação avisa: a busca é O(log n), mas a **inserção é O(n)**, porque é preciso abrir espaço empurrando os outros.

É a regra dos laços em sequência: fica o maior. Uma busca rápida não salva uma inserção lenta. A mesma página diz que, para achar um valor exato, um dicionário costuma ser melhor.

**Fonte:** [Python, bisect](https://docs.python.org/3/library/bisect.html)

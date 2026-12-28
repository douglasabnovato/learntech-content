# Quem leva leite leva pão?

De cada 7 pessoas que levaram leite, 5 levaram pão: 71%. Ponha os dois lado a lado? Calma. Neste mercado, quem leva leite leva pão **menos** que a média. Os dois números saem das mesmas dez compras.

**Antes de começar:** porcentagem, em [Dez por cento de quê?](/disciplinas/contas-do-dia-a-dia/dez-por-cento-de-que).

## A ideia central: comparado com o quê?
**Minerar dados** é procurar regularidades que ninguém pediu. Achar é fácil. O difícil é saber se vale. Um número sozinho não diz: precisa da comparação.

## Exemplo completo: dez compras inventadas
```text
 1  pão leite café        6  pão
 2  pão leite             7  leite café
 3  pão café              8  pão leite café
 4  leite fralda          9  pão fralda
 5  pão leite fralda     10  pão leite
```

Três medidas para "quem leva leite leva pão":

| Medida | Conta | Valor |
|---|---|---|
| **suporte**: em quantas compras há os dois | 5 de 10 | 50% |
| **confiança**: entre as com leite, quantas têm pão | 5 de 7 | 71% |
| **ganho** (*lift*): a confiança, dividida pelo comum | 71% ÷ 80% | **0,89** |

O pão está em 8 de 10 compras. Quem entra leva pão em 80% das vezes, com ou sem leite. Quem leva leite, em 71%. O ganho abaixo de 1 diz: **menos** que o normal.

E "quem leva café leva leite"? Confiança 75%, e o leite está em 70%: ganho 1,07. Um pouco acima. Com dez compras, não quer dizer nada: mude **uma** compra, e ele vira.

## Procure bastante e achará
Agora o risco maior. Fizemos um programa que sorteia 40 colunas de números, sem ligação nenhuma, com 10 linhas cada. São 780 pares. Quantos parecem fortemente ligados (acima de 0,7)?

**23.** O maior chega a 0,91.

Com 200 linhas, o maior cai para 0,23. O sorteio não sustenta a coincidência.

Quem só vê o par vencedor acha que descobriu algo. Por isso, pergunte sempre: "quantos vocês testaram até achar este?".

A [demonstração](/laboratorio/quem-leva-leite-leva-pao) deixa mudar o número de linhas e de colunas do sorteio.

## Ligado não quer dizer causado
Sorvete e afogamento sobem juntos. O calor empurra os dois. Antes de dizer "A causa B", passe por quatro saídas:

- foi coincidência?
- B é que causa A?
- algo causa os dois?
- só olhamos quem ficou?

A última engana muito: "nossos clientes adoram o produto", dizem os que não foram embora.

## Passo a passo: um achado
1. Escreva a pergunta antes de olhar.
2. Conte quantas comparações fez.
3. Compare com o normal, e não com zero.
4. Confira em dados **novos**, separados antes.
5. Se possível, teste: mude numa loja e não na outra.
6. Pergunte quem é prejudicado se estiver errado.

## Para fazer hoje
Ache uma notícia que diga "X aumenta Y". Passe pelas quatro saídas.

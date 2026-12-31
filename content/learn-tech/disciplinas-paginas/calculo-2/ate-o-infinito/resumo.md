# Até o infinito

Uma corneta sem fim pode ser cheia com pouco mais de três litros de tinta. E não há tinta no mundo que cubra a sua parede. As duas contas estão certas, e a diferença entre elas é a diferença entre 1/x² e 1/x.

**Antes de começar:** o atalho, do [capítulo 2](/disciplinas/calculo-2/o-atalho), e limite, em [Cálculo I](/disciplinas/calculo-1/perto-nao-e-igual).

## A ideia central: vá até b, e depois empurre b
Uma integral é **imprópria** quando o trecho é infinito, ou quando a função foge para o infinito dentro dele. Em nenhum dos casos se põe "infinito" na conta. Calcula-se até um ponto b e se toma o limite.

Se o limite é um número, ela **converge**. Senão, **diverge**.

## Exemplo completo: duas curvas parecidas
De 1 em diante. As duas vão a zero.

| Até | Área sob 1/x² | Área sob 1/x |
|---|---|---|
| 10 | 0,9 | 2,3 |
| 1.000 | 0,999 | 6,9 |
| 1.000.000 | 0,999999 | 13,8 |
| sem fim | **1** | **não para** |

Ir a zero **não basta**. É preciso ir depressa. A fronteira é o expoente 1: de 1 ao infinito, 1/x elevado a p converge se, e só se, p > 1.

## A fuga no meio
De 0 a 1, `1/raiz(x)` cresce sem parar perto do zero. Mas a primitiva é 2·raiz(x): de b até 1, dá 2 − 2·raiz(b), e vai a **2**. Área finita, com altura infinita.

Perto do **zero**, a fronteira se inverte: 1/x elevado a p converge se, e só se, p < 1. O 1/x não passa em nenhum dos dois testes.

E a conta do [capítulo 2](/disciplinas/calculo-2/o-atalho), de 1/x² de −1 a 1? Quebre em 0. Cada lado diverge. A resposta é "diverge", e não −2.

## A corneta
Gire 1/x em volta do eixo, de 1 em diante. É a [corneta de Gabriel](https://en.wikipedia.org/wiki/Gabriel%27s_horn):

- **volume:** π vezes a integral de 1/x²: **π**. Medindo em decímetros, são 3,14 litros;
- **superfície:** 2π vezes a integral de (1/x)·raiz(1 + inclinação²), como no [capítulo 6](/disciplinas/calculo-2/girar-e-medir). A raiz é sempre pelo menos 1. Logo, a área é maior que 2π vezes a integral de 1/x: **infinita**.

O paradoxo é só da tinta de verdade. A camada na parede teria sempre a mesma espessura, e a corneta fica mais fina que ela. Com uma tinta imaginária, de espessura zero, não há contradição.

## Comparar em vez de calcular
`exp(−x²)` não tem primitiva escrita com as funções comuns. Mas é positiva e, de 1 em diante, não passa de `exp(−x)`, que converge. Logo, ela também converge. Saber **se** existe costuma vir antes de saber quanto.

A [demonstração](/laboratorio/ate-o-infinito) compara 1/x² com 1/x até longe, chega perto de uma fuga no zero, enche e pinta a corneta e mostra um elevador que nunca assenta.

## Passo a passo: imprópria
1. O trecho é infinito? A função foge em algum ponto?
2. Mais de um problema? Quebre, para ter **um** em cada pedaço.
3. Troque o problema por b.
4. Integre e tome o limite.
5. Um pedaço divergiu? Tudo diverge. Não cancele infinitos.
6. Sem fórmula para a primitiva? Compare com uma conhecida.

## Para fazer hoje
Some 1/2 + 1/4 + 1/8… e 1/2 + 1/3 + 1/4…, dez termos de cada. Qual está parando?

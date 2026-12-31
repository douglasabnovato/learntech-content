# A mesma conta em quatro alturas

Você escreve `x = 2 + 3 * y`. O processador não sabe o que é `x`, nem o que é uma linha. Alguém traduz. Vamos descer com essa conta, andar por andar, e fazer um tradutor que funciona em poucas linhas.

**Antes de começar:** variável e atribuição.

## A ideia central: cada altura esconde a de baixo

| Altura | Como fica | Quem entende |
|---|---|---|
| pedido | "dobre a meta e some o bônus" | pessoas |
| linguagem | `x = 2 + 3 * y` | quem programa |
| passos | `PÕE 2`, `PÕE 3`, `LÊ y`… | uma máquina imaginária |
| processador | números | o chip |

Quem está num andar não precisa saber do outro. Até dar problema: aí é preciso descer um.

## Exemplo completo: descer com a conta
A nossa máquina tem uma **pilha** de pratos. `PÕE` coloca um número em cima. `LÊ` coloca o valor de uma variável. `SOMA` e `MULTIPLICA` tiram dois e devolvem um. Com y valendo 4:

| Passo | Pilha depois |
|---|---|
| `PÕE 2` | 2 |
| `PÕE 3` | 2 3 |
| `LÊ y` | 2 3 4 |
| `MULTIPLICA` | 2 12 |
| `SOMA` | 14 |
| `GUARDA x` | (vazia) |

Repare: a multiplicação ficou **antes** da soma. Os passos não têm parênteses nem prioridade. Quem traduziu já resolveu isso. A [demonstração](/laboratorio/a-mesma-conta-em-quatro-alturas) mostra a pilha subir e descer, um passo por vez.

O último andar, com as instruções do chip, está em [Poucas instruções ou muitas](/disciplinas/arquitetura-de-computadores/poucas-instrucoes-ou-muitas). Com os números do chip, em [A língua da máquina](/disciplinas/organizacao-de-computadores/a-lingua-da-maquina).

## Traduzir antes ou na hora?
| \ | Traduzir tudo antes | Traduzir ao rodar |
|---|---|---|
| Nome | **compilar** | **interpretar** |
| Erro de escrita | aparece antes | pode aparecer no meio |
| Mudar e testar | espera a tradução | na hora |
| Roda em outro chip? | traduza de novo | se houver o intérprete lá |

Hoje quase todos misturam. Java e Python traduzem para passos como os nossos. Uma máquina virtual os executa, e a de Java ainda traduz para o chip o que mais se repete. "Compilada" ou "interpretada" fala do **programa que roda**, e não da linguagem.

## O tradutor também pensa
Em `x = 2 + 3 * 4`, tudo é conhecido. Para que fazer a conta toda vez? O nosso `enxugar` troca seis passos por dois:

```text
PÕE 14
GUARDA x
```

Os de verdade fazem isso e muito mais. Por isso, escreva `60 * 60 * 24`, que se entende, e não `86400`.

## Passo a passo: em que altura está o erro?
1. Não traduziu? O erro está na escrita. Leia a **primeira** mensagem.
2. Traduziu e parou no meio? É o valor ou o caso não previsto.
3. Rodou e deu errado? É a ideia. O tradutor não sabe o que você queria.
4. Só falha em outra máquina? Desça: versão, sistema, chip.

## Para fazer hoje
Escreva os passos de `total = preco * 3 + frete`. Rode-os com lápis.

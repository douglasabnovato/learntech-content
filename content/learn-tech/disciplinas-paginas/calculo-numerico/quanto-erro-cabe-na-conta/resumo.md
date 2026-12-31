# Quanto erro cabe na conta

Pese o caminhão com a carga. Pese vazio. A diferença é a carga. Se a balança erra 10 kg em 20 toneladas, é ótima. Mas, se a carga é de 15 kg, o resultado é lixo. Nenhuma das duas pesagens foi ruim. A **conta** foi. (Os números são inventados.)

**Antes de começar:** erro absoluto e relativo, do [capítulo 1](/disciplinas/calculo-numerico/o-computador-arredonda).

## A ideia central: cada operação trata o erro de um jeito

| Conta | O que se soma |
|---|---|
| soma e subtração | os erros **absolutos** |
| produto e divisão | os erros **relativos**, em primeira conta |
| potência n | n vezes o relativo |

A regra da soma sai da própria conta: (x + δx) + (y + δy). A do produto despreza δx·δy, que é o pequeno vezes o pequeno: por isso, "em primeira conta". A da potência repete a do produto. São os piores casos: às vezes um erro cancela o outro. Mas não se pode contar com isso.

## O perigo tem nome: cancelamento
Subtraia dois números **quase iguais**. O erro absoluto fica do mesmo tamanho, e o resultado fica minúsculo. O relativo explode. O caminhão é isso.

## Exemplo completo: a fórmula da escola falha
x² − 100x + 1 = 0, na máquina de 3 algarismos. A raiz de 100² − 4 = 9.996 é 99,98, que vira **100**.

- raiz grande: (100 + 100)/2 = **100**. Certo: 99,99.
- raiz pequena: (100 − 100)/2 = **0**. Certo: 0,010001. Perdeu **tudo**.

**O conserto não é usar mais casas. É trocar a conta.** O produto das raízes é 1. Então a pequena é 1/100 = **0,01**, com a mesma máquina de 3 algarismos.

A receita geral: calcule primeiro a raiz em que **−b e a raiz quadrada têm o mesmo sinal**, e nada se cancela. Aqui, −b é 100: use o mais. A outra vem do produto, c/a.

## Outro caso: a soma que dá errado
exp(−20) é uma soma infinita: 1 − 20 + 200 − 1.333… Com 200 termos e a precisão comum do computador:

| Conta | Resultado |
|---|---|
| a soma, direta | 6,1 × 10⁻⁹ |
| 1 dividido por exp(20) | 2,1 × 10⁻⁹ |
| o certo | 2,1 × 10⁻⁹ |

Há termos de dezenas de milhões, com sinais trocados, para chegar a algo quase zero. É cancelamento, muitas vezes. Com x = 20, tudo é positivo, e nada se perde.

## A culpa é do problema ou do método?
- **Problema mal condicionado:** um sopro no dado muda muito a resposta, até com conta perfeita. Trocar de método não salva.
- **Método instável:** o problema é bom, e o caminho aumenta o erro. Troque de caminho.

**Mal condicionado:** x + y = 2 e x + 1,0001·y = 2,0001 tem solução (1, 1). Troque o último número por 2, uma mudança de 0,005%. A solução passa a ser **(2, 0)**. São duas retas quase paralelas.

A [demonstração](/laboratorio/quanto-erro-cabe-na-conta) pesa o caminhão, vê a fórmula da escola perder uma raiz, soma números enormes para chegar a quase zero e mexe em duas retas quase paralelas.

## Passo a passo: proteger uma conta
1. Há subtração de números próximos? Marque.
2. Dá para reescrever? Multiplique pelo conjugado, use o produto das raízes, junte termos.
3. Há divisão por algo pequeno? Também aumenta.
4. Mude um pouco o dado e refaça. A resposta pulou?
5. Compare com um caso de resposta conhecida.

## Para fazer hoje
Meça a espessura de uma folha. Uma só, com régua, e depois 100 juntas. Qual das duas contas presta?

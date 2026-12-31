# As regras do jogo: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A cadeia percorrida de trás para a frente
O PyTorch, usado para treinar redes neurais, calcula derivadas sozinho. Enquanto o programa faz a conta, ele anota cada operação num grafo: as entradas são as folhas, e o resultado, a raiz. Depois, percorre o grafo da raiz até as folhas e multiplica as derivadas pelo caminho. É a regra da cadeia.

O tutorial mostra com 3a³ − b². As respostas que saem são 9a² para a letra a e −2b para a letra b: as mesmas que você acha com a tabela deste capítulo.

**Fonte:** tutorial do PyTorch, [autograd](https://docs.pytorch.org/tutorials/beginner/blitz/autograd_tutorial.html), em inglês.

## 2. Subiu o preço, caiu a venda
**Exemplo nosso.** Uma padaria subiu o preço do bolo em 10%, e a venda caiu 5%. A receita subiu 10%, 5% ou outra coisa?

É um produto, e as duas partes mudam. Pela regra, os 10% a mais e os 5% a menos se somam: perto de 5% a mais. A conta inteira dá 1,10 × 0,95 = 1,045: 4,5%. A diferença é o cantinho do retângulo. Quem olhou só o preço prometeu ao dono mais que o dobro do que veio.

## 3. Uma visita, sessenta consultas
**Exemplo nosso.** Num site, cada visita abre 4 telas. Cada tela faz 5 chamadas, e cada chamada, 3 consultas ao banco. São 4 × 5 × 3 = 60 consultas por visita.

Taxas em série se multiplicam, como as engrenagens. Tirar uma chamada de cada tela dá 4 × 4 × 3 = 48: um corte de 20%, sem encostar no banco.

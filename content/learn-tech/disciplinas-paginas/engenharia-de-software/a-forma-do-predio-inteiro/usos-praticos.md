# A forma do prédio inteiro: usos práticos

A fonte foi lida em 27/12/2026.

## 1. Um programa só, com paredes por dentro
A loja virtual da Shopify é um programa enorme, com mais de dez anos e mais de mil pessoas mexendo. Em 2016, mudar uma parte quebrava outra, sem ligação aparente. A saída óbvia seria dividir em serviços. Eles pesaram o custo, com rede no meio, mais entregas e mais máquinas, e **ficaram com um programa só**.

O que mudou foi por dentro. Umas **6.000** classes foram separadas, à mão, por assunto do negócio, e uma ferramenta mede quem atravessa a parede. Contam também o que doeu: a mudança de pastas foi um pedido único e gigante, e parte do histórico dos arquivos se perdeu.

**Fonte:** [Shopify, desmontar o monolito](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity), em inglês, de 2019

## 2. A cena que decidiu
**Exemplo nosso.** Uma feira discutia havia um mês se o sistema seria "na nuvem ou no computador". Escreveram uma cena: "sem internet por duas horas, no sábado, a venda continua". Uma das formas perdeu na hora. A outra precisou guardar as vendas e mandar depois.

## 3. O relatório que virou coluna
**Exemplo nosso.** O financeiro lia direto a tabela de pedidos de outra equipe. Mudaram "valor" para "valor sem frete", e o relatório errou por dois meses. Agora ele pede os dados por uma porta com dono, e a mudança avisa antes.

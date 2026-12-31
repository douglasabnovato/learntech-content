# Se eu mudar isto, o que quebra?: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A lista de ingredientes de um programa
Um programa de hoje leva dentro dezenas de outros. A agência de segurança digital dos Estados Unidos, a CISA, promove um inventário deles: a **SBOM**, uma lista de componentes, com listas dentro de listas, como os ingredientes de um rótulo.

É o rastro deste capítulo aplicado ao que veio de fora. No dia em que aparece um defeito grave numa biblioteca, a pergunta é "nós usamos isto, e onde?". Quem tem a lista procura nela. Quem não tem abre sistema por sistema.

**Fonte:** [CISA, a lista de materiais do software](https://www.cisa.gov/sbom), em inglês. O exemplo da pergunta é nosso.

## 2. O número no nome do teste
**Exemplo nosso.** Uma equipe pôs o número do pedido no nome de cada teste. Um programa de vinte linhas lia os nomes toda noite e listava os pedidos sem teste. Na primeira noite, eram 31. Ninguém precisou de planilha, e a lista nunca ficou velha.

## 3. O conserto que voltou a quebrar
**Exemplo nosso.** Num sábado, alguém corrigiu o cálculo do frete direto no servidor. Na terça, a entrega nova apagou o conserto, e o erro voltou. Passaram a comparar o servidor com a última entrega antes de cada publicação. A diferença agora aparece antes, e não depois.

# Onde isso roda?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Quantas horas cabem em 99%?
O livro de operação do Google traz uma tabela pronta. Funcionar 99% do tempo permite 7,2 horas de parada por mês. Com 99,9%, são 43,2 minutos.

**O que fazer:** quando alguém prometer uma porcentagem, traduza em horas por mês. Depois, multiplique as partes por onde a tarefa passa: três de 99% em fila dão cerca de 97%.

**Fonte:** [Google SRE, tabela de disponibilidade (em inglês)](https://sre.google/sre-book/availability-table/)
## 2. O teste parecido com a vida real
O texto dos Doze Fatores pede que o ambiente de quem programa e o de quem usa sejam o mais parecidos possível. Um serviço diferente em cada lado faz o código passar no teste e falhar no uso.

**O que fazer:** desenhe os dois ambientes, um ao lado do outro. Marque cada diferença: versão do banco, serviço que falta, máquina menor. Comece por igualar o banco.

**Fonte:** [Doze Fatores, paridade entre ambientes](https://12factor.net/pt_br/dev-prod-parity)
## 3. O desenho que caiu junto
**Exemplo nosso, inventado:** o servidor parou, e o desenho com os nomes das máquinas estava numa página dentro dele. A equipe levou quarenta minutos só para lembrar a quem ligar.

**O que fazer:** guarde uma cópia do desenho e dos telefones fora do sistema, em papel ou em outro serviço. Não escreva senhas nela.

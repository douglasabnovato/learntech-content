# Classes: quem sabe e quem faz: usos práticos

A fonte foi lida em 26/12/2026.

## 1. Três caixas num quadro branco
Martin Fowler descreve um uso leve da UML, a linguagem desses desenhos: o esboço. Um grupo desenha só as partes que importam, para conversar sobre um código que vai escrever ou para explicar um que já existe.

Não precisa mostrar todas as classes nem seguir cada regra do desenho. O objetivo é se entender. Uma conversa de dez minutos diante de três caixas pode poupar horas de código no caminho errado.

**Fonte:** [Martin Fowler, UML como esboço, em inglês](https://martinfowler.com/bliki/UmlAsSketch.html)

## 2. O preço no carrinho e o preço no pedido
**Exemplo nosso.** Numa loja virtual, um caderno custa R$ 20. A pessoa põe no carrinho hoje e volta daqui a uma semana, com o caderno a R$ 22.

O carrinho **calcula**: mostra R$ 22, o preço do dia. O pedido fechado **guarda**: quem comprou por R$ 20 verá R$ 20 para sempre. Se o pedido também calculasse, a nota de ontem mudaria sozinha, e o relatório do mês não fecharia nunca.

## 3. O salário de março
**Exemplo nosso.** O salário sobe de R$ 2.000 para R$ 2.200 em abril. Alguém abre a folha de março para conferir.

Se a folha guarda o valor pago, aparece R$ 2.000, o que aconteceu. Se ela busca o salário no cadastro, aparece R$ 2.200, e a pessoa parece ter recebido a menos. Todo documento do que já aconteceu precisa guardar os seus próprios números.

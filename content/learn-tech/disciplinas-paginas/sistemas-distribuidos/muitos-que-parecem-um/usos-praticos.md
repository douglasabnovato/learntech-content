# Muitos que parecem um: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A regra que liga e desliga cópias sozinha
O Kubernetes, que cuida de programas em muitas máquinas, tem um ajuste automático. A cada **15 segundos**, ele mede o uso e faz uma conta: cópias de agora × uso medido ÷ uso desejado, arredondando para cima. Com 3 cópias a 90% e o alvo em 60%, são 4,5: ele pede 5.

E a gangorra do capítulo? Há dois freios de fábrica. Se a diferença é de até **10%**, ele não mexe. E, para desligar cópias, considera o maior pedido dos últimos **5 minutos**. Assim, uma queda de uso passageira não derruba ninguém.

**Fonte:** [Kubernetes, ajuste automático de cópias](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/), em inglês

## 2. O relatório que atravessava a rede
**Exemplo nosso.** Um programa baixava 2 milhões de linhas para somar uma coluna. Levava vinte minutos. A soma passou a ser feita no banco, e só o total viaja. É levar o programa até o dado, com uma linha de SQL.

## 3. O sistema que não precisava ser distribuído
**Exemplo nosso.** Uma associação de bairro queria "servidores em três cidades" para 200 sócios. Listaram o que estava longe por natureza: nada. Ficou um computador só, com cópia de segurança em outro lugar, e ninguém sentiu falta do resto.

# A vez de cada programa: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A página que não responde ao clique
Um site filtra dez mil produtos quando a pessoa digita. Entre uma letra e outra, a página parece morta.

Numa página, quase todo o JavaScript corre numa fila só, e a tela usa a mesma fila. A documentação do Chrome chama de tarefa longa a que passa de **50 milissegundos**: enquanto ela roda, o navegador não atende o clique. A saída é a mesma do capítulo, revezar. O programa filtra um pedaço, devolve a vez e continua depois. O filtro inteiro pode até demorar um pouco mais, mas a página responde.

**Fonte:** [web.dev, dividir tarefas longas, em inglês](https://web.dev/articles/optimize-long-tasks)

## 2. Um limite para cada contêiner
Dois serviços moram no mesmo servidor. Um deles tem um defeito, gasta todo o processador, e o outro para junto.

O Docker deixa dizer quanto cada um pode usar. Num servidor com dois processadores, `--cpus="1.5"` dá ao contêiner no máximo um e meio. Para a memória existe um limite também, e ele importa mais: quando a memória do servidor acaba, o Linux começa a encerrar programas, e pode escolher o errado.

**Fonte:** [Docker, limites de processador e de memória, em inglês](https://docs.docker.com/engine/containers/resource_constraints/)

## 3. O relatório das onze da manhã
**Exemplo nosso.** Uma loja de material de construção fecha o relatório do mês às onze, com o balcão cheio. O caixa demora a abrir cada venda.

O relatório é trabalho em lote: ninguém espera por ele na frente da tela. A loja passou a rodá-lo às três da manhã, e o gerente o encontra pronto ao chegar. Nenhuma máquina nova foi comprada. A pergunta que resolveu foi: quem está esperando por isto agora?

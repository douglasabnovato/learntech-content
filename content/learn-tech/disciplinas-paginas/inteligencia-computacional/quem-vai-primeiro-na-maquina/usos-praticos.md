# Quem vai primeiro na máquina: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Os testes divididos pelo relógio
Num projeto grande, os testes automáticos rodam em várias máquinas ao mesmo tempo, e o resultado só sai quando a **última** acaba. Dividir pelo número de arquivos deixa uma máquina com os lentos.

O CircleCI, um serviço que roda testes, guarda quanto cada um demorou e pode usar isso para dividir a próxima execução do modo mais parelho que conseguir. Na primeira vez, ainda não há medida nenhuma. E quem não pede a divisão por tempo recebe a divisão por nome, em ordem alfabética. É a nota deste capítulo, a hora em que tudo acaba, com a duração tirada do passado.

**Fonte:** [CircleCI, testes em paralelo](https://circleci.com/docs/guides/optimize/parallelism-faster-jobs/), em inglês. A comparação é nossa.

## 2. A tinta que mandava na fila
**Exemplo nosso.** Uma gráfica ordenava por prazo e, mesmo assim, atrasava. A pessoa que operava a máquina mostrou o motivo: cada troca de cor pedia 40 minutos de limpeza, e a fila trocava de cor nove vezes por dia. Juntaram as cores iguais dentro de cada manhã. Passaram a ser quatro trocas.

## 3. Quem fica de fora hoje
**Exemplo nosso.** Uma equipe de suporte não dava conta de tudo no prazo e atrasava um pouco cada cliente. Trocaram de nota: menos clientes atrasados. Quando o dia não fecha, o chamado mais longo sai da fila, e alguém liga **antes** do prazo para combinar outra data. As reclamações caíram, com o mesmo número de pessoas.

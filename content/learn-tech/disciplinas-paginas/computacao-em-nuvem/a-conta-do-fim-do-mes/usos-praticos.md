# A conta do fim do mês: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Dois minutos de aviso
A Amazon vende a capacidade que sobra e pode tomá-la de volta. Quando toma, avisa com dois minutos. A página indica essas máquinas para análise de dados, trabalhos em lote e tarefas opcionais.

**O que fazer:** faça o programa guardar o andamento de tempos em tempos e saber continuar de onde parou. Só depois use a máquina de sobra.

**Fonte:** [AWS, instâncias Spot](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html)
## 2. Desligada, e na conta
No Azure, a máquina desligada por dentro do sistema continua reservada, e continua cobrando. Para a cobrança dela parar, é preciso soltá-la, e o estado passa a ser *Deallocated*. Mesmo assim, disco e rede seguem na conta.

**O que fazer:** depois de desligar, confira o estado no painel. No dia seguinte, confira a fatura.

**Fonte:** [Microsoft, estados e cobrança das máquinas](https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing)
## 3. A assinatura do aplicativo
**Exemplo nosso:** alguém assinou um aplicativo de exercícios em janeiro, usou duas semanas e pagou até dezembro. O valor era pequeno, e por isso passou.

**O que fazer:** uma vez por mês, leia a fatura inteira, e não só o total. Para cada linha, pergunte quem usa.

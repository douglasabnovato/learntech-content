# O minuto em que abre a venda: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Entre quatro e doze
A documentação da Amazon dá o exemplo de um grupo com no mínimo quatro máquinas, seis desejadas e no máximo doze. O serviço mexe na quantidade só dentro desses limites. Também troca a máquina que deixou de responder.

**O que fazer:** escolha os dois limites por motivos diferentes. O mínimo sai do que não pode parar. O máximo, do que você pode pagar e do que o banco aguenta.

**Fonte:** [AWS, o que é o Auto Scaling do EC2](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html)
## 2. Marcado para quarta de manhã
O mesmo serviço aceita ações com hora marcada. O exemplo da página é de um site que enche no meio da semana: uma ação aumenta na quarta de manhã, e outra diminui na sexta à noite. A página avisa que a ação pode atrasar até dois minutos.

**O que fazer:** olhe o calendário do seu serviço e marque as horas cheias conhecidas. Dê folga para o atraso e para o tempo de ligar.

**Fonte:** [AWS, escala com hora marcada](https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html)
## 3. A padaria às seis da tarde
**Exemplo nosso:** a fila do pão cresce às seis. A padaria não espera a fila para chamar gente: às dez para as seis, já há três no balcão. Às sete, volta a ser um.

**O que fazer:** ponha na agenda a hora de reforçar e a hora de voltar ao normal. A segunda é a que mais se esquece.

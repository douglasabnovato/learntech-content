# Enquanto todos dormem: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Marque fora da hora cheia
O GitHub avisa que as tarefas agendadas podem atrasar, e algumas até se perder, quando há muita gente usando. O começo de cada hora é um desses momentos.

**O que fazer:** marque a sua para um minuto qualquer, como 17. E não dependa só dela: tenha um aviso para o dia em que ela não rodar.

**Fonte:** [GitHub, eventos que iniciam tarefas (em inglês)](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
## 2. O computador estava desligado
Nos agendamentos do systemd, a opção `Persistent=true`, que só vale para horários marcados com `OnCalendar=`, grava em disco quando a tarefa rodou por último. Se a hora passou com o agendamento parado, ela roda assim que ele volta.

**O que fazer:** numa máquina que fica desligada à noite, use essa opção na cópia de segurança. Prefira isso a torcer para alguém lembrar de deixá-la ligada.

**Fonte:** [systemd.timer(5), manual do Linux (em inglês)](https://man7.org/linux/man-pages/man5/systemd.timer.5.html)
## 3. O dia de abrir a cópia
**Exemplo nosso, inventado:** toda primeira segunda-feira, a secretaria escolhe um documento ao acaso e o recupera da cópia. Na terceira vez, o arquivo veio vazio. O defeito tinha uma semana, e não um ano.

**O que fazer:** ponha na agenda um dia para recuperar um arquivo. Anote quanto tempo levou: é o tempo que você vai esperar no dia ruim.

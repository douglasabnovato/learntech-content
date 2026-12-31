# Um programa, muitos processos: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Primeiro o aviso, depois a força
O comando `docker stop` manda SIGTERM ao processo principal do contêiner. Ele espera um prazo e, se o processo continua vivo, manda SIGKILL, que não pode ser tratado.

**O que fazer:** no seu serviço, trate o SIGTERM: pare de aceitar pedidos, termine os que já começaram e saia. Meça quanto isso leva e confira se cabe no prazo.

**Fonte:** [Docker, parar um contêiner (em inglês)](https://docs.docker.com/reference/cli/docker/container/stop/)
## 2. No Node.js, linha para conta, não para espera
Em outras linguagens, as linhas também servem para esperar. O Node já espera sem elas: o manual diz que as linhas extras, os *workers*, servem para contas pesadas. Para esperar disco e rede, o jeito comum da plataforma é mais eficiente.

**O que fazer:** antes de criar uma linha, veja o que está lento. Se é conta, leve a conta para um *worker*. Se é espera, use as operações assíncronas que já existem.

**Fonte:** [Node.js, worker threads (em inglês)](https://nodejs.org/api/worker_threads.html)
## 3. Fechar a janela não fechou
**Exemplo nosso, inventado:** o cadastro dizia “arquivo em uso”, mas ninguém o tinha aberto. A lista de processos mostrou um cadastro sem janela, preso desde a véspera à espera da impressora.

**O que fazer:** diante de “em uso”, procure o processo pelo nome antes de reiniciar a máquina. Peça para encerrar e só force se ele não obedecer.

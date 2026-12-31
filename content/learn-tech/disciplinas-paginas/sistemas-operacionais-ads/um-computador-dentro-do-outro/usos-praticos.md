# Um computador dentro do outro: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O que morre com o contêiner
O que um programa grava dentro do contêiner não fica quando o contêiner é destruído. Para guardar, a documentação do Docker mostra os volumes, que moram fora dele.

**O que fazer:** antes de subir um banco em contêiner, destrua-o de propósito, com dados de teste, e crie outro. Se os dados sumirem, falta o volume.

**Fonte:** [Docker, onde guardar os dados (em inglês)](https://docs.docker.com/engine/storage/)
## 2. Sem licença não é livre
O site Choose a License, feito pelo GitHub, explica: se um programa não traz licença, em geral você não tem permissão para usar, mudar nem repassar. Poder ver o código não muda isso.

**O que fazer:** achou um código bom sem licença? Peça ao autor que ponha uma. No seu projeto, escolha a licença no primeiro dia.

**Fonte:** [Choose a License, sem licença (em inglês)](https://choosealicense.com/no-permission/)
## 3. O ponto de volta da aula
**Exemplo nosso, inventado:** na aula de partições, cada aluno apagou o disco da sua máquina virtual e não conseguiu ligá-la. A professora voltou todas ao instantâneo do começo da aula, e a turma tentou de novo.

**O que fazer:** tire o instantâneo antes do exercício perigoso, com nome e data. Voltar a ele apaga o que veio depois: copie antes o que quiser guardar. Depois da aula, apague os antigos pelo programa da máquina virtual, e nunca pelo arquivo.

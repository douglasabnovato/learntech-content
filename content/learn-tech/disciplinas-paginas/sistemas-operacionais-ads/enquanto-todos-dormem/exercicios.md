# Enquanto todos dormem: exercícios resolvidos

O cenário é a cópia de segurança da associação, feita de madrugada por um script. No cron, os campos são minuto, hora, dia do mês, mês e dia da semana.

## Ler e escrever a hora marcada

### 1. Um dia por mês
**Enunciado.** A regra é `0 8 1 * *`. Quando a tarefa roda?

**Resolução.** Minuto 0, hora 8, dia 1, qualquer mês, qualquer dia da semana.

**Resposta:** **às 8h do dia 1º de todo mês**.

### 2. De 20 em 20
**Enunciado.** Escreva a regra: a cada 20 minutos, das 6h às 11h59, aos sábados e domingos.

**Resolução.** O passo vem depois do asterisco: `*/20`. A hora é uma faixa, `6-11`. Os dois dias vão separados por vírgula: `6,0`.

**Resposta:** **a regra é `*/20 6-11 * * 6,0`**.

### 3. Só na terça, dia 22
**Enunciado.** Com o dia 22 e a terça na mesma regra, a tarefa roda também nos outros dias 22 e nas outras terças. Como fazer rodar só na terça-feira dia 22?

**Resolução.** Quando os dois campos estão preenchidos, basta um bater. Deixe só um na regra e confira o outro no script.

**Resposta:** **use `15 8 22 * *` e, no script, saia se `date +%u` não for 2**.

## O script que engana

### 4. Nome vazio
**Enunciado.** O script tem `if [ $nome = "ata" ]`, sem aspas em volta de `$nome`. Por que ele quebra quando o nome está vazio?

**Resolução.** O shell troca a variável pelo valor antes de comparar. Sem nada, sobra `[ = "ata" ]`.

**Resposta:** **porque o lado esquerdo desaparece; escreva `"$nome"`, com aspas**.

### 5. O fim que esconde
**Enunciado.** O `tar` falhou no meio do script, que não usa `set -e`. A última linha é `echo "fim"`. Com que número o script sai?

**Resolução.** O número de saída é o do último comando. O `echo` deu certo.

**Resposta:** **com 0: o erro do `tar` ficou escondido**.

### 6. Funciona no terminal
**Enunciado.** O script funciona quando a técnica o chama no terminal e falha quando o cron o chama. O que olhar primeiro?

**Resolução.** O cron roda em outra pasta e com menos variáveis do que o terminal.

**Resposta:** **os caminhos relativos e o `PATH`; depois, o registro de erros**.

## Decidir com cuidado

### 7. Um em cima do outro
**Enunciado.** O script demora 20 minutos e está marcado para rodar de 10 em 10. O que acontece, e como evitar?

**Resolução.** Aos 10 minutos, o primeiro ainda não terminou, e o segundo começa.

**Resposta:** **dois rodam ao mesmo tempo; o `flock -n` faz o segundo desistir**.

### 8. No mesmo disco
**Enunciado.** A cópia de segurança fica no mesmo disco dos documentos. De que ela protege, e de que não protege?

**Resolução.** O script guarda só a última cópia. Se um arquivo some e alguém percebe logo, a cópia está ali. Se o disco some, somem os dois.

**Resposta:** **protege de apagar por engano, se perceberem antes da próxima cópia; não protege de disco quebrado, roubo nem incêndio**.

### 9. Onde fica a senha
**Enunciado.** O script precisa de uma senha para mandar a cópia a outro servidor. Onde guardá-la?

**Resolução.** Quem lê o script ou o repositório lê tudo o que está escrito nele.

**Resposta:** **fora do script e do repositório, num arquivo que só a conta do serviço leia, ou num cofre de senhas**.

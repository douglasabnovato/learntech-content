# Quem pode o quê: exercícios resolvidos

Escreva em palavras quem pode o quê. Só depois passe para os números.

## Ler as nove letras

### 1. Em número
**Enunciado.** Escreva em número a permissão `rwxr-x--x`, uma trinca de cada vez.

**Resolução.** Dono 7, grupo 5 e outros 1: **751**.

### 2. Em letras
**Enunciado.** Escreva em letras a permissão 764, uma trinca de cada vez.

**Resolução.** Dono `rwx`, grupo `rw-` e outros `r--`: `rwxrw-r--`.

### 3. O 777
**Enunciado.** O que ele permite a um desconhecido com conta no computador?

**Resolução.** Tudo: ler, mudar e rodar. Numa pasta, apagar o que é dos outros. Há uma exceção: pastas como `/tmp` são 1777. O 1 da frente só deixa apagar quem é dono do arquivo ou da pasta.

## A pasta e o arquivo

### 4. Apagar
**Enunciado.** O arquivo é 444, só leitura. A pasta é 755 e é sua. Você consegue apagar o arquivo?

**Resolução.** **Sim.** Apagar mexe na pasta, e nela você grava. O `rm` só pergunta antes.

### 5. A minha pasta
**Enunciado.** A pasta `fotos` é da Ana, mas fica dentro de `/srv/clube`, que é de outra pessoa e está com 755. A Ana consegue trocar o nome dela?

**Resolução.** Não. Trocar o nome mexe em `/srv/clube`, e nela a Ana não grava. Dentro de `fotos`, ela manda; em volta, não.

## Mudar e nascer

### 6. Some e tire
**Enunciado.** Um arquivo está com 640. Depois de `chmod g+w,o+r`, fica com quanto?

**Resolução.** Grupo: 4 + 2 = 6. Outros: 4. Fica **664**.

### 7. A umask
**Enunciado.** Com a umask 027, com que permissões nascem um arquivo e uma pasta?

**Resolução.** **640 e 750**: ela tira a gravação do grupo e tudo dos outros.

### 8. Sem o x
**Enunciado.** Um roteiro `copia.sh` está com 644. `./copia.sh` dá "permissão negada", mas `bash copia.sh` funciona. Por quê?

**Resolução.** No segundo caso, quem roda é o `bash`, e ele só precisa **ler** o arquivo. Para rodar direto, falta o `x`: `chmod u+x copia.sh`.

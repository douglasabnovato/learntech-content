# Contar com dois dedos: exercícios resolvidos

Em qualquer base, passou do último algarismo, volta a 0 e vai 1 para a esquerda. Cada casa vale a base vezes a casa da direita.

## Trocar de base

### 1. Dois dedos em pé
**Enunciado.** Com cada dedo valendo o dobro do anterior, estão em pé o polegar, que vale 1, e o anelar, que vale 8. Que número é?

**Resolução.** Some os dedos em pé: 8 + 1 = 9. Em binário, os dedos do 4 e do 2 ficam em 0.

**Resposta:** é o **9**, que em binário se escreve `1001`.

### 2. Cem em base oito
**Enunciado.** Escreva o número 100 em base 8 e confira o resultado voltando para a base 10.

**Resolução.** Divida e guarde os restos: 100 ÷ 8 dá 12, resto 4; 12 ÷ 8 dá 1, resto 4; 1 ÷ 8 dá 0, resto 1. Para conferir: 1 × 64 + 4 × 8 + 4 = 100.

**Resposta:** fica **`144`** em base 8, e a volta dá 100.

### 3. Que base é esta?
**Enunciado.** Alguém escreveu `10111` num papel, sem dizer mais nada. Em que bases esse número pode estar?

**Resolução.** Ele só usa os algarismos 0 e 1. Toda base a partir de 2 tem esses dois.

**Resposta:** **em qualquer base de 2 para cima**. Por isso se escreve a base, ou um sinal, como o `0x` do hexadecimal.

### 4. O identificador de 128 bits
**Enunciado.** Um identificador do tipo UUID tem [128 bits](https://www.rfc-editor.org/rfc/rfc9562.txt). Quantos algarismos hexadecimais ele ocupa?

**Resolução.** Cada algarismo hexadecimal vale 4 bits, porque 16 é 2 × 2 × 2 × 2. Divida: 128 ÷ 4.

**Resposta:** ocupa **32 algarismos**. Os tracinhos entre eles só ajudam a ler.

## Contar, somar e tirar

### 5. O maior de três algarismos
**Enunciado.** Qual é o maior número de três algarismos em base 6? Quanto ele vale em base 10?

**Resolução.** Em base 6, o maior algarismo é o 5. As posições valem 36, 6 e 1: 5 × 36 + 5 × 6 + 5 = 215.

**Resposta:** é o **555**, que vale **215**. O seguinte é o 1000 de base 6, que vale 216.

### 6. Soma em octal
**Enunciado.** Os números 45 e 36 estão em base 8. Quanto dá a soma deles, também em base 8?

**Resolução.** 5 + 6 = 11: passou de 7, fica 3 e vai 1. 4 + 3 + 1 = 8: fica 0 e vai 1. Para conferir em base 10: 37 + 30 = 67, e `103` vale 64 + 3 = 67.

**Resposta:** a soma é **`103`** em base 8, que vale 67.

### 7. Voltar no relógio
**Enunciado.** Faltam 10:05 para acabar o jogo. Quanto vai faltar daqui a 3 minutos e 20 segundos?

**Resolução.** Faça 10:05 menos 3:20. De 5 não dá para tirar 20. Peça um minuto, que vale 60 segundos: 65 − 20 = 45. Nos minutos, ficou 9 − 3 = 6.

**Resposta:** vai faltar **6:45**. O empréstimo vale 60, e não 10.

### 8. Tirar em hexadecimal
**Enunciado.** Faça `C52` menos `9`, em hexadecimal, pedindo emprestado quando precisar.

**Resolução.** De 2 não dá para tirar 9. Peça uma base inteira, que vale 16: 16 + 2 − 9 = 9. O 5 emprestou 1 e virou 4.

**Resposta:** o resultado é **`C49`**. O C nem precisou mudar.

## Sem engano

### 9. A senha em Base64
**Enunciado.** Um colega guardou as senhas dos usuários "em Base64, por segurança". O que você diz a ele?

**Resolução.** Base64 troca 3 bytes por 4 caracteres, seguindo uma lista pública. Qualquer pessoa desfaz, sem senha nenhuma.

**Resposta:** que Base64 é outra forma de **escrever, e não de esconder**. Senha se guarda com uma função própria para isso, que não tem volta.

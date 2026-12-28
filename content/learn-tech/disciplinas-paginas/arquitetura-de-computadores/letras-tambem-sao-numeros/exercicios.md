# Letras também são números: exercícios resolvidos

No UTF-8, cada caractere ocupa de 1 a 4 bytes. O começo do primeiro byte diz quantos são, e todo byte de continuação começa com `10`.

## Montar e ler bytes

### 1. Quatro sinais comuns
**Enunciado.** Quantos bytes ocupa o texto "gol!", com o ponto de exclamação, em UTF-8?

**Resolução.** As três letras e o ponto de exclamação têm número menor que 128. Cada um deles cabe em 1 byte.

**Resposta:** ocupa **4 bytes**, um para cada caractere.

### 2. O é em dois bytes
**Enunciado.** A letra é tem o número 233, que em binário é `11101001`. Monte os dois bytes dela em UTF-8.

**Resolução.** A forma de 2 bytes tem 11 lugares. Complete: `00011101001`. Corte em 5 e 6: `00011` e `101001`. Ponha os começos `110` e `10`: `11000011 10101001`.

**Resposta:** são os bytes **`C3 A9`**, em hexadecimal.

### 3. Um byte que começa com 10
**Enunciado.** Um programa caiu no meio de um texto em UTF-8 e leu um byte que começa com `10`. Que byte é esse?

**Resolução.** Os começos de caractere são `0`, `110`, `1110` e `11110`. O `10` só aparece do segundo byte em diante.

**Resposta:** é uma **continuação**. Basta voltar até um byte que não comece com `10` para achar o início do caractere.

## Texto ou número?

### 4. Sete mais um
**Enunciado.** O que dá `'7' + 1` em JavaScript, com o 7 entre aspas? Como fazer dar 8?

**Resolução.** O 7 entre aspas é texto. Com um texto de um dos lados, o `+` cola em vez de somar. Troque antes: `Number('7') + 1`.

**Resposta:** dá **`'71'`**. Com `Number`, dá 8.

### 5. O número da camisa
**Enunciado.** O sistema de um time de futebol guarda o número da camisa como texto. O que quebra, e o que deveria mesmo ser texto?

**Resolução.** Como texto, a ordem vira 1, 10, 11, 2, e "07" fica diferente de "7". Já o CEP e o telefone ninguém soma, e o zero da frente deles importa.

**Resposta:** quebra **a ordem e a comparação**. A camisa se guarda como número; o CEP e o telefone, como texto.

## Medir tamanhos

### 6. Bits e bytes
**Enunciado.** Quantos bits há em 1 kB, com o quilo valendo mil? E em 256 bytes?

**Resolução.** Um byte são 8 bits. Multiplique: 1.000 × 8 e 256 × 8.

**Resposta:** são **8.000 bits** no primeiro e **2.048 bits** no segundo.

### 7. Uma foto sem comprimir
**Enunciado.** Uma foto tem 4.000 por 3.000 pontos, com 3 bytes em cada ponto. Quanto ela ocupa sem comprimir?

**Resolução.** Conte os pontos: 4.000 × 3.000 = 12 milhões. Vezes 3 bytes: 36 milhões.

**Resposta:** ocupa **36 MB**. O arquivo costuma ser menor porque a imagem é comprimida.

### 8. Baixar 900 MB
**Enunciado.** Uma conexão é de 100 Mb/s, com b minúsculo. Quanto tempo leva, no melhor caso, para baixar 900 MB?

**Resolução.** O b minúsculo é bit. Divida por 8: 100 ÷ 8 = 12,5 MB por segundo. Depois, 900 ÷ 12,5 = 72.

**Resposta:** leva **72 segundos**, e não 9.

### 9. Tera e tebi
**Enunciado.** O que é maior, 1 TB ou 1 TiB? De quanto é a diferença, mais ou menos?

**Resolução.** 1 TB são 1.000.000.000.000 bytes. 1 TiB são 1.099.511.627.776, que é o 1 dobrado 40 vezes.

**Resposta:** o **TiB** é maior, em quase 10%.

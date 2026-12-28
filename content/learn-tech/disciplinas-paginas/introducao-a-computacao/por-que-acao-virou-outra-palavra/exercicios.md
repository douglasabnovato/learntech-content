# Por que "ação" virou "aÃ§Ã£o": exercícios resolvidos

Nos de conta, escreva os bytes de cada letra antes de somar.

## Contar bytes

### 1. Pão
**Enunciado.** Quantos bytes tem a palavra "pão", guardada em UTF-8?

**Resolução.** O p ocupa 1 byte, o ã ocupa 2 e o o ocupa 1: **4**.

### 2. Computador
**Enunciado.** E a palavra "computador", guardada em UTF-8, tem quantos bytes?

**Resolução.** Nenhuma letra tem acento, e cada uma ocupa 1 byte: **10**.

### 3. C3 A3 na tabela errada
**Enunciado.** Os bytes `C3 A3` lidos como Latin-1. O que aparece?

**Resolução.** `Ã£`. Cada byte virou uma letra: C3 é Ã, e A3 é £.

## O erro escondido

### 4. Sem acento, abre certo
**Enunciado.** Um arquivo só com letras sem acento abre certo nas duas tabelas. Por quê?

**Resolução.** De 0 a 127, as duas são iguais. O erro fica escondido até o primeiro "ã".

### 5. Um campo de 160 bytes
**Enunciado.** Um campo de 160 bytes, só com "ã" em UTF-8. Quantos cabem?

**Resolução.** **80**. Cada "ã" gasta 2 bytes, e 160 ÷ 2 = 80.

### 6. Mil bytes, mil letras?
**Enunciado.** Um arquivo de 1.000 bytes tem 1.000 letras?

**Resolução.** No máximo. Com acentos, há menos letras que bytes.

## Consertar e combinar

### 7. Todo ã virou losango
**Enunciado.** Todo "ã" virou "�", e o arquivo foi salvo. Dá para recuperar?

**Resolução.** Não pelos bytes: todas as letras perdidas viraram o mesmo símbolo. Só pela cópia ou pelo sentido.

### 8. Uma tabela só nossa
**Enunciado.** "Vamos usar uma tabela só nossa, mais compacta." O que responder?

**Resolução.** Todo programa do mundo leria errado. O combinado vale por ser de todos.

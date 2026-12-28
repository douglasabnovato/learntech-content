# O objeto que sabe dizer não: exercícios resolvidos

Em cada caso, procure a promessa que a classe faz e a porta por onde ela é quebrada.

## A conta e o limite

### 1. O saque
**Enunciado.** Uma conta tem saldo 0 e limite 400. O programa da época fazia `saldo - valor`, sem conferir. Dava para sacar 1.000?

**Resolução.** Deixava: `saldo - valor`, sem perguntar nada. O saldo ia a −1.000, e o "saldo total", a −600.

### 2. Até quanto?
**Enunciado.** Com a regra certa, saldo 150 e limite 400, qual é o maior saque?

**Resolução.** 150 + 400 = **550**. Com 550,01, recusa.

### 3. Por que centavos?
**Enunciado.** A nossa `Conta` guarda o limite como 40000, e não como 400.00. Por quê?

**Resolução.** Números com casas não guardam todo valor exato: `0.1 + 0.2` dá `0.30000000000000004`. Em centavos, a conta é de inteiros.

## Quem cuida do dado

### 4. A filha esquecida
**Enunciado.** Alguém escreve `Perecivel` sem chamar `super.vender`, e só confere a validade. O que acontece ao vender?

**Resolução.** Nada é recusado por falta de estoque, e nada é baixado. A venda some. A filha acrescenta uma regra; quem baixa o estoque é a mãe.

### 5. Qual porta?
**Enunciado.** Uma classe tem `#saldo` privado e um `set saldo(v) { this.#saldo = v }`. O que o `#` protege?

**Resolução.** Nada. A porta da frente está aberta.

## Ache o defeito

### 6. Iguais
**Enunciado.** Este programa imprime três números em ordem crescente e tem um `if` para cada ordem, sempre com `<`. O que ele mostra para 2, 2 e 5?

**Resolução.** Nada: nenhum `if` aceita iguais. Além disso, os que funcionam escrevem do maior para o menor, o contrário do pedido. Ordenar a lista resolve os dois.

### 7. Ao contrário
**Enunciado.** Um programa inverte os algarismos com `while ($n > 1) { echo $n % 10; $n = intdiv($n, 10); }`. Dá certo com 4827. E com 100?

**Resolução.** Escreve `00` e para, porque o último `1` não é maior que 1. O 1 da frente se perde. O certo é repetir enquanto for maior que **zero**.

### 8. A venda pela metade
**Enunciado.** Num método, a linha que soma os vendidos vem antes da que confere o estoque. O que acontece numa venda recusada?

**Resolução.** Os vendidos sobem, e o estoque não desce. O objeto fica com uma mentira dentro. Perguntas primeiro.

# Eliminar sem se queimar

Duas contas simples: 0,0001x + y = 1 e x + y = 2. A solução é quase (1, 1). Um programa correto, com 3 algarismos, responde (0, 1). Não há defeito nele. Ele dividiu pelo número errado, e bastava trocar duas linhas de lugar.

**Antes de começar:** resolver um sistema de duas letras somando e subtraindo linhas, e a máquina de 3 algarismos, do [capítulo 1](/disciplinas/calculo-numerico/o-computador-arredonda). Uma matriz se escreve `[1 2; 3 4]`: o ponto e vírgula separa as linhas.

## A ideia central: o pivô grande protege
A **eliminação de Gauss** zera embaixo da diagonal e depois sobe, substituindo. Cada linha recebe um múltiplo da linha do pivô. O número usado é o **multiplicador**: casa a zerar ÷ pivô.

Pivô pequeno dá multiplicador enorme, e ele **aumenta o arredondamento**.

## Exemplo completo: com 3 algarismos
**Sem trocar.** O multiplicador é 1 ÷ 0,0001 = 10.000. A segunda linha vira (1 − 10.000)y = 2 − 10.000. Com 3 algarismos, os dois lados dão −10.000: y = 1. Voltando: 0,0001x = 1 − 1 = 0. **x = 0.** O 2 da conta original sumiu.

**Trocando as linhas.** O multiplicador é 0,0001. A segunda vira 1·y = 1, e x = 2 − 1 = **1**. Certo.

É o **pivoteamento parcial**: em cada coluna, use como pivô o **maior** número, sem o sinal, da diagonal para baixo. Todo multiplicador fica entre −1 e 1. No **total**, procura-se na matriz inteira: é mais seguro, mais caro, e pouco usado.

Pivô zero obriga a troca. Pivô pequeno também deveria.

## LU: guarde o trabalho
A eliminação custa cerca de n³/3 multiplicações. E se vier **outro** lado direito, com a mesma matriz? Guarde os multiplicadores:

> A = L × U

**U** é o resultado da eliminação. **L** tem 1 na diagonal e os multiplicadores embaixo.

> `[2 1 1; 4 5 3; 6 9 8]` = `[1 0 0; 2 1 0; 3 2 1]` × `[2 1 1; 0 3 1; 0 0 3]`

Para resolver Ax = b com b = (4, 12, 23):

1. **Ly = b**, descendo: y = 4; 12 − 8 = 4; 23 − 12 − 8 = 3;
2. **Ux = y**, subindo: 1, 1, 1.

Cada lado novo custa só n². Com 1.000 letras, é a diferença entre 333 milhões e 1 milhão de multiplicações.

Com trocas de linha, fica **PA = LU**, em que P anota as trocas.

## Cholesky: quando é simétrica
Se A é simétrica e **positiva definida** (a conta xᵗAx dá positivo para todo x que não seja zero), basta uma matriz: A = G × Gᵗ. É a metade do trabalho, e não precisa de pivô. **Por quê?** O primeiro número da diagonal é positivo: é o valor de xᵗAx com x = (1, 0, …). Depois de eliminar a primeira coluna, o que sobra ainda é simétrico e positivo definido. Repita. E cada linha de G tem, somando os quadrados, o número da diagonal de A: nada pode crescer. Que o que sobra continua positivo definido fica aqui sem prova.

> `[4 2; 2 5]` = `[2 0; 1 2]` × `[2 1; 0 2]`

Se no caminho aparece a raiz de um número negativo, ou zero, ela não era positiva definida. É também o teste mais barato para isso. As matrizes dos mínimos quadrados, no [capítulo 9](/disciplinas/calculo-numerico/a-curva-que-passa-perto), são desse tipo, se as colunas são independentes.

A [demonstração](/laboratorio/eliminar-sem-se-queimar) elimina com 3 algarismos, repete com as linhas trocadas, guarda L e U para outro lado direito e parte uma matriz simétrica ao meio.

## Passo a passo: resolver um sistema
1. É simétrica e positiva definida? Cholesky.
2. Quase tudo é zero, e é enorme? Veja o [capítulo 7](/disciplinas/calculo-numerico/chutar-e-melhorar).
3. No geral: LU com pivoteamento parcial.
4. Vários lados direitos? Fatore **uma** vez.
5. Calcule o **resíduo**, b − Ax.
6. Resíduo pequeno não garante erro pequeno, se o problema é mal condicionado.
7. Não calcule a inversa para resolver.

## Para fazer hoje
Refaça o exemplo de abertura à mão, arredondando para 3 algarismos em cada conta. Depois troque as linhas.

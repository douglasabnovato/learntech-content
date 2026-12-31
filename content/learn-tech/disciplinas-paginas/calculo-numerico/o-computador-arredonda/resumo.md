# O computador arredonda

Some dez vezes 0,1 no computador. Dá 0,9999999999999999. Ele não está quebrado. Está fazendo o melhor que pode com um número de casas que acaba, numa base em que 0,1 não cabe. Quem sabe disso escreve programas que acertam. Quem não sabe procura o defeito no lugar errado.

**Antes de começar:** bases, em [Teoria dos Números](/disciplinas/teoria-dos-numeros/o-mesmo-numero-outras-roupas).

## A ideia central: a régua tem poucas marcas
Entre 0 e 1 há infinitos números. O computador guarda alguns. Todo o resto vira o **vizinho guardado mais próximo**. É o **arredondamento**, e ele acontece em cada conta.

**Inteiros** são exatos, até o limite. Com 32 bits e sinal, o maior é 2.147.483.647. Somar 1 dá a volta para o negativo em algumas linguagens, e em outras dá erro.

**Reais** usam **ponto flutuante**: sinal, algarismos e expoente, como 6,02 × 10²³. A quantidade de algarismos é fixa, e o ponto anda.

## Converter com vírgula
A parte inteira se divide por 2. A de depois da vírgula se **multiplica** por 2, e o inteiro que aparece é o algarismo.

**6,625:** 6 é 110. Depois: 0,625 × 2 = **1**,25; 0,25 × 2 = **0**,5; 0,5 × 2 = **1**,0. Fica **110,101**.

**0,1:** 0,2; 0,4; 0,8; 1,6; 1,2; 0,4… Voltou. Dá **0,000110011001100…**, sem fim, como 1/3 na base 10. Cortado em algum lugar, já não é 0,1.

## Exemplo completo: uma máquina de brinquedo
Base 10, **3 algarismos**, com arredondamento.

- 1/3 vira 0,333. E 2/3 vira 0,667.
- 100 + 0,4 = 100,4, que vira **100**. O 0,4 sumiu.
- (100 + 0,4) + 0,4 = 100. Mas 100 + (0,4 + 0,4) = 100,8, que vira **101**.

A soma deixou de ser associativa: **a ordem muda o resultado**. Some primeiro os pequenos.

**Há também o maior e o menor.** Uma máquina de ponto flutuante se descreve por quatro números, **F(β, t, m, M)**: a base, quantos algarismos, e o menor e o maior expoente. Cada número é ±0,d₁d₂…dₜ × βᵉ, com d₁ diferente de zero e e entre m e M.

Em F(10, 3, −4, 4), o maior é 0,999 × 10⁴ = **9.990**, e o menor positivo é 0,100 × 10⁻⁴ = **0,00001**.

- Passou do maior: **overflow**. Muitas linguagens devolvem "infinito".
- Ficou abaixo do menor: **underflow**. Vira zero, ou perde algarismos aos poucos.

O padrão que quase todos seguem se chama **IEEE 754**. O número comum dele, o de 64 bits, é parecido com F(2, 53, −1021, 1024). Vai até cerca de 1,8 × 10³⁰⁸.

Nele, os números têm 53 algarismos **binários**, cerca de 16 decimais. O equivalente ao 0,4 que some: 1 + 2⁻⁵³ dá 1. A distância de 1 até o próximo número guardado é o **épsilon da máquina**, 2⁻⁵², ou 2,2 × 10⁻¹⁶.

## Dois jeitos de medir o erro
- **Absoluto:** |valor certo − valor obtido|. Tem unidade.
- **Relativo:** o absoluto dividido pelo certo. Não tem unidade, e costuma vir em %.

Errar 1 metro numa sala é um desastre. Numa estrada de 100 km, 0,001%.

## Dois jeitos de errar
- **Arredondamento:** da máquina, por ter poucas casas.
- **Truncamento:** do método, por parar uma conta sem fim. Somar 5 termos de uma soma infinita, por exemplo.

**A palavra tem dois usos.** Truncar um **número** é cortar os algarismos que sobram, sem olhar para eles. Com três, 2/3 = 0,6666… truncado dá 0,666, e arredondado dá 0,667. O corte erra até uma unidade na última casa, e o arredondamento, até meia. Truncar um **método** é parar antes do fim.

Há ainda o erro do dado, que foi medido, e o do modelo. Nenhum método conserta esses dois.

A [demonstração](/laboratorio/o-computador-arredonda) soma dez vezes 0,1, converte 0,1 para a base 2, muda a ordem de uma soma e procura o maior e o menor número da máquina de brinquedo.

## Passo a passo: desconfiar de um número
1. De onde veio o dado, e com quantas casas?
2. Quantos algarismos do resultado têm sentido? Não mais que os do dado.
3. Compare reais com **tolerância**, e nunca com igual.
4. Muitos números de tamanhos diferentes? Some do menor para o maior.
5. Dinheiro? Use centavos inteiros ou um tipo decimal.

## Para fazer hoje
No console do navegador, faça 0.1 + 0.7. E 0.1 * 3. O que você esperava?

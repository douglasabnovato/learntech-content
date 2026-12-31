# Trocar a função por um polinômio: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O tamanho do passo que a biblioteca escolheu
O SciPy, biblioteca de contas do Python, tem uma função que calcula derivadas por diferença: soma um passo pequeno, vê quanto a função mudou e divide. É a forma simples deste capítulo. Se você não disser o passo, ela usa a raiz quadrada do épsilon da máquina, perto de 1,49 × 10⁻⁸.

Não é um número qualquer. Olhe a tabela do capítulo: é por ali que o erro fica menor. Quem troca por 10⁻¹⁵, "para ficar mais preciso", piora a resposta.

**Fonte:** manual do SciPy, [approx_fprime](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.approx_fprime.html), em inglês. A comparação com a tabela é nossa.

## 2. Três parcelas em valor de hoje
**Exemplo nosso.** Três parcelas de 100 reais, a 2% ao mês. Quanto valem hoje? Chame v de 1 ÷ 1,02. A conta é 100v + 100v² + 100v³, um polinômio.

Em Horner: ((100v + 100)v + 100)v. São 3 multiplicações, e nenhuma potência. Dá 288,39. Com 60 parcelas, é um laço de duas linhas: some 100, multiplique por v.

## 3. O robô que girou demais
**Exemplo nosso.** Um robô calcula o seno com os quatro termos deste capítulo. Na mesa, funcionou. Na pista, depois de uma volta completa, enlouqueceu.

O ângulo dele era 2π, perto de 6,28, e não 0. O seno certo é 0, e os quatro termos dão −30,16. O polinômio não tem defeito: foi usado longe do centro. O conserto é tirar as voltas inteiras **antes** de chamar a conta.


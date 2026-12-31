# O plano que encosta

A Terra é redonda, e o chão da sua cozinha é plano. Não há contradição: de perto, uma superfície lisa se parece com um plano. Quando isso vale, dá para fazer contas de cabeça com duas letras. Quando não vale, as parciais podem existir e mentir.

**Antes de começar:** superfícies, do [capítulo 7](/disciplinas/calculo-2/o-mapa-das-altitudes), e parciais, do [capítulo 8](/disciplinas/calculo-2/para-que-lado-subir).

## A ideia central: diferenciável é parecer plano de perto
O **plano tangente** em (a, b) usa as duas inclinações:

> z = f(a, b) + (parcial em x)·(x − a) + (parcial em y)·(y − b)

A função é **diferenciável** ali se o erro desse plano some **mais depressa** que a distância ao ponto. Se as parciais existem em volta e são contínuas, está garantido.

**Ter as duas parciais não basta.** Tome 5xy ÷ (x² + 4y²), com valor 0 em (0, 0). Nos eixos, ela é sempre 0, e as duas parciais dão 0. Mas o [capítulo 7](/disciplinas/calculo-2/o-mapa-das-altitudes) mostrou que pela diagonal ela vale 1. Nem contínua é. As parciais só olham dois caminhos.

## Continuidade e um truque para limites
Contínua em (a, b): o limite existe, por todos os caminhos, e é igual ao valor.

Para **mostrar** um limite em (0, 0), use a distância r. Em 5y³ ÷ (x² + y²): y² não passa de r², e |y| não passa de r. A função fica entre −5r e 5r. Vai a **0**, por qualquer caminho. É o confronto de [Cálculo I](/disciplinas/calculo-1/espremer-entre-dois), com duas letras.

## Exemplo completo: a forma de bolo um pouco maior
Uma forma quadrada tem lado L = 20 cm e altura h = 5 cm: cabe L²h. As duas medidas aumentam 0,5 cm. Quanto muda o volume? A **diferencial** soma as duas contribuições:

> 2Lh × 0,5 + L² × 0,5 = 100 + 200 = 300

São **300 cm³**. A conta exata dá 311,4. E ela ensina algo: cada centímetro de altura pesa **o dobro** de cada centímetro de lado. É a altura que se deve medir melhor.

## A regra da cadeia, com caminhos
Se x e y dependem do tempo e a função é diferenciável ali, a altura muda pelos dois caminhos. **Some-os**:

> dz/dt = (parcial em x)·x' + (parcial em y)·y'

No morro 100 − x² − 2y², ande em círculo: x = cos(t), y = sen(t). Dá −2x·(−sen(t)) − 4y·cos(t) = −2·sen(t)·cos(t), ou **−sen(2t)**. Sobe e desce duas vezes por volta.

**E se x e y dependem de duas letras?** Uma conta para cada letra, com a mesma soma. Em polares, x = r·cos(θ) e y = r·sen(θ):

> parcial em r = (parcial em x)·cos(θ) + (parcial em y)·sen(θ)

> parcial em θ = −(parcial em x)·r·sen(θ) + (parcial em y)·r·cos(θ)

Na tigela x² + y², a primeira dá 2r, e a segunda, **0**: ela é redonda.

## Implícita, com duas e com três letras
Se F(x, y) = 0 prende y, então y' = −F_x ÷ F_y, onde F_y não é zero. É a conta de [Cálculo I](/disciplinas/calculo-1/uma-coisa-puxa-a-outra), feita de uma vez.

Se F(x, y, z) = 0 prende z, não é preciso isolar: a parcial de z em x é −F_x ÷ F_z, onde F_z não é zero. Na esfera x² + y² + z² = 9, em (1, 2, 2): −x/z = **−1/2**.

## Derivar de novo
Há quatro segundas parciais: xx, yy, xy e yx. As duas misturadas são **iguais** sempre que são contínuas. É o teorema de Schwarz, e serve para conferir a conta.

A [demonstração](/laboratorio/o-plano-que-encosta) mede uma forma de bolo um pouco maior, encosta um plano numa tigela, pega as parciais mentindo e soma os dois caminhos de uma conta de luz que muda.

## Passo a passo: aproximar com duas letras
1. Escolha um ponto próximo e fácil.
2. Valor e duas parciais ali.
3. Contribuição de x mais contribuição de y.
4. As parciais são contínuas em volta? Então confie.
5. Qual das duas pesa mais?
6. Compare com a conta exata, se puder.

## Para fazer hoje
Meça uma caixa. Se cada medida pode errar 2 milímetros, qual delas mais estraga o volume?

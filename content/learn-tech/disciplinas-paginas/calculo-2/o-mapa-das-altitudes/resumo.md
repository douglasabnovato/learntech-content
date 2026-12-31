# O mapa das altitudes

O mapa da trilha é plano, e a montanha não. Mesmo assim, você olha e sabe onde vai cansar: onde as linhas se apertam. Aquelas linhas são o jeito de pôr no papel uma função de **duas** entradas.

**Antes de começar:** limite, em [Cálculo I](/disciplinas/calculo-1/perto-nao-e-igual).

## A ideia central: uma superfície, vista por cortes
Uma função de duas variáveis, z = f(x, y), dá uma altura para cada ponto do chão. O desenho é uma superfície. Como é difícil desenhá-la, **corte-a**:

- cortes **deitados**, a uma altura fixa, dão as **curvas de nível**: as linhas do mapa;
- cortes **em pé**, com x ou y fixo, dão uma curva comum.

Linhas de nível juntas: subida forte. Afastadas: quase plano. Duas alturas diferentes nunca se cruzam.

## Exemplo completo: reconhecer pelos cortes

| Equação | Corte deitado | Corte em pé | É |
|---|---|---|---|
| x² + y² + z² = 9 | círculo | círculo | esfera, de raio 3 |
| z = x² + y² | círculo | parábola | tigela (paraboloide) |
| z² = x² + y² | círculo | duas retas, no centro; hipérbole, fora dele | dois cones |
| z = x² − y² | hipérbole | parábola, para cima ou para baixo | sela |
| x² + 4y² + 9z² = 36 | elipse | elipse | elipsoide |
| x² + y² − z² = 1 | círculo, que nunca some | em geral, hipérbole; em x = 1, duas retas | hiperboloide de uma folha: uma torre de cintura fina |
| z² − x² − y² = 1 | círculo, só para z além de 1 ou −1 | hipérbole | hiperboloide de duas folhas: duas tigelas de costas |
| x² + y² = 1 | círculo, sempre igual | duas retas | cilindro |

Na tigela, no nível z, o círculo tem raio igual à raiz de z. Nos níveis 1, 4, 9 e 16, os raios são 1, 2, 3 e 4: os círculos ficam igualmente afastados se as alturas forem crescendo mais e mais. Ou seja, ela fica mais íngreme para fora.

**Falta uma letra?** No espaço, x² + y² = 1 não é um círculo: z pode ser qualquer um. É um tubo. A letra que falta diz para onde a figura se estica.

## Três endereços para o mesmo ponto
No espaço, (x, y, z) nem sempre é o mais cômodo.

- **Cilíndricas (r, θ, z):** distância ao eixo z, ângulo no chão e altura. x = r·cos(θ), y = r·sen(θ), z = z.
- **Esféricas (ρ, θ, φ):** distância à origem, o mesmo ângulo no chão, e o ângulo φ a partir do eixo z. Então r = ρ·sen(φ), e daí x = ρ·sen(φ)·cos(θ), y = ρ·sen(φ)·sen(θ) e z = ρ·cos(φ).

O ponto (1, 1, raiz de 2): r = 1,41 e θ = 45°. E ρ = 2, com φ = 45°.

As contas ficam curtas: o cilindro é **r = 1**, a esfera é **ρ = 3**, a tigela é z = r², e o cone de cima é **φ = 45°**. Livros diferentes trocam os nomes dos ângulos: confira antes de usar uma fórmula.

## Limite: agora há infinitos caminhos
Com uma variável, chega-se ao ponto pela esquerda ou pela direita. Com duas, por qualquer reta, curva ou espiral. O limite só existe se **todos** concordam.

**Mostrar que não existe é fácil:** ache dois que discordam. Em (0, 0), com 5xy ÷ (x² + 4y²):

- pelo eixo x: 0;
- pela diagonal y = x: **1**.

Não há limite.

**Todas as retas concordarem não basta.** Com x³y ÷ (x⁶ + y²), toda reta dá 0. E pela curva y = x³, dá **1/2**. Também não há limite.

Para mostrar que **existe**, é preciso prender a função: algo que valha para todos os caminhos de uma vez, como a distância ao ponto.

A [demonstração](/laboratorio/o-mapa-das-altitudes) desenha as curvas de nível de uma tigela, mostra onde a ladeira aperta e chega ao mesmo ponto por caminhos que discordam.

## Passo a passo: entender uma superfície
1. Que pares (x, y) são permitidos? É uma região do chão.
2. Corte em z = 0, 1, 2, e desenhe no chão.
3. Corte em x = 0 e em y = 0.
4. Há letra faltando? Estique.
5. Só x² + y² aparece? Ela é girada em torno do eixo z.
6. Para limite, tente os eixos, a diagonal e uma curva.

## Para fazer hoje
Abra um mapa com relevo da sua cidade. Ache onde as linhas se apertam. Você já subiu ali?

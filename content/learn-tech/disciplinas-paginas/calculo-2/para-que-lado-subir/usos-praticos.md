# Para que lado subir: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A tigela esticada
O scikit-learn, biblioteca de Python para aprender com dados, tem modelos treinados com esta seta, um pouco de cada vez. O manual avisa que o método é **sensível à escala** das entradas, e recomenda deixá-las todas no mesmo padrão antes de treinar.

O porquê está no morro deste capítulo. Se uma entrada vai de 0 a 1 e outra, de 0 a 100.000, as curvas de nível viram elipses finíssimas. A seta aponta quase sempre para a parede, e não para o fundo. Com as escalas iguais, a tigela fica redonda, e a seta aponta melhor.

**Fonte:** manual do scikit-learn, [descida de gradiente estocástica](https://scikit-learn.org/stable/modules/sgd.html), em inglês. A explicação pela tigela é nossa.

## 2. O passo que piora a cada passo
**Exemplo nosso.** Para achar o fundo de x², a partir de 1, ande contra a inclinação, que é 2x. Com passo de 0,1, os valores de x são 0,8, 0,64 e 0,512: vai ao fundo.

Com passo de 1,1, são −1,2, 1,44 e −1,728. Pula o vale, cai mais alto do outro lado e volta pior. Quando o erro de um treino **cresce** a cada volta, o primeiro suspeito é o tamanho do passo. Há mais em [Preso no morro errado](/disciplinas/inteligencia-computacional/preso-no-morro-errado).

## 3. O café parado na sela
**Exemplo nosso.** Um café tirou nota 6. Com o pó mais fino e a mesma água, 6. Com a água mais quente e o mesmo pó, 6. "Já está no melhor", disse alguém.

Então mudaram os dois juntos: pó mais fino **e** água mais quente, nota 7. Pelos eixos, o chão era plano. Pela diagonal, subia. Quando nada melhora mexendo em uma coisa de cada vez, tente duas.

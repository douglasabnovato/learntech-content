# O programa de ontem: exercícios resolvidos

Em cada um, procure a entrada que faria o erro aparecer.

## Escolher a entrada

### 1. O mau teste
**Enunciado.** Por que os valores 1, 2 e 3 são um mau teste para um programa que usa listas?

**Resposta.** Porque cada valor é igual à própria posição, e o erro se esconde. Use 7, 4 e 5.

### 2. O erro que se esconde
**Enunciado.** Em `horaAntiga`, dê outra entrada em que o erro não aparece.

**Resposta.** Qualquer uma em que minuto e segundo sejam iguais: 122 segundos dão 0:2:2.

### 3. Dividir dentro do laço
**Enunciado.** Um programa de média divide por 3 dentro do laço, a cada nota. Com 6, 6 e 6, o que sai?

**Resposta.** Depende da ordem das contas. Se a cada volta faz `m = (m + nota) / 3`: 2; 8/3 ≈ 2,67; e 2,89. Devia ser 6. O teste dos valores iguais acha.

## Achar o defeito

### 4. O aviso e o zero
**Enunciado.** A calculadora mostra "operação inválida" e, logo abaixo, "o resultado é 0". Qual é o defeito?

**Resposta.** O programa avisa e segue. Depois do aviso, ele precisa parar ou pular a linha do resultado. Um 0 inventado parece resposta.

### 5. Dividir por zero
**Enunciado.** A mesma calculadora divide por zero. O que fazer?

**Resposta.** Perguntar antes: se o segundo número é zero e a operação é divisão, avisar. Em JavaScript, `8 / 0` não para o programa: dá `Infinity`.

### 6. Pares, um por um
**Enunciado.** Um programa lista os pares de 2 até n, testando um por um. Está errado?

**Resposta.** Não. Só faz o dobro de voltas. Andar de 2 em 2 é mais simples. Não misture melhoria com conserto na mesma mudança.

### 7. A média da turma
**Enunciado.** A "média da turma" soma três notas de cada aluno e divide pelo número de alunos. Com um aluno e notas 5, 5 e 5, dá quanto?

**Resposta.** 15. Faltou dividir por 3 também. Uma média nunca passa da maior nota.

## Decidir o que fazer

### 8. Consertou e quebrou
**Enunciado.** Você corrigiu um defeito, e um caso que dava certo passou a errar. E agora?

**Resposta.** Volte uma mudança. Ou a correção está errada, ou alguém dependia do jeito antigo. Descubra qual antes de seguir.

### 9. Sem ninguém para perguntar
**Enunciado.** Não há ninguém para perguntar qual era a regra. Como decidir o que é certo?

**Resposta.** Procure o papel: um recibo, uma tabela, o cálculo feito à mão por quem usa. Se nada houver, mostre os dois resultados a quem usa e pergunte qual vale.

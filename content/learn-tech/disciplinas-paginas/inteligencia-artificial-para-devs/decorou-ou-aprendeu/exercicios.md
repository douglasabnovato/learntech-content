# Decorou ou aprendeu?: exercícios resolvidos

Precisão: dos avisos dados, quantos estavam certos. Revocação: dos casos de verdade, quantos foram achados.

## Os quatro casos

### 1. Quarenta de cinquenta
**Enunciado.** Há 50 fardos ruins. O modelo acha 40 deles e dá 10 alarmes falsos. Calcule a precisão e a revocação.

**Resolução.** Ele deu 40 + 10 = 50 avisos. Precisão: 40 ÷ 50. Revocação: 40 ÷ 50.

**Resposta:** **0,80 de precisão e 0,80 de revocação**. As duas contas têm o mesmo de cima; o de baixo é que muda de sentido.

### 2. Tudo é ruim
**Enunciado.** O modelo passa a chamar todo fardo de ruim. São 200 fardos, e 50 são ruins. Como ficam as duas medidas?

**Resolução.** Acha os 50: 50 ÷ 50 = 1. Deu 200 avisos: 50 ÷ 200 = 0,25.

**Resposta:** **revocação de 1 e precisão de 0,25**. Não deixar passar nada é fácil; difícil é não incomodar.

### 3. A média que esconde
**Enunciado.** Um modelo tem precisão 0,9 e revocação 0,1. Qual é o F1, e quanto daria a média comum?

**Resolução.** F1 = 2 × 0,9 × 0,1 ÷ (0,9 + 0,1) = 0,18. Média comum: (0,9 + 0,1) ÷ 2 = 0,5.

**Resposta:** **F1 de 0,18, contra 0,5 da média**. O F1 cai quando uma das duas é baixa.

## Que erro custa mais?

### 4. A peça rara
**Enunciado.** Uma peça defeituosa a cada mil. O modelo acerta 99,9% das peças. Ele é bom?

**Resolução.** Quem diz sempre “boa”, sem olhar, erra uma em mil e também acerta 99,9%.

**Resposta:** **pode ser inútil: empata com quem não olha nada**. Pergunte quantos defeitos ele achou.

### 5. A carga estragada
**Enunciado.** Um fardo ruim que passa estraga a carga. Um alarme falso custa uma olhada. Que medida importa mais?

**Resolução.** O erro caro é deixar passar, e quem mede isso é a revocação.

**Resposta:** **a revocação, mesmo com mais alarmes falsos**. Uma olhada custa menos do que uma carga.

### 6. O filtro que apaga
**Enunciado.** E num filtro que apaga mensagens sozinho, sem ninguém conferir, que medida importa mais?

**Resolução.** O erro caro agora é apagar uma mensagem boa, ou seja, um aviso errado.

**Resposta:** **a precisão, porque apagar uma mensagem boa é o pior erro**. Deixar passar uma ruim só incomoda.

## O número honesto

### 7. Vinte tentativas
**Enunciado.** Testei vinte versões no monte de teste e fiquei com a melhor. O que há de errado com o número dela?

**Resolução.** Com vinte tentativas, alguma vai bem por sorte. O teste ajudou a escolher.

**Resposta:** **ele é otimista: o teste virou validação**. Para um número honesto, é preciso outro monte que ninguém usou.

### 8. A média de todos
**Enunciado.** Calculei a média de todos os dados para pôr tudo na mesma escala e só depois dividi. Há problema?

**Resolução.** Essa média já leva em conta os dados do teste.

**Resposta:** **sim, é vazamento de dados do teste**. Divida primeiro e use só a média do treino.

### 9. Mais do mesmo
**Enunciado.** O treino acerta 81%, a validação, 80%, e preciso de 95%. Juntar mais dados iguais ajuda?

**Resolução.** Os dois números já estão juntos, e baixos: o modelo não decorou.

**Resposta:** **ajuda pouco: falta outra característica**. Ou os rótulos têm erro demais, e o teto é baixo.

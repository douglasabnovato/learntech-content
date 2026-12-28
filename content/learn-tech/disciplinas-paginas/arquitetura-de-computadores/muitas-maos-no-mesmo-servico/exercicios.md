# Muitas mãos no mesmo serviço: exercícios resolvidos

São 240 súmulas, uma por minuto. Combinar leva 4 minutos, e juntar leva 2 minutos por pessoa. O menor tempo é com 11 pessoas ao todo.

## Dá para dividir?

### 1. Quatro fornos, um bolo
**Enunciado.** Um bolo assa em 40 minutos. Com quatro fornos, ele fica pronto em 10?

**Resolução.** Um bolo não se corta em quatro para assar mais depressa. O que os quatro fornos fazem é assar quatro bolos ao mesmo tempo.

**Resposta:** **não**. Em 40 minutos saem quatro bolos. Ganha-se em quantidade, e não em espera.

### 2. Música e programas abertos
**Enunciado.** Baixar o volume de uma música faz a mesma conta em cada pedaço do som. Um navegador e um editor abertos fazem coisas diferentes. Qual é SIMD, e qual é MIMD?

**Resolução.** SIMD é uma ordem só para muitos dados. MIMD é cada um com a sua ordem e os seus dados.

**Resposta:** a música é **SIMD**, e os dois programas são **MIMD**.

### 3. Trocou o processador, e o jogo não mudou
**Enunciado.** Uma pessoa trocou 4 núcleos por 8, do mesmo tipo, e o jogo não ficou mais rápido. Dê dois motivos possíveis.

**Resolução.** Núcleo a mais só ajuda se houver tarefa para ele. E o jogo só anda na velocidade da peça mais lenta.

**Resposta:** o jogo pode **usar poucas tarefas** ao mesmo tempo. Ou quem segura é outra peça, como a placa de vídeo.

## Fazer a conta

### 4. Juntar mais depressa
**Enunciado.** No caso das súmulas, juntar passou a custar meio minuto por pessoa. Perto de quantas pessoas fica o melhor tempo?

**Resolução.** O melhor fica onde dividir e juntar custam o mesmo: 240 ÷ p = 0,5 × p. Então p vezes p é 480, e p fica perto de 22. O tempo é 4 + 240 ÷ 22 + 11.

**Resposta:** perto de **22 pessoas**, com uns 26 minutos no total.

### 5. Metade da força
**Enunciado.** Com 8 núcleos, um trabalho de 80 minutos passou a levar 20. Quantas vezes mais rápido ficou? Que parte da força foi usada?

**Resolução.** Divida os tempos: 80 ÷ 20 = 4 vezes. Compare com os 8 núcleos: 4 ÷ 8.

**Resposta:** ficou **4 vezes mais rápido**, com metade da força dos 8 núcleos.

### 6. A linha de montagem
**Enunciado.** Doze instruções passam por uma linha de 5 etapas, e entra uma nova a cada batida. Quantas batidas ao todo? E fazendo uma instrução por vez?

**Resolução.** A primeira leva 5 batidas. Depois, sai uma por batida: mais 11. Uma por vez, são 12 × 5.

**Resposta:** são **16 batidas**, contra 60. A linha também é um jeito de trabalhar em paralelo.

### 7. A fila começando pelas pequenas
**Enunciado.** Duas pessoas pegam tarefas de uma fila: quem termina pega a próxima. A ordem é 1, 1, 2, 2, 6, 7, 8 e 9 minutos. Quando tudo acaba?

**Resolução.** Uma faz 1, 2, 6 e 8: 17 minutos. A outra faz 1, 2, 7 e 9: 19 minutos. Com as grandes primeiro, as duas acabavam em 18.

**Resposta:** acaba em **19 minutos**. A tarefa de 9 ficou para o fim, e uma pessoa esperou pela outra.

## Juntar sem brigar

### 8. O mesmo contador
**Enunciado.** Dois núcleos somam no mesmo contador, um milhão de vezes cada um. Como deixar isso mais rápido?

**Resolução.** Cada vez que um escreve, a cópia do outro fica velha, e ele tem de buscar de novo. Pior: se os dois leem o mesmo valor, uma das somas se perde.

**Resposta:** **um contador para cada um**, e uma soma só no fim.

### 9. Mais núcleos, mesmo tempo
**Enunciado.** Com 10 vezes mais núcleos, a previsão do tempo leva os mesmos minutos, mas faz 10 vezes mais contas, num mapa mais detalhado. Houve ganho?

**Resolução.** O trabalho cresceu junto com a força. Terminar antes não é o único jeito de ganhar.

**Resposta:** **sim**: um trabalho maior no mesmo tempo. É a ideia da lei de Gustafson.

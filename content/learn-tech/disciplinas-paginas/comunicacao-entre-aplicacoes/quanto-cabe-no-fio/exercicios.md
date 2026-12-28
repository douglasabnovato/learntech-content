# Quanto cabe no fio: exercícios resolvidos

O limite de Shannon e Hartley: largura de banda × log₂(1 + sinal ÷ ruído). Lembre: log₂(16) é 4, porque 2⁴ é 16.

## O limite

### 1. Um megahertz
**Enunciado.** Um meio tem 1 milhão de hertz de faixa, e o sinal é 15 vezes maior que o ruído. Qual é o limite, em bits por segundo?

**Resolução.** 1 + 15 = 16, e log₂(16) = 4. São 4 bits por hertz: 1 milhão × 4.

**Resposta:** **4 milhões de bits por segundo**. É o teto, e os aparelhos ficam abaixo.

### 2. O dobro da força
**Enunciado.** No mesmo meio, o sinal passa de 15 para 31 vezes o ruído. Qual é o novo limite, e quanto se ganhou?

**Resolução.** 1 + 31 = 32, e log₂(32) = 5. São 5 milhões. Eram 4.

**Resposta:** **5 milhões de bits por segundo**. Pouco mais que o dobro da força rendeu só um quarto a mais.

### 3. Oito níveis
**Enunciado.** Um sinal usa oito níveis diferentes. Quantos bits vale cada nível?

**Resolução.** Procure quantas vezes o 2 se multiplica até dar 8: 2 × 2 × 2.

**Resposta:** **3 bits** em cada nível, porque 2³ = 8.

### 4. Mil níveis
**Enunciado.** Se oito níveis valem 3 bits, por que não usar mil níveis e mandar muito mais?

**Resolução.** Com a mesma força, mil níveis ficam colados um no outro. O ruído empurra o sinal de um para o vizinho.

**Resposta:** **porque um ruído pequeno já trocaria um pelo outro**.

## Perdas e tempos

### 5. Seis decibéis
**Enunciado.** Um sinal perde 6 dB no caminho. Quanto da potência sobra, mais ou menos?

**Resolução.** 6 dB são 3 mais 3. A cada 3, cai à metade: metade da metade.

**Resposta:** **perto de um quarto** da potência.

### 6. Duzentos e cinquenta megabytes
**Enunciado.** Quanto tempo leva, no mínimo, um arquivo de 250 megabytes a 100 megabits por segundo?

**Resolução.** Passe para megabits: 250 × 8 = 2.000. Divida pela velocidade: 2.000 ÷ 100.

**Resposta:** **20 segundos**, sem contar etiquetas e esperas.

## O cabo da pousada

### 7. Cento e quarenta metros
**Enunciado.** O chalé fica a 140 metros da recepção, e o cabo de cobre vai até uns 100. Que saídas existem?

**Resolução.** Fibra, em cabo sem partes de metal, alcança com folga e não leva raio de um prédio ao outro. Um comutador no meio também resolve a distância, mas pede energia, abrigo e proteção contra raio.

**Resposta:** **fibra, em cabo sem metal, é a melhor saída entre prédios**. O comutador no caminho é a segunda.

### 8. Gritar mais alto
**Enunciado.** Aumentar a potência do Wi-Fi da recepção resolve a rede do chalé mais distante?

**Resolução.** A conversa tem dois lados. O telefone do hóspede continua respondendo baixinho. E a lei limita a potência.

**Resposta:** **em geral, não resolve**. Leve o sinal para perto, por cabo ou fibra.

### 9. A rede que cai no almoço
**Enunciado.** A rede funciona à noite e falha na hora do almoço. O que investigar?

**Resolução.** Pergunte o que muda ao meio-dia. Na cozinha, ligam motores e o forno de micro-ondas, que atrapalha o Wi-Fi de 2,4 GHz. E todos usam a rede juntos.

**Resposta:** **o que liga no almoço, e quanta gente usa ao mesmo tempo**.

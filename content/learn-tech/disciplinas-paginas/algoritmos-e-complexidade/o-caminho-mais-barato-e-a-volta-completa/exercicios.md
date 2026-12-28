# O caminho mais barato e a volta completa: exercícios resolvidos

Os minutos do mapa são: Depósito–Praça 4, Depósito–Escola 9, Praça–Escola 3, Praça–Feira 10, Escola–Feira 5, Escola–Creche 12 e Feira–Creche 4.

## Chegar

### 1. Até a Feira
**Enunciado.** Qual é o caminho mais rápido do Depósito à Feira, e quantos minutos ele leva?

**Resolução.** Pela Praça e depois direto: 4 + 10 = 14. Pela Praça e pela Escola: 4 + 3 + 5 = 12. Direto à Escola e depois à Feira: 9 + 5 = 14.

**Resposta:** Depósito, Praça, Escola e Feira, em **12 minutos**.

### 2. Uma rua nova
**Enunciado.** Abriu uma rua do Depósito à Feira, de 11 minutos. O que muda nos tempos mais rápidos até a Feira e até a Creche?

**Resolução.** A Feira levava 12, e a rua nova leva 11. A Creche fica 4 minutos depois da Feira: 11 + 4, em vez de 12 + 4.

**Resposta:** a Feira cai para **11**, e a Creche, para **15 minutos**.

### 3. Uma rua fechada
**Enunciado.** A rua entre a Praça e a Escola fechou, e a rua nova não existe. Quanto tempo leva agora do Depósito até a Creche?

**Resolução.** Até a Escola, o mais rápido agora é ir direto, em 9: pela Praça e pela Feira, seriam 19. A Feira fica em 14, por qualquer dos lados: 4 + 10 ou 9 + 5. Pela Feira, a Creche leva 14 + 4. Pela Escola, 9 + 12 = 21.

**Resposta:** leva **18 minutos**, passando pela Feira.

### 4. Parar no meio
**Enunciado.** Só interessa o tempo até a Escola. O método de Dijkstra precisa continuar até fechar todos os lugares?

**Resolução.** Quando um lugar fecha, o tempo dele é definitivo, desde que não haja tempo negativo no mapa.

**Resposta:** **não**. Quando a Escola fechar, pode parar.

### 5. Intratável?
**Enunciado.** Alguém disse: "achar o caminho mais rápido entre dois lugares é um problema intratável". Está certo?

**Resolução.** Sem tempos negativos, o Dijkstra acha o caminho com um trabalho que cresce de forma polinomial. A frase troca dois problemas parecidos.

**Resposta:** **não**. Difícil é a volta que passa por todos os lugares.

## Dar a volta

### 6. O mais próximo acerta?
**Enunciado.** Ir sempre ao lugar mais próximo pode dar a melhor volta?

**Resolução.** Em alguns mapas, a escolha de cada passo coincide com a melhor volta. No exemplo do capítulo, não: deu 57 minutos, e a melhor tem 48.

**Resposta:** **pode, por sorte**. Ele só não promete.

### 7. Seis lugares
**Enunciado.** Quantas voltas diferentes há por 6 lugares, contando o começo? Ir ou voltar pelo mesmo caminho conta uma vez só.

**Resolução.** O começo é fixo, e os outros 5 lugares entram em qualquer ordem: 5 × 4 × 3 × 2 × 1 = 120. Cada volta apareceu nos dois sentidos.

**Resposta:** são 120 ÷ 2 = **60 voltas** diferentes.

### 8. Dez lugares
**Enunciado.** Com 10 lugares, alguém calculou 10! = 3.628.800 voltas. O que essa conta tem de errado?

**Resolução.** Ela conta como diferentes a mesma volta começada em outro lugar e a mesma volta no outro sentido. O certo é 9! ÷ 2 = 362.880 ÷ 2.

**Resposta:** contou voltas **repetidas**: as diferentes são 181.440.

### 9. Quinze lugares
**Enunciado.** Com 15 lugares, há 43.589.145.600 voltas. Testando 1 milhão por segundo, quanto tempo leva?

**Resolução.** 43.589.145.600 ÷ 1.000.000 é cerca de 43.589 segundos. Uma hora tem 3.600 segundos, e 43.589 ÷ 3.600 é cerca de 12,1.

**Resposta:** cerca de **12 horas**. Com 20 lugares, passa de mil anos.

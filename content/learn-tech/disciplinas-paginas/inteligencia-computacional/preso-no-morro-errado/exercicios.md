# Preso no morro errado: exercícios resolvidos

A busca vai sempre ao melhor vizinho e para quando nenhum é melhor.

## Subir e abrir

### 1. Outras alturas
**Enunciado.** As alturas são `2 4 3 8 1`, e a busca sai da posição 0. Em que altura ela para?

**Resolução.** Para em **4**: os vizinhos são 2 e 3. O pico é 8, do outro lado do 3.

### 2. Um depósito a mais
**Enunciado.** Com S e L abertos, o custo é 52. Quanto custa se o O também abrir?

**Resolução.** Ele não chega mais perto de bairro nenhum: empata em b2, b3 e b4. São só os 15 dele: **67**.

## Inverter um trecho

### 3. Do 1 ao 3
**Enunciado.** Na rota `0 1 2 3 4`, inverta o trecho que vai do 1 ao 3. Como ela fica?

**Resolução.** Ela fica `0 3 2 1 4`: as pontas não mexem, e o miolo é lido ao contrário.

### 4. O que saiu e entrou
**Enunciado.** Ao inverter o trecho do 1 ao 3 em `0 1 2 3 4`, que ligações saíram e quais entraram?

**Resolução.** Saíram 0–1 e 3–4. Entraram 0–3 e 1–4.

### 5. O cruzamento
**Enunciado.** Duas entregas cruzam o caminho uma da outra. Que troca resolve?

**Resolução.** Inverter o trecho entre elas. Em linha reta, uma rota com cruzamento nunca é a melhor.

### 6. Quarenta pontos
**Enunciado.** Quantos vizinhos "inverter" tem uma rota de 40 pontos, com o 0 fixo?

**Resolução.** Escolhem-se as duas pontas do trecho, entre os 39 livres: 39 × 38 ÷ 2 = **741**.

## Presos

### 7. De novo, da mesma rota
**Enunciado.** A busca parou em 397,8. Rodar de novo, saindo da mesma rota, ajuda?

**Resolução.** Não. Dá o mesmo caminho e o mesmo morro.

### 8. Por que não sempre?
**Enunciado.** O 3-opt fica preso menos vezes. Por que não usá-lo sempre?

**Resolução.** Com muitos pontos, cada passo fica caro demais. Costuma valer mais o Or-opt, ou muitas buscas baratas.

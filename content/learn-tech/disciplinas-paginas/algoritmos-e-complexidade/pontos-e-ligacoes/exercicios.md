# Pontos e ligações: exercícios resolvidos

O mapa das entregas tem cinco ruas: Depósito–Praça, Depósito–Escola, Praça–Escola, Escola–Posto e Feira–Creche.

## Contar as pontas

### 1. Os graus do mapa
**Enunciado.** O grau é quantas ruas saem de um lugar. Quais são os graus dos seis lugares do mapa? Confira pela soma.

**Resolução.** Conte as ruas em que cada nome aparece. A soma tem de ser o dobro das ruas: 2 × 5 = 10.

**Resposta:** Depósito 2, Praça 2, Escola 3, Posto 1, Feira 1 e Creche 1. Somam **10**.

### 2. A soma quinze
**Enunciado.** Um colega somou os graus de outro mapa e achou 15. O que se conclui, sem ver o mapa?

**Resolução.** Cada ligação tem duas pontas e entra duas vezes na soma. Por isso, a soma é sempre par.

**Resposta:** ele **errou a conta**, porque 15 é ímpar.

### 3. Uma ronda por dupla
**Enunciado.** Sete voluntários combinaram que cada dupla possível faz uma ronda juntos, uma vez só. Quantas rondas são?

**Resolução.** Cada um dos 7 faz ronda com os outros 6. Isso conta cada dupla duas vezes: 7 × 6 ÷ 2.

**Resposta:** são **21 rondas**. Um grafo assim, com todas as ligações, se chama completo.

### 4. As duplas que não se conhecem
**Enunciado.** Entre os sete voluntários há 21 duplas possíveis, e 8 já se conheciam. O mapa liga quem se conhece. Que grafo liga quem ainda não se conhece?

**Resolução.** Ligue só os pares sem ligação no primeiro mapa: 21 − 8.

**Resposta:** o grafo **complementar**, com 13 ligações.

### 5. Todas as ruas, uma vez cada
**Enunciado.** Saindo de um lugar, dá para passar por todas as ruas do pedaço do Depósito, uma vez cada, e voltar ao começo?

**Resolução.** Para voltar, todo lugar precisa de grau par: uma entrada para cada saída. A Escola tem grau 3, e o Posto, 1.

**Resposta:** **não**. Com exatamente dois ímpares, dá para sair de um e terminar no outro: do Posto à Escola.

## Fechar ruas e visitar

### 6. A rua do Posto
**Enunciado.** Que rua, se fechar, deixa o Posto isolado do resto do mapa?

**Resolução.** O Posto só tem uma rua, a que vai para a Escola. Não há outro caminho até ele.

**Resposta:** a **Escola–Posto**. Uma ligação assim se chama ponte.

### 7. A rua entre a Praça e a Escola
**Enunciado.** E se fechar a rua entre a Praça e a Escola, alguém fica isolado?

**Resolução.** Da Praça ainda se vai ao Depósito, e do Depósito, à Escola. O caminho ficou mais comprido, mas existe.

**Resposta:** **não, ninguém fica** isolado por causa disso.

### 8. Há uma volta?
**Enunciado.** Existe no mapa uma volta, isto é, um caminho que sai de um lugar e retorna a ele sem repetir rua?

**Resolução.** Do Depósito se vai à Praça, da Praça à Escola, e da Escola de volta ao Depósito, por três ruas diferentes.

**Resposta:** **sim**: Depósito, Praça, Escola e Depósito.

### 9. Duas ordens de visita
**Enunciado.** Outro mapa tem as ligações A–B, A–C, B–D, C–E e D–F. Saindo do A, a busca em largura visitou A, B, C, D, E, F, e a busca em profundidade, A, B, D, F, C, E. Qual está errada?

**Resolução.** Cada uma escolhe o próximo lugar por uma regra. E, se os vizinhos forem escritos em outra ordem, a visita também muda.

**Resposta:** **nenhuma**. O teste deve conferir quem foi visitado, e não a ordem.

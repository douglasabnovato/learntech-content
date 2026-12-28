# Listas: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

As posições começam em 0.

## Percorrer, juntar e remover

### 1. Quais nós cada laço visita?
**Enunciado.** A lista é 5, 8, 2, 9. Cada laço começa com `s = 0` e `p = primeiro`. Quanto vale `s` no fim de cada um?

```cpp
// (a)
while (p != nullptr) { s += p->valor; p = p->prox; }
// (b)
while (p->prox != nullptr) { s += p->valor; p = p->prox; }
// (c)
while (p != nullptr && p->prox != nullptr) { s += p->valor; p = p->prox->prox; }
```

**Resolução.**
- **(a)** visita todos: 5 + 8 + 2 + 9 = **24**.
- **(b)** para **no** último, sem somá-lo: 5 + 8 + 2 = **15**.
- **(c)** pula de dois em dois: 5 + 2 = **7**.

**E com a lista vazia?** O (a) e o (c) dão 0. O (b) lê `p->prox` com `p` nulo, e isso é um erro.

**Resposta:** 24, 15 e 7.

### 2. O maior degrau
**Enunciado.** Uma lista guarda a altura de cada ponto de uma trilha. Ache a maior diferença entre dois pontos vizinhos, sem contar o sinal.

**Resolução.** Cada comparação usa um nó e o próximo. O laço para quando não há próximo.

```cpp
int maiorDegrau(const No* p) {
    int maior = 0;
    for (; p != nullptr && p->prox != nullptr; p = p->prox)
        maior = std::max(maior, std::abs(p->prox->valor - p->valor));
    return maior;
}
```

**Exemplo.** Em 12, 15, 9, 20, 18, os degraus são 3, 6, 11 e 2. O maior é **11**, do 9 para o 20.

**Lista vazia ou com um nó:** não há degrau, e a resposta é 0. **Custo:** O(n), com n − 1 comparações.

### 3. Quantos valores andam?
**Enunciado.** Uma lista contígua tem 8 valores e espaço de sobra. Quantos valores mudam de casa em cada operação, feitas nesta ordem?

**Resolução.** Inserir na posição k move os que estão de k em diante. Remover a posição k move os que vêm depois dela.

| Operação | Tamanho antes | Conta | Movidos |
|---|---|---|---|
| inserir na posição 2 | 8 | 8 − 2 | 6 |
| remover a posição 0 | 9 | 9 − 0 − 1 | 8 |
| inserir na posição 8 | 8 | 8 − 8 | 0 |
| remover a posição 5 | 9 | 9 − 5 − 1 | 3 |

**Resposta:** **17** valores no total.

**Na encadeada,** nenhum valor anda. O custo está em caminhar até o lugar.

### 4. Esvaziar pela frente ou pelo fim
**Enunciado.** Um programa remove os 100 valores de uma lista contígua, um a um. Quantos valores se movem se ele sempre tirar o primeiro? E se sempre tirar o último?

**Resolução.**
- **Pela frente:** a primeira remoção move 99, a segunda move 98, e assim até 0. A soma é 99 · 100 / 2 = **4.950**.
- **Pelo fim:** ninguém vem depois do último. São **0**.

**Com n valores:** pela frente, n(n − 1)/2, que é O(n²). Pelo fim, o trabalho é só o das n remoções: O(n).

**E na lista simplesmente encadeada?** É o contrário. Tirar o primeiro é O(1), e tirar o último exige achar o penúltimo.

### 5. O descritor que ficou para trás
**Enunciado.** Um colega escreveu esta operação para tirar o primeiro nó. Ela passou num teste com 3 valores. Que lista mostra o erro?

```cpp
void removerInicio() {
    No* alvo = primeiro;
    primeiro = primeiro->prox;
    quantos--;
    delete alvo;
}
```

**Resolução.** Olhe os três campos do descritor. `primeiro` e `quantos` mudam, e `ultimo` não. Isso só está certo se o último nó continua na lista.

**Com um nó só,** ele era o primeiro **e** o último. Depois da remoção, `ultimo` guarda um endereço já devolvido. A próxima inserção no fim grava nesse endereço, e `primeiro` continua nulo: o valor novo se perde.

**Conserto.** Antes do `delete`:

```cpp
if (primeiro == nullptr) ultimo = nullptr;
```

**Falta mais uma coisa:** com a lista vazia, `primeiro->prox` é um erro. A operação precisa recusar esse caso.

**Resposta:** a lista de um nó só. Vale testar toda operação com 0, 1 e 2 nós.

### 6. O último passa para a frente
**Enunciado.** Numa lista simplesmente encadeada com descritor, leve o último nó para o começo, sem criar nem apagar nós.

**Exemplo.** 10, 20, 30, 40 vira **40, 10, 20, 30**.

**Resolução.** Com 0 ou 1 nó, não há o que fazer. Com mais:
1. caminhe até o **penúltimo**;
2. o último aponta para o antigo primeiro;
3. `primeiro` passa a ser o último;
4. o penúltimo aponta para `nullptr`, e `ultimo` passa a ser ele.

**Se o passo 4 for esquecido,** a lista vira um círculo: o 30 continua apontando para o 40. Um laço que espera `nullptr` não termina.

**Custo:** O(n), por causa da caminhada. São n − 2 passos até o penúltimo. Na lista dupla, ele está a uma seta de distância: O(1).

### 7. Quantos seguidos?
**Enunciado.** Uma lista guarda o tempo de cada dia: 1 para sol, 2 para chuva e 3 para nublado. Troque cada sequência de dias iguais por um par: o tempo e quantos dias durou.

**Exemplo.** 1, 1, 2, 2, 2, 1 vira **(1, 2), (2, 3), (1, 1)**.

**Resolução.** Percorra a lista. Se o valor é igual ao do último par criado, some 1 à conta dele. Se não, crie um par novo com a conta em 1.

**Confira:** a soma das contas é o número de dias. No exemplo, 2 + 3 + 1 = 6.

**O 1 aparece em dois pares,** e está certo: são duas sequências, separadas pela chuva.

**Vale a pena?** Só quando há repetição. Se nenhum dia for igual ao anterior, a lista nova terá os mesmos n nós, e cada um guardará dois números.

**Custo:** O(n), com o último par sempre à mão.

## Comparar, ordenar e inverter

### 8. Uma é o começo da outra?
**Enunciado.** Diga se a lista A é o começo da lista B. A vazia é o começo de qualquer uma?

**Resolução.** Sim. Veja quatro casos:

| A | B | Resposta |
|---|---|---|
| 4, 8 | 4, 8, 15 | sim |
| 4, 15 | 4, 8, 15 | não: faltou o 8 |
| 4, 8, 15 | 4, 8 | não: A é maior |
| vazia | 4, 8 | sim |

Ande nas duas ao mesmo tempo:

```cpp
bool ehComeco(const No* a, const No* b) {
    while (a != nullptr) {
        if (b == nullptr || a->valor != b->valor) return false;
        a = a->prox;
        b = b->prox;
    }
    return true;
}
```

**Por que a vazia é começo de todas?** Nenhum valor dela discorda. O laço não roda, e a resposta sai certa sem um caso especial.

**Custo:** O(n), com n nós em A. O tamanho de B não importa.

### 9. O que as duas têm em comum
**Enunciado.** Duas listas estão em ordem crescente, sem repetidos. Ache os valores que estão nas duas.

**Exemplo.** 2, 5, 8, 12 e 5, 6, 12, 20 dão **5, 12**.

**Resolução.** Compare os valores atuais das duas:
- iguais: guarde o valor e avance nas duas;
- diferentes: avance só na que tem o **menor**. Ele não pode aparecer mais adiante na outra, porque dali em diante só há valores maiores.

Pare quando uma acabar. No exemplo, os pares comparados são 2 e 5, 5 e 5, 8 e 6, 8 e 12, 12 e 12: **5** comparações.

**Custo:** O(n + m). Procurar cada valor de A em B, do começo, custaria até n · m: no exemplo, 16.

**Sem a ordem,** este caminho não vale. O menor poderia estar mais adiante.

### 10. Trocar de dois em dois
**Enunciado.** Troque cada nó de lugar com o vizinho, mudando só as setas.

**Exemplo.** 1, 2, 3, 4, 5 vira **2, 1, 4, 3, 5**. O último fica sem par.

**Resolução.** Guarde o endereço da **seta** que chega ao par:

```cpp
No** seta = &primeiro;
while (*seta != nullptr && (*seta)->prox != nullptr) {
    No* a = *seta;
    No* b = a->prox;
    a->prox = b->prox;   // o primeiro do par aponta para o resto
    b->prox = a;         // o segundo passa para a frente
    *seta = b;           // quem apontava para a aponta para b
    seta = &a->prox;     // o próximo par começa depois de a
}
```

São **três** setas por par. No primeiro par, `*seta` é o próprio campo `primeiro`, e por isso não há caso especial.

**O descritor.** Com quantidade par, o último nó muda: `ultimo` precisa ser corrigido. Com quantidade ímpar, ele fica.

**Custo:** O(n).

### 11. E quando há empate?
**Enunciado.** Uma agenda guarda compromissos pela hora. A operação `inserirEmOrdem` põe o novo no fim, se a hora dele for maior ou igual à do último. Se não, põe **antes** do primeiro que não é menor que ele. Chegam A às 10 h, B às 14 h e C às 10 h. Em que ordem ficam?

**Resolução.**
1. A entra na lista vazia.
2. B vai para o fim, pois 14 ≥ 10.
3. C tem hora menor que a do último. O primeiro que não é menor que 10 é o A, e C entra **antes** dele.

A lista fica **C, A, B**. O C passou na frente de quem chegou primeiro.

**E sem o B?** O C iria para o fim, depois do A. O mesmo empate dá ordens diferentes, conforme o resto da lista.

**Conserto.** Caminhe enquanto o valor for menor **ou igual** ao novo. O recém-chegado fica sempre depois dos iguais: **A, C, B**.

**Por que ninguém percebe com números?** Dois 10 são idênticos. A diferença só aparece quando o nó guarda mais que a chave.

### 12. A pior ordem de chegada
**Enunciado.** Ao montar uma lista em ordem com `inserirEmOrdem`, conte quantos nós são pulados até achar o lugar. Compare três ordens de chegada: 1, 2, 3, 4, 5; 5, 4, 3, 2, 1; e 5, 1, 2, 3, 4.

**Resolução.**

| Chegada | Nós pulados | Total |
|---|---|---|
| 1, 2, 3, 4, 5 | 0, 0, 0, 0, 0 | 0 |
| 5, 4, 3, 2, 1 | 0, 0, 0, 0, 0 | 0 |
| 5, 1, 2, 3, 4 | 0, 0, 1, 2, 3 | **6** |

**Por quê?**
- **Crescente:** cada um é maior que o último e vai direto para o fim.
- **Decrescente:** cada um é menor que todos e entra logo no começo.
- **O maior primeiro e depois os outros em ordem:** cada um perde para o último e precisa passar por todos os menores.

**Com n valores,** o pior caso dá 0 + 1 + … + (n − 2) = (n − 1)(n − 2)/2. Para n = 1.000, são **498.501** nós pulados.

**A lição.** A ordem invertida é o pior caso de muitos métodos, mas não deste. O pior caso depende do algoritmo, e é preciso procurá-lo.

## Setas, vetores e aplicações

### 13. Quatro setas, em que ordem?
**Enunciado.** Numa lista dupla circular, insira `novo` depois de `p`. As quatro linhas estão certas. Em quantas ordens elas funcionam?

```cpp
novo->ant = p;           // 1
novo->prox = p->prox;    // 2
p->prox->ant = novo;     // 3
p->prox = novo;          // 4
```

**Resolução.** As linhas 2 e 3 precisam do vizinho **antigo** de `p`, e o único caminho até ele é `p->prox`. A linha 4 apaga esse caminho.

- Se a 4 vier antes da 2, `novo->prox` recebe o próprio `novo`.
- Se a 4 vier antes da 3, o vizinho antigo continua apontando para `p`.
- A linha 1 não depende de nenhuma.

Falta contar. Das 24 ordens possíveis, a linha 4 é a última entre a 2, a 3 e a 4 em um terço delas: **8**.

**Como não depender da ordem?** Guarde o vizinho antes, em `No* depois = p->prox;`, e use `depois` nas linhas 2 e 3. Aí, qualquer uma das 24 serve.

**Resposta:** 8 ordens. A 4 precisa vir depois da 2 e da 3.

### 14. Começar pelo lado mais perto
**Enunciado.** Uma lista dupla com descritor tem 10 nós, nas posições de 0 a 9. Quantas setas seguir até a posição 7? E em média, para uma posição qualquer?

**Resolução.** A partir do primeiro, são k setas. A partir do último, são n − 1 − k. Escolha o menor.

- **Posição 7:** 7 pela frente, ou 9 − 7 = **2** pelo fim.
- **Média:** pelo lado mais perto, as posições custam 0, 1, 2, 3, 4, 4, 3, 2, 1, 0. A soma é 20, e a média é **2**.
- **Só pela frente:** 0 + 1 + … + 9 = 45, e a média é 4,5.

**Mudou a ordem?** Não. O caminho cai mais ou menos pela metade e continua crescendo junto com n: O(n).

### 15. De quem é a vez?
**Enunciado.** Cinco pessoas, de 1 a 5, jogam em roda, numa lista circular. A primeira da lista é quem joga. Ao jogar, ela vai para o fim. Quem joga depois de 7 jogadas? E, se essa pessoa sair e houver mais 1.002 jogadas?

**Resolução.**
1. Depois de 5 jogadas, a roda volta ao começo. Só o resto importa: 7 = 5 + **2**.
2. Passam duas pessoas, e a vez é da **3**. A lista está em 3, 4, 5, 1, 2.
3. A 3 sai. Restam 4, 5, 1, 2, e agora a volta tem **4** jogadas.
4. 1.002 = 4 · 250 + 2. Passam duas pessoas, e a vez é da **1**.

**O erro comum** é continuar dividindo por 5 depois que alguém saiu. Também daria resto 2 aqui, por acaso. Com 1.003, os restos ainda coincidem: 3 e 3. Com 1.004, não mais: 4 e **0**.

**Resposta:** a pessoa 3 e, depois, a pessoa 1. A operação `passarAVez` faz cada jogada em O(1).

### 16. Quanto a seta pesa
**Enunciado.** Um `int` ocupa 4 bytes, e um ponteiro, 8. O compilador completa cada nó até um múltiplo de 8 bytes. Quanto ocupam 1.000 valores em cada tipo de lista?

**Resolução.**

| Lista | Cada valor | Conta | Bytes |
|---|---|---|---|
| contígua, com 1.024 casas | 4 | 1.024 · 4 | 4.096 |
| simplesmente encadeada | 4 + 8, completado até 16 | 1.000 · 16 | 16.000 |
| duplamente encadeada | 4 + 8 + 8, completado até 24 | 1.000 · 24 | 24.000 |

A contígua dobra de tamanho quando enche: 4, 8, 16, até 1.024. Por isso, há casas vazias.

**O pior momento da contígua** é logo depois de dobrar. Com 1.025 valores, ela tem 2.048 casas, ou 8.192 bytes. Mesmo assim, ocupa a metade da encadeada, que usaria 16.400.

**E se cada valor for grande?** Com um registro de 200 bytes, uma seta de 8 quase não aparece na conta, e as casas vazias passam a pesar mais.

**Fora da conta:** cada `new` costuma gastar mais alguns bytes de controle, e isso piora o lado das encadeadas.

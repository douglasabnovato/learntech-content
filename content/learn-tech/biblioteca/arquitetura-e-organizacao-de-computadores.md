# Arquitetura e Organização de Computadores, de William Stallings: leia pelo desempenho

**O que é.** Um livro de faculdade, na 10ª edição: memória, entrada e saída, instruções, processador e paralelismo, até as placas gráficas.

**Para quem.** Quem quer saber **por que** um programa é lento. Não é leitura de fim de semana.

**O que foi lido para esta página.** O sumário e trechos do primeiro capítulo. O resto não é avaliado aqui. As duas contas abaixo são conhecidas na área e não foram tiradas do livro. Os números e o código são nossos.

## A ideia central: duas contas antes de mexer
Antes de trocar de máquina ou reescrever um programa, responda com números:

1. **Quanto tempo se perde esperando os dados?** É a conta da cache.
2. **Quanto do trabalho dá para dividir?** É a lei de Amdahl.

As duas têm a mesma lição: a parte pequena e lenta manda no total.

## Exemplo completo, parte 1: a espera pelos dados
A cache é uma memória pequena e rápida, que fica perto do processador. Buscar nela leva 2 nanossegundos. Quando o dado não está lá, somam-se 80.

```js
const tempoMedio = (acerto, falta, parteQueAcerta) => acerto + (1 - parteQueAcerta) * falta;
```

| Pedidos que acertam | Conta | Tempo médio |
|---|---|---|
| 95% | 2 + 0,05 × 80 | **6 ns** |
| 90% | 2 + 0,10 × 80 | **10 ns** |

Cinco pontos a menos, e cada busca fica **67%** mais lenta. Como escrever um laço que acerta mais está em [O mesmo laço, dezesseis vezes mais faltas](/disciplinas/organizacao-de-computadores/o-mesmo-laco-mais-faltas).

## Exemplo completo, parte 2: mais núcleos
**80% de um programa pode ser dividido. Quanto ele acelera?** O ganho é 1 ÷ (parte fixa + parte dividida ÷ núcleos).

```js
const ganho = (dividida, nucleos) => 1 / (1 - dividida + dividida / nucleos);
```

| Núcleos | Ganho |
|---|---|
| 4 | **2,5** vezes |
| 16 | **4** vezes |
| sem limite | perto de **5** vezes, e nunca mais |

Baixar a parte fixa de 20% para 10% leva o teto de 5 para 10. Com muitos núcleos, **ataque o que não se divide**.

## Exercícios resolvidos
### 1. Com 99% de acerto, qual o tempo médio do exemplo?

<details>
<summary>Resposta do exercício 1</summary>

2 + 0,01 × 80 = **2,8 ns**. De 95% para 99%, o tempo caiu a menos da metade.

</details>

### 2. Que parte dos pedidos precisa acertar para a média ser 4 ns?

<details>
<summary>Resposta do exercício 2</summary>

Sobram 4 − 2 = 2 ns para as faltas. 2 ÷ 80 = 0,025. Podem faltar 2,5%, e precisam acertar **97,5%**.

</details>

### 3. Há duas caches. A primeira leva 1 ns e acerta 90%. A segunda leva mais 10 ns e acerta 80% do que sobrou. A memória leva mais 100. Qual a média?

<details>
<summary>Resposta do exercício 3</summary>

Comece por dentro: quem chega à segunda espera 10 + 0,2 × 100 = 30. Para todos: 1 + 0,1 × 30 = **4 ns**. Em código, a mesma função, uma dentro da outra:

```js
const doisNiveis = tempoMedio(1, tempoMedio(10, 100, 0.8), 0.9);
```

</details>

### 4. Um site guarda respostas prontas. Com a resposta guardada, leva 5 ms; sem ela, mais 200 ms. Compare 75% e 95% de acerto

<details>
<summary>Resposta do exercício 4</summary>

Com 75%: 5 + 0,25 × 200 = **55 ms**. Com 95%: 5 + 0,05 × 200 = **15 ms**. A conta do processador serve para o servidor. Mas a média esconde quem espera: nos dois casos, quem não acerta leva 205 ms.

</details>

### 5. Uma cache maior acerta 97%, e não 95%, mas leva 4 ns, e não 2. Vale a troca?

<details>
<summary>Resposta do exercício 5</summary>

**Não**, com estes números: 4 + 0,03 × 80 = **6,4 ns**, contra 6. Uma cache maior tende a ser mais lenta, e todos os pedidos pagam por isso. É um motivo para existirem dois níveis.

</details>

### 6. Só metade do programa se divide. Qual o ganho com 4 núcleos, e o teto?

<details>
<summary>Resposta do exercício 6</summary>

1 ÷ (0,5 + 0,125) = **1,6** vez. O teto é 1 ÷ 0,5 = **2**.

</details>

### 7. Com 80% dividido, quanto cada núcleo rende, com 4 e com 16?

<details>
<summary>Resposta do exercício 7</summary>

Divida o ganho pelos núcleos. Com 4: 2,5 ÷ 4 = **62,5%**. Com 16: 4 ÷ 16 = **25%**. Os outros 75% são núcleos parados, esperando a parte fixa.

</details>

### 8. Ainda com 80%, quantos núcleos dão 4,5 vezes? E 5 vezes?

<details>
<summary>Resposta do exercício 8</summary>

Para 4,5: 1 ÷ 4,5 = 0,2222. Tirando a parte fixa, sobra 0,0222, e 0,8 ÷ 0,0222 = **36** núcleos. Para 5, **nenhum número basta**. De 4 para 4,5 vezes, foi preciso passar de 16 para 36.

</details>

### 9. Cada núcleo a mais custa: combinar o trabalho gasta 1% do tempo original por núcleo. Ainda vale ter 16?

<details>
<summary>Resposta do exercício 9</summary>

```js
const ganhoComConversa = (dividida, nucleos, custo) => 1 / (1 - dividida + dividida / nucleos + custo * nucleos);
```

Com 4 núcleos, 2,27 vezes; com 8, **2,63**; com 16, 2,44. Depois de certo ponto, mais núcleos deixam o programa **mais lento**. Neste modelo, o melhor é 9. No seu programa, só medindo.

</details>

### 10. O programa leva 60 segundos num núcleo, e 80% se divide. Você já usa 16 núcleos. É melhor ir para 32, ou cortar a parte fixa pela metade?

<details>
<summary>Resposta do exercício 10</summary>

Hoje: 12 + 48 ÷ 16 = 15 segundos. Com 32 núcleos: 12 + 1,5 = **13,5**. Com metade da parte fixa: 6 + 3 = **9**. Cortar ganha de longe. Com um núcleo só, seria o contrário: ir para 4 núcleos dá 24 segundos, e cortar a parte fixa dá 54.

</details>

## Como ler
A ordem é uma sugestão nossa, feita pelo sumário:

1. Conceitos e desempenho.
2. Memória cache.
3. Entrada e saída.
4. Paralelismo, quando precisar.

Pule os detalhes de cada processador na primeira leitura. Para subir do circuito ao programa, um andar por vez, veja a [leitura do livro de Tanenbaum e Austin](/biblioteca/organizacao-estruturada-de-computadores).

## Onde encontrar
William Stallings, editora Pearson. Da 10ª edição, lemos só o que está em "O que foi lido". A obra original está na [página da Pearson](https://www.pearson.com/en-us/subject-catalog/p/computer-organization-and-architecture/P200000003394), hoje na 11ª edição, em inglês. Procure também na biblioteca da sua faculdade.

## Para fazer hoje
- [ ] Medi o tempo de um programa meu e anotei qual parte não se divide.
- [ ] Calculei o teto dele com a lei de Amdahl.
- [ ] Refiz a conta do exercício 4 com os tempos de um site que conheço.

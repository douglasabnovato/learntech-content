# Algoritmos: Teoria e Prática, de Cormen, Leiserson, Rivest e Stein (parte 2): guardar respostas e achar caminhos

**O que é.** A 3ª edição brasileira, de 2012, da mesma obra de [Algoritmos, parte 1](/biblioteca/algoritmos-parte-1). Aqui, dois assuntos do meio e do fim: programação dinâmica e grafos.

**Para quem.** Quem fez a parte 1 e quer resolver o que a força bruta não resolve.

**O que foi lido para esta página.** O começo do capítulo 15, com o corte de hastes; a seção 15.3, sobre quando a técnica serve; e partes da 22.2 e da 24.3, sobre busca em largura e Dijkstra. Os problemas e o código são nossos.

## A ideia central: não resolva duas vezes o mesmo pedaço
Alguns problemas se partem em pedaços que **se repetem**. Uma função que chama a si mesma recalcula tudo. Guardar cada resposta muda o jogo.

De quantos modos se sobe uma escada de 40 degraus, de um em um ou de dois em dois?

```js
function modos(n) {
  let [antes, agora] = [1, 1];
  for (let i = 2; i <= n; i++) [antes, agora] = [agora, antes + agora];
  return agora;
}
```

São **165.580.141** modos, achados com 39 contas. A versão que recalcula faria 331.160.281 chamadas para dar o mesmo número.

**Quando serve?** Duas condições:

1. a melhor resposta do todo usa as melhores respostas das partes;
2. as mesmas partes aparecem muitas vezes.

## Exemplo completo: o troco com menos moedas
**Moedas de 1, 3 e 4. Troco de 6.** Pegar sempre a maior dá 4 + 1 + 1: três. O melhor é 3 + 3: **duas**. A pressa, que o livro chama de estratégia gulosa, falhou aqui.

**1. A pergunta menor.** "Quantas moedas para *v*?" Se a última for de 3, faltam as de *v* − 3.

**2. A regra.** melhor(v) = 1 + o menor entre melhor(v − 1), melhor(v − 3) e melhor(v − 4).

**3. A tabela, do pequeno para o grande:**

| Valor | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Moedas | 0 | 1 | 2 | 1 | 1 | 2 | **2** |
| Última | – | 1 | 1 | 3 | 4 | 1 | 3 |

**4. As moedas, e não só a quantidade.** Guarde também a escolha, e volte por ela: no 6, a última foi 3; sobra 3; no 3, foi 3; sobra 0.

```js
function troco(moedas, valor) {
  const melhor = [0, ...Array(valor).fill(Infinity)];
  const ultima = Array(valor + 1).fill(null);
  for (let v = 1; v <= valor; v++) {
    for (const m of moedas) {
      if (m <= v && melhor[v - m] + 1 < melhor[v]) {
        melhor[v] = melhor[v - m] + 1;
        ultima[v] = m;
      }
    }
  }
  if (melhor[valor] === Infinity) return null;
  const lista = [];
  for (let v = valor; v > 0; v -= ultima[v]) lista.push(ultima[v]);
  return lista;
}
```

Sem jeito, devolve `null`: `troco([4], 6)`. **O custo:** valor × quantidade de moedas. Em centavos inteiros, nunca com vírgula.

## Grafos: lugares e ligações
Linhas de ônibus, amigos, páginas com links: tudo é ponto e ligação.

### Menos trechos: busca em largura
Visite todos os vizinhos, depois os vizinhos deles. A primeira vez que você chega é pelo caminho com **menos trechos**.

```js
function caminho(mapa, de, para) {
  const veioDe = new Map([[de, null]]);
  const fila = [de];
  for (const lugar of fila) {
    if (lugar === para) {
      const rota = [];
      for (let x = para; x !== null; x = veioDe.get(x)) rota.unshift(x);
      return rota;
    }
    for (const v of mapa[lugar] ?? []) {
      if (!veioDe.has(v)) {
        veioDe.set(v, lugar);
        fila.push(v);
      }
    }
  }
  return null;
}
```

### Menos minutos: Dijkstra
Quando cada trecho tem um tempo, escolha sempre o lugar **ainda aberto com o menor tempo** e veja se, por ele, os vizinhos ficam mais perto.

```js
function menosMinutos(mapa, de, para) {
  const tempo = { [de]: 0 };
  const fechados = new Set();
  while (true) {
    let aqui = null;
    for (const l of Object.keys(tempo)) {
      if (!fechados.has(l) && (aqui === null || tempo[l] < tempo[aqui])) aqui = l;
    }
    if (aqui === null) return Infinity;
    if (aqui === para) return tempo[aqui];
    fechados.add(aqui);
    for (const [v, minutos] of Object.entries(mapa[aqui] ?? {})) {
      tempo[v] = Math.min(tempo[v] ?? Infinity, tempo[aqui] + minutos);
    }
  }
}
```

**O cuidado:** só vale se nenhum trecho tiver valor negativo. Aqui, a pressa funciona: ninguém chega antes dando uma volta por um lugar mais longe.

## Passo a passo diante de um problema
1. Resolva um caso pequeno à mão.
2. São pontos e ligações? Pense em grafo.
3. É "o melhor" entre muitas combinações? Procure a pergunta menor.
4. As perguntas menores se repetem? Guarde numa tabela.
5. Pensou em "pegar sempre o maior"? Procure um contraexemplo antes de confiar.
6. Teste vazio, impossível e empate.

## Exercícios resolvidos
### 1. Complete a tabela do troco até 9

<details>
<summary>Resposta do exercício 1</summary>

7: **2** (4 + 3). 8: **2** (4 + 4). 9: **3** (3 + 3 + 3, ou 4 + 4 + 1).

</details>

### 2. Com moedas de 1, 5, 10, 25 e 50, a pressa funciona?

<details>
<summary>Resposta do exercício 2</summary>

Para esses valores, sim: conferimos todos os trocos de 1 a 500 contra a tabela. Mas é propriedade **destas** moedas, e não uma regra.

</details>

### 3. A escada à mão
De quantos modos se sobem 5 degraus?

<details>
<summary>Resposta do exercício 3</summary>

1, 2, 3, 5, **8**. O último passo foi de um ou de dois: some os dois anteriores.

</details>

### 4. Menos trechos
Centro liga a Praça e Escola; Praça a Hospital; Escola a Feira; Feira a Hospital e Lago; Hospital a Lago. Do Centro ao Lago?

<details>
<summary>Resposta do exercício 4</summary>

Centro, Praça, Hospital, Lago: **3 trechos**. Pela Escola e pela Feira também são 3. A função devolve o primeiro que acha.

</details>

### 5. Menos minutos
Centro–Praça 10, Praça–Hospital 25, Hospital–Lago 5, Centro–Escola 8, Escola–Feira 12, Feira–Lago 9.

<details>
<summary>Resposta do exercício 5</summary>

Pela Praça, 40. Pela Escola, 8 + 12 + 9 = **29**. O empate de trechos se desfez.

</details>

### 6. Mais trechos pode ser mais rápido?
Acrescente uma linha direta Centro–Lago de 45 minutos.

<details>
<summary>Resposta do exercício 6</summary>

Um trecho só, e a busca em largura a escolheria. Dijkstra continua com os **29**. São perguntas diferentes.

</details>

### 7. A tarde de feira
Oficinas: A das 9h às 12h, B das 9h às 10h, C das 10h às 11h, D das 11h às 13h. Quantas dá para fazer inteiras?

<details>
<summary>Resposta do exercício 7</summary>

Escolha sempre a que **termina primeiro**: B, C e D, **três**. Aqui a pressa funciona. Quem começa pela A, que também abre às 9h, só faz ela: a D já terá começado.

</details>

### 8. E se cada oficina valer pontos?
A vale 10, e as outras, 2 cada.

<details>
<summary>Resposta do exercício 8</summary>

Terminar primeiro dá 6 pontos. A sozinha dá **10**. Com pesos, a pressa falha, e volta a tabela.

</details>

### 9. Isto é programação dinâmica?
Achar o maior número de uma lista.

<details>
<summary>Resposta do exercício 9</summary>

Não precisa: não há pedaços repetidos. Uma passada resolve.

</details>

## Onde encontrar
Cormen, Leiserson, Rivest e Stein, editora Elsevier. Lemos a 3ª edição brasileira, de 2012. A obra original está na [página da MIT Press](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/), hoje na 4ª edição, em inglês.

## Para fazer hoje
- [ ] Preenchi a tabela do troco à mão até o 9.

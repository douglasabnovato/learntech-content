# React: o que guardar e o que calcular

**O que é.** Uma tela pequena que responde ao clique, e uma consulta ao banco: as duas pontas de um projeto web.

**Para quem.** Quem sabe um pouco de JavaScript e quer montar a primeira tela que muda.

**O que foi lido.** O código de dois projetos pequenos e parte dos slides sobre bancos de dados de um bootcamp gratuito, com oito mentorias ao vivo. Os exemplos e os exercícios são nossos.

## A ideia central: guarde o mínimo
No React, a tela é desenhada a partir do **estado**: os valores que ele guarda e vigia. Mudou o estado, ele desenha de novo.

Uma variável comum não avisa ninguém:

```jsx
function Errado() {
  let fichas = 0;
  return <button onClick={() => { fichas = fichas + 1; }}>{fichas}</button>;
}
```

O número muda na memória, e a tela continua no 0.

**Duas perguntas resolvem quase tudo:**

1. A tela depende desse valor, e ele muda? É **estado**.
2. Dá para calcular a partir do que já está guardado? Então **não** guarde. A [documentação do React](https://react.dev/learn/choosing-the-state-structure) recomenda o mesmo.

Quem guarda o total e também a quantidade um dia atualiza só um dos dois.

## Exemplo completo: as fichas da festa
Cada ficha custa R$ 4, e cada pessoa leva no máximo 10.

```jsx
import { useReducer } from 'react';

export function mudar(fichas, acao) {
  if (acao === 'mais') return Math.min(fichas + 1, 10);
  if (acao === 'menos') return Math.max(fichas - 1, 0);
  return fichas;
}

export function Fichas() {
  const [fichas, agir] = useReducer(mudar, 0);
  const total = fichas * 4;
  return (
    <section aria-label="Fichas">
      <button onClick={() => agir('menos')} disabled={fichas === 0} aria-label="Tirar uma ficha">−</button>
      <output>{fichas}</output>
      <button onClick={() => agir('mais')} disabled={fichas === 10} aria-label="Pôr uma ficha">+</button>
      <p>Total: R$ {total},00</p>
    </section>
  );
}
```

**1. O estado é um só:** `fichas`. O total e os botões apagados são calculados a cada desenho, e por isso nunca discordam.

**2. A regra mora fora da tela.** `mudar` recebe o valor de agora e a ação, e devolve o próximo. Dá para testar sem abrir o navegador: `mudar(10, 'mais')` é 10, e `mudar(0, 'menos')` é 0.

**3. O botão diz o que faz.** Um leitor de tela lê "Pôr uma ficha", e não só "mais".

## E os dados, onde ficam?
O estado some quando a página fecha. Para durar, vá ao banco. Antes de escolher um, pergunte **como você vai consultar**:

| Situação | Comece por |
|---|---|
| vendas, matrículas, dinheiro | relacional |
| ficha que muda muito de formato | documentos |
| sessão, contador, resposta por código | chave e valor |
| caminhos entre pessoas e coisas | grafo |

Na dúvida, relacional: ele protege as regras e responde a perguntas que você ainda não fez.

## Segundo exemplo: quem está com livro atrasado?
Uma biblioteca empresta por 14 dias. Hoje é 10 de junho.

```sql
CREATE TABLE leitor (id INTEGER PRIMARY KEY, nome TEXT NOT NULL);
CREATE TABLE emprestimo (
  id INTEGER PRIMARY KEY,
  leitor_id INTEGER NOT NULL REFERENCES leitor(id),
  livro TEXT NOT NULL,
  saida TEXT NOT NULL,
  volta TEXT
);
INSERT INTO leitor VALUES (1, 'Ana'), (2, 'Beto'), (3, 'Cida');
INSERT INTO emprestimo VALUES
  (1, 1, 'O Barco', '2026-05-20', NULL),
  (2, 2, 'A Lua', '2026-05-01', '2026-05-30'),
  (3, 3, 'O Rio', '2026-06-01', NULL),
  (4, 1, 'O Trem', '2026-05-27', NULL);
```

No SQLite:

```sql
SELECT l.nome, e.livro, date(e.saida, '+14 days') AS prazo
FROM emprestimo e JOIN leitor l ON l.id = e.leitor_id
WHERE e.volta IS NULL AND date(e.saida, '+14 days') < '2026-06-10'
ORDER BY prazo;
```

| nome | livro | prazo |
|---|---|---|
| Ana | O Barco | 2026-06-03 |

*O Trem* vence **no dia** 10: ainda não está atrasado. Beto já devolveu.

Repare que o prazo também não está guardado: é calculado pela saída. A regra da tela vale para o banco.

## Exercícios resolvidos
### 1. Numa busca de livros, o que é estado: o texto digitado, a lista filtrada ou o número de resultados?

<details>
<summary>Resposta do exercício 1</summary>

Só o **texto digitado**. A lista filtrada sai dele e da lista completa, e o número de resultados é o tamanho da filtrada.

</details>

### 2. Com 9 fichas, chegam dois "mais" seguidos. Quanto fica o total?

<details>
<summary>Resposta do exercício 2</summary>

De 9 para 10, e de 10 para 10: o limite segura. Total: 10 × 4 = **R$ 40**.

</details>

### 3. Com `useState` e 3 fichas, um clique chama `setFichas(fichas + 1)` duas vezes. O que aparece?

<details>
<summary>Resposta do exercício 3</summary>

**4**, e não 5. Naquele clique, `fichas` vale 3 nas duas linhas. Para somar sobre o valor mais novo, passe uma função: `setFichas((f) => f + 1)`, duas vezes, dá **5**.

</details>

### 4. Acrescente a ação "zerar"

<details>
<summary>Resposta do exercício 4</summary>

Uma linha em `mudar`, antes do último `return`:

```js
if (acao === 'zerar') return 0;
```

E um botão que chama `agir('zerar')`. O total e os botões se acertam sozinhos.

</details>

### 5. De cada 5 fichas, uma sai de graça. O que muda?

<details>
<summary>Resposta do exercício 5</summary>

Só a conta do total. O estado continua o mesmo:

```js
const totalComBrinde = (fichas) => (fichas - Math.floor(fichas / 5)) * 4;
```

Com 4 fichas, R$ 16. Com 5, também **R$ 16**. Com 10, R$ 32. Avise na tela quem parou na quarta: a próxima é de graça.

</details>

### 6. Este redutor põe um item na lista, e a tela não muda. Por quê?

```js
function comErro(lista, item) {
  lista.push(item);
  return lista;
}
```

<details>
<summary>Resposta do exercício 6</summary>

Ele devolve a **mesma** lista, só que mexida. O React compara, vê a mesma e não desenha de novo. Devolva uma lista nova:

```js
function certo(lista, item) {
  return [...lista, item];
}
```

</details>

### 7. No dia 11 de junho, quem aparece na consulta?

<details>
<summary>Resposta do exercício 7</summary>

Ana, **duas vezes**: *O Barco* e *O Trem*. A consulta lista empréstimos, e não pessoas.

</details>

### 8. Quem devolveu com atraso, e quantos dias?

<details>
<summary>Resposta do exercício 8</summary>

```sql
SELECT l.nome, julianday(e.volta) - julianday(e.saida) - 14 AS dias
FROM emprestimo e JOIN leitor l ON l.id = e.leitor_id
WHERE e.volta > date(e.saida, '+14 days');
```

Beto: o prazo era 15 de maio, e ele devolveu no dia 30. **15 dias**.

</details>

### 9. Alguém trocou `IS NULL` por `= NULL`. O que a consulta devolve?

<details>
<summary>Resposta do exercício 9</summary>

**Nada**, e sem erro. `NULL` quer dizer "não sei", e comparar com "não sei" nunca dá verdadeiro. Ausência se testa com `IS NULL`.

</details>

### 10. Quantos livros estão com cada leitor, contando quem não tem nenhum?

<details>
<summary>Resposta do exercício 10</summary>

```sql
SELECT l.nome, COUNT(e.id) AS livros
FROM leitor l LEFT JOIN emprestimo e ON e.leitor_id = l.id AND e.volta IS NULL
GROUP BY l.id ORDER BY l.nome;
```

Ana 2, Beto **0**, Cida 1. A condição fica no `ON`. Se fosse para o `WHERE`, Beto sumiria: o empréstimo dele, já devolvido, seria cortado, e a linha dele iria junto.

</details>

## Para fazer hoje
- [ ] Achei no meu código um estado que podia ser calculado.
- [ ] Pus a regra de uma tela numa função e testei sem abrir o navegador.
- [ ] Rodei a consulta dos atrasados com outra data.

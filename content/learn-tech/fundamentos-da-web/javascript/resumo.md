# JavaScript

## A aula em cinco linhas
- JavaScript dá **comportamento** à página: reage, calcula, busca e muda o que se vê.
- Comece com `const`. Use `let` só para o que troca de valor.
- Compare com `===`, e converta os textos antes de fazer contas.
- Num programa de tela: o **evento** muda o **estado**, e o estado redesenha a **tela**.
- O que demora, como a rede, devolve uma **promessa**. Espere com `await` e confira se deu certo.

# A linguagem

## De onde veio
O padrão se chama **ECMAScript**, e JavaScript é o nome do dia a dia.

| Edição | Ano | O que marcou |
|---|---|---|
| 1ª, 2ª e 3ª | 1997, 1998 e 1999 | o começo. A 3ª trouxe `try/catch` |
| 4ª | nunca saiu | não houve acordo |
| 5ª | 2009 | modo estrito, JSON, `map` e `filter` |
| 6ª, ou ES2015 | 2015 | `let`, `const`, classes, módulos, promessas |
| uma por ano | desde 2015 | mudanças pequenas |

Hoje ela roda no navegador, no servidor e no terminal (com o Node.js), em aplicativos de celular, jogos e aparelhos. Java é outra linguagem.

## Onde escrever
```html
<script src="pagina.js" defer></script>
```
Com `defer`, o navegador baixa o arquivo sem parar a página e só o executa depois de ler todo o HTML. Sem isso, o código no `<head>` procura elementos que ainda não existem.

## Ver o que acontece
Aperte F12 e abra o **Console**. No terminal, use `node arquivo.js`.
```js
console.log("total:", total);
// Um comentário explica o porquê. O navegador o ignora.
/* Este pode ocupar
   várias linhas. */
```

# Valores

## Guardar
| Palavra | Troca de valor? | Vale em |
|---|---|---|
| `const` | não | dentro das chaves onde nasceu |
| `let` | sim | dentro das chaves onde nasceu |
| `var` | sim | na função inteira. É a forma antiga: evite |

`const` prende o **nome**, e não o conteúdo. Um objeto ou uma lista declarados com `const` ainda mudam por dentro.

## Tipos
| Tipo | Exemplo |
|---|---|
| `string` | `"Ana"`, `'Ana'`, `` `Olá, ${nome}` `` |
| `number` | `7`, `7.5`. É um tipo só, com ou sem casas |
| `boolean` | `true`, `false` |
| `undefined` | ainda sem valor |
| `null` | vazio de propósito |
| `object` | `{ nome: "Ana" }`, `[1, 2]`, funções à parte |

Há ainda `bigint`, para inteiros enormes, e `symbol`.

O `+` soma números e **junta** textos. Basta um lado ser texto: `"5" + 3` é `"53"`. O valor de um campo da página é sempre texto: use `Number(campo.value)`.

`0.1 + 0.2` não dá exatamente `0.3`. Para dinheiro, conte em centavos.

## Comparar
Use `===` e `!==`. O `==` converte antes: `"" == 0` é verdadeiro.

Num `if`, contam como **falso**: `false`, `0`, `""`, `null`, `undefined` e `NaN` (e as variações do zero, `-0` e `0n`). O resto conta como verdadeiro, até `"0"` e `[]`.

## Decidir e repetir
```js
if (nota >= 5) {
  console.log("Passou");
} else {
  console.log("Não passou");
}

const situacao = nota >= 5 ? "Passou" : "Não passou"; // o mesmo, numa linha

for (const aluno of alunos) {
  console.log(aluno);
}
```
A segunda forma é o **operador ternário**. Serve para escolher entre dois valores. Não ponha um dentro do outro.

# Funções
```js
function desconto(preco, taxa = 10) {
  return preco - (preco * taxa) / 100;
}
desconto(200, 25); // 150

const dobro = (n) => n * 2; // forma curta
```
- `preco` e `taxa` são os **parâmetros**: os nomes na declaração.
- `200` e `25` são os **argumentos**: os valores na chamada.
- `return` devolve o resultado e encerra. Sem ele, a função devolve `undefined`.

O que nasce dentro da função não existe fora. Ela enxerga o que está em volta.

# Listas e objetos

## Objetos
```js
const produto = { nome: "Pão", preco: 1.5 };
produto.nome;              // "Pão"
produto.estoque = 20;      // cria o campo
const caro = { ...produto, preco: 2 }; // copia e troca um campo
```

## Listas
Podem misturar tipos, mas é mais fácil quando não misturam. Começam do 0.

| Método | Faz | Muda a original? |
|---|---|---|
| `map(f)` | transforma cada item | não |
| `filter(f)` | fica com os que passam | não |
| `find(f)` | devolve o primeiro que passa | não |
| `reduce(f, inicio)` | junta tudo num valor | não |
| `concat(outra)`, `[...a, ...b]` | une listas | não |
| `toSorted(f)` | põe em ordem, numa lista nova | não |
| `push`, `splice`, `sort` | inclui, tira ou insere, ordena | **sim** |

`sort()` sem função ordena como texto: `[10, 9, 1]` vira `[1, 10, 9]`. Para números, `sort((a, b) => a - b)`.

## Imutabilidade
É não mudar o que já existe: cria-se uma versão nova. Assim, comparar o antes e o depois é fácil, e ninguém é pego de surpresa. O React depende disso.

# Na página

## O DOM
O navegador transforma o HTML numa árvore de objetos, o **DOM**. O código lê e muda essa árvore, e a tela acompanha.
```js
const aviso = document.querySelector(".aviso");
aviso.textContent = "Fechada";
aviso.classList.add("alerta");
```
Se nada casar com o seletor, vem `null`, e o próximo ponto dá erro: *Cannot read properties of null*.

**Use `textContent` para textos.** O `innerHTML` lê o texto como HTML: se ele veio de uma pessoa, pode trazer código junto. É uma falha de segurança comum, chamada XSS.

## Eventos
```js
let conta = 0;
botao.addEventListener("click", () => {
  conta = conta + 1;
  tela.textContent = conta;
});
```
Passe a função **sem parênteses**. Com `mudar()`, ela rodaria já, e o botão ficaria sem nada.

Num formulário, ouça o `submit` dele, e não o `click` do botão: assim o Enter também funciona. `evento.preventDefault()` evita que a página recarregue.

O [exemplo](/fundamentos-da-web/javascript/exemplo/index.html) tem os dois exercícios clássicos: o contador e a lista de tarefas.

# Esperar

## Promessas
```js
async function buscarPrecos() {
  const resposta = await fetch("/precos.json");
  if (!resposta.ok) throw new Error(`Falhou: ${resposta.status}`);
  return resposta.json();
}
```
`fetch` devolve uma **promessa**: um valor que chega depois. `await` espera sem travar a página. Uma função com `async` também devolve uma promessa.

O `fetch` só falha sozinho se não houver resposta: a rede caiu, ou o navegador bloqueou o pedido. Um 404 é uma resposta: por isso a pergunta `resposta.ok`.

## A ordem
O código principal roda até o fim. Depois vêm as promessas prontas, e por último os relógios, como `setTimeout`. Um cálculo longo no código principal trava tudo: cliques, rolagem e as próprias filas.

# Conferir com testes
```js
import assert from "node:assert/strict";
import test from "node:test";

test("subtrai", () => {
  assert.equal(subtrair(5, 2), 3);
});
```
Um teste chama a função com valores conhecidos e confere o resultado. O Node já traz isso. Outras ferramentas escrevem `expect(subtrair(5, 2)).toBe(3)`, com a mesma ideia. Teste a borda também: zero, vazio, negativo.

Separe as **regras** da **tela**, como em `exemplo/tarefas.js`. Regra sem tela se testa em milissegundos.

# Depois do básico

## Bibliotecas e frameworks
| Nome | O que é |
|---|---|
| React | biblioteca para montar a tela em componentes |
| Vue | framework com a mesma ideia, que se adota aos poucos |
| Angular | framework completo, com quase tudo decidido |
| jQuery | biblioteca antiga, ainda em muitos sites. Boa parte do que ela fazia o navegador já faz |

Aprenda a linguagem antes: os quatro são JavaScript por baixo.

## Trabalho
Vagas de entrada costumam pedir para mostrar o que se sabe fazer. Dois ou três projetos pequenos, no ar, com o código aberto e um texto que explica as escolhas, dizem mais que uma lista de cursos.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| a linguagem é interpretada | os navegadores também compilam durante a execução, como na [aula de Linguagens e algoritmos](/fundamentos-da-web/linguagens-e-algoritmos) |
| `x.concat("duck")` não respeita a imutabilidade | respeita: devolve uma lista nova, e `x` não muda. |
| a história do padrão para em 2015 | desde então sai uma edição por ano |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. O que mostra `console.log("2" * "3", "2" + "3")`?
2. `const lista = []; lista.push(1);` dá erro?
3. Por que `botao.addEventListener("click", salvar())` não funciona?

<details>
<summary>Respostas</summary>

1. `6 23`: o `*` converte para número, e o `+` junta os textos.
2. Não. O nome continua na mesma lista, que mudou por dentro.
3. Porque `salvar()` roda na hora, e o botão recebe o que ela devolveu.

</details>

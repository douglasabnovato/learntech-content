# React e Redux

## A aula em cinco linhas
- O React monta a tela com **componentes**: funções que recebem dados e devolvem o que mostrar.
- **Props** vêm de fora e só se leem. **Estado** é o que o componente guarda e muda.
- Mudou o estado, o React chama a função de novo e troca na página só o que ficou diferente.
- Nunca mude listas e objetos por dentro: crie **outros**.
- O **Redux** junta num lugar só o estado que muitos componentes usam. Nem todo projeto precisa.

# Começar

## A ferramenta
O navegador não entende JSX. Uma ferramenta de **build** troca o JSX por JavaScript, junta os arquivos e recarrega a página a cada mudança. Já se montou isso à mão, com Webpack e Babel. Hoje o caminho curto é o **Vite**:
```bash
npm create vite@latest minha-pagina -- --template react
cd minha-pagina
npm install
npm run dev
```
Este comando baixa pacotes. A aula não o executou.

| Arquivo | Para que serve |
|---|---|
| `index.html` | tem a `<div id="root">`, quase vazia |
| `src/main.jsx` | liga o React a essa `div` |
| `src/App.jsx` | o primeiro componente |

```jsx
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(<App />);
```

## JSX
Parece HTML e vira uma chamada de função, que devolve um **objeto** descrevendo a tela.

| No HTML | No JSX |
|---|---|
| `class="topo"` | `className="topo"` |
| `for="nome"` | `htmlFor="nome"` |
| `onclick="..."` | `onClick={funcao}` |
| `style="color: red"` | `style={{ color: "red" }}` |
| `<br>` | `<br />` |

Entre chaves vai qualquer expressão. Texto digitado por alguém aparece como texto, nunca como HTML.

# Componentes

## Props
```jsx
function Saudacao({ nome, children }) {
  return <p>Olá, {nome}! {children}</p>;
}

<Saudacao nome="Bia">Tudo bem?</Saudacao>
```
- O nome começa com letra maiúscula. Com minúscula, o React procura uma tag.
- O componente devolve um item só. Para devolver vários, use um **fragmento**: `<>...</>`.
- `children` é o que fica entre as tags.
- Um arquivo pode ter um `export default` e vários `export` com nome.

Componentes que só mostram, como `Botao` e `Cartao`, são fáceis de reaproveitar. Deixe as regras e o estado nos que ficam acima.

## Estado
```jsx
const [n, setN] = useState(0);
```
`n` é o valor neste desenho. `setN` pede outro desenho com outro valor. Dentro da mesma função, `n` continua igual até o fim.

Se o novo valor depende do antigo, passe uma função: `setN((x) => x + 1)`.

| Quero | Escreva |
|---|---|
| pôr na lista | `setItens([...itens, novo])` |
| tirar | `setItens(itens.filter((i) => i.id !== id))` |
| mudar um item | `setItens(itens.map((i) => (i.id === id ? { ...i, feito: true } : i)))` |
| mudar um campo | `setPessoa({ ...pessoa, cidade: "Natal" })` |

O que dá para calcular não precisa de estado: o total sai da lista.

## Listas e key
Cada item de uma lista precisa de uma `key`, única entre os irmãos e sempre a mesma para o mesmo item. Use o `id` dos dados. A posição só serve se a lista nunca muda de ordem.

## Mostrar às vezes
```jsx
{logado ? <Sair /> : <Entrar />}
{itens.length > 0 && <Lista itens={itens} />}
```
Cuidado com `itens.length && ...`: com a lista vazia, aparece um 0.

## Campos
Num campo **controlado**, o valor vem do estado, e o `onChange` o atualiza:
```jsx
<input value={nome} onChange={(e) => setNome(e.target.value)} />
```
Num campo **não controlado**, o navegador guarda o valor, e você lê no envio, com `new FormData(form)`. Serve bem para formulários simples.

Use `<form onSubmit={...}>`: o Enter e o leitor de tela já funcionam. Dentro da função, chame `evento.preventDefault()`, para a página não recarregar.

## Dois componentes, um valor
Ponha o estado no componente que está acima dos dois. O valor desce por props, e o pedido de mudança sobe por uma função.

Passar a mesma prop por muitos níveis cansa. Para isso há o contexto, na [aula de React Hooks](/fundamentos-da-web/react-hooks).

## Classes
Até o começo de 2019, estado só existia em componentes de classe. Elas ainda funcionam, e você vai encontrá-las em projetos antigos:

| Em classe | Hoje |
|---|---|
| `this.state = { n: 0 }` | `useState(0)` |
| `this.setState({ n: 1 })` | `setN(1)` |
| `this.props.nome` | `nome`, nas props |
| `this.mudar = this.mudar.bind(this)` | não precisa |

`this.setState` junta o que você passa com o estado que havia. `setN` **troca** o valor inteiro.

# Redux

## Quando usar
Quando muitos componentes, distantes uns dos outros, leem e mudam os mesmos dados. Para um formulário ou uma tela, `useState` basta.

A ideia vem do **Flux**: os dados andam numa direção só.

| Peça | O que é |
|---|---|
| loja (*store*) | guarda o estado |
| ação | um objeto que conta o que aconteceu: `{ type, payload }` |
| *dispatch* | entrega a ação à loja |
| redutor (*reducer*) | recebe o estado e a ação, e devolve o próximo estado |
| seletor | escolhe um pedaço do estado |

## O redutor
```js
function tarefas(estado = [], acao) {
  switch (acao.type) {
    case "tarefas/criada":
      return [...estado, acao.payload];
    default:
      return estado;
  }
}
```
Três regras:
1. não muda o estado que recebeu: devolve outro;
2. só calcula. Nada de rede, relógio ou sorteio;
3. ação desconhecida devolve o mesmo estado.

É por isso que dá para voltar no tempo: os estados antigos continuam inteiros.

## Ligar ao React
```jsx
const itens = useSelector((estado) => estado.tarefas);
const dispatch = useDispatch();
dispatch({ type: "tarefas/criada", payload: tarefa });
```
Um `<Provider store={store}>` em volta do aplicativo entrega a loja a todos. O `connect` faz o mesmo e aparece em código antigo.

## Hoje: Redux Toolkit
É a forma indicada pela própria equipe do Redux. Escreve ações e redutor de uma vez:
```js
import { configureStore, createSlice } from "@reduxjs/toolkit";

const tarefas = createSlice({
  name: "tarefas",
  initialState: [],
  reducers: {
    criada: (estado, acao) => { estado.push(acao.payload); },
  },
});
export const { criada } = tarefas.actions;
export const store = configureStore({ reducer: { tarefas: tarefas.reducer } });
```
O `push` aqui é permitido: o Toolkit usa uma biblioteca, a Immer, que transforma a mudança num estado novo. Fora do `createSlice`, a regra continua valendo. Este trecho não foi executado.

## Esperar pela rede
O redutor não espera. Um **middleware** fica entre o `dispatch` e o redutor. O mais usado é o **thunk**, que aceita uma função no lugar da ação. Ele já vem no Toolkit:
```js
const buscar = () => async (dispatch) => {
  dispatch({ type: "livros/pedidos" });
  try {
    const resposta = await fetch("/livros");
    if (!resposta.ok) throw new Error(`Falhou: ${resposta.status}`);
    dispatch({ type: "livros/chegaram", payload: await resposta.json() });
  } catch (erro) {
    dispatch({ type: "livros/falharam", payload: erro.message });
  }
};
```

# Um aplicativo inteiro
Um aplicativo completo tem servidor, banco e telas. As peças:

| Peça | Papel |
|---|---|
| servidor e API | veja a [aula de Node.js e APIs](/fundamentos-da-web/nodejs-e-apis) |
| banco de dados | veja a [aula de Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql) |
| CORS | o servidor diz quais outros sites podem chamá-lo. Libere só os seus, nunca todos |
| rotas (React Router) | cada endereço mostra um componente, sem recarregar a página |
| entrar | o servidor confere a senha e devolve uma prova. Quem confere a permissão é sempre o servidor |

A prova de entrada fica melhor num cookie `HttpOnly`, que o JavaScript não lê. No `localStorage`, um script estranho na página conseguiria pegá-la.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| `ReactDOM.render(...)` | saiu no React 19. Use `createRoot(...).render(...)` |
| Webpack 1 e Babel 6, montados à mão | versões de 2017. Hoje, Vite ou um framework |
| `payload: e.target.value` no passo do contador | é texto: 1 + "2" dá "12". Use `Number(e.target.value)` |
| `combinereducers(...)` | `combineReducers`, com R maiúsculo |
| `request = axios.get(...)`, sem `const` | num módulo, dá erro: a variável não existe |
| `React.cloneElement` para passar props aos filhos | funciona, mas é considerado frágil. Use props, ou contexto |
| prop-types para conferir as props | o React 19 ignora em silêncio. Use TypeScript |
| `createStore` e `connect` | continuam funcionando. Em projeto novo, Redux Toolkit e os hooks |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Por que `itens.push(x); setItens(itens)` não muda a tela?
2. Duas chamadas de `setN(n + 1)` no mesmo clique somam quanto?
3. Um redutor pode chamar `fetch`?

<details>
<summary>Respostas</summary>

1. É a mesma lista. O React compara a de antes com a de agora e não vê diferença.
2. Soma 1. As duas usam o mesmo `n`.
3. Não. Ele só calcula. A espera vai num thunk.

</details>

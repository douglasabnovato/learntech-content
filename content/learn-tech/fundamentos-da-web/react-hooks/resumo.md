# React Hooks

## A aula em cinco linhas
- Um **hook** é uma função que dá a um componente algo do React: estado, efeito, contexto. O nome começa com `use`.
- Chame hooks sempre no começo do componente, na mesma ordem, nunca dentro de `if` ou laço.
- **Efeito** é para falar com o que está fora do React. Quase todo o resto não precisa dele.
- O efeito devolve uma **limpeza**, que roda antes do próximo efeito e quando o componente some.
- Regras repetidas viram um **hook seu**.

# Por que hooks
Antes da versão 16.8, de fevereiro de 2019, só classes tinham estado. A mesma tarefa ficava espalhada em três métodos, e era difícil reaproveitar uma regra com estado. Com hooks, cada assunto fica junto, e a regra vira uma função.

## As regras
1. Só dentro de um componente ou de outro hook.
2. Sempre no nível de cima: antes de qualquer `return`, fora de `if`, laço e função interna.

O motivo: o React guarda os valores **pela ordem** das chamadas. O pacote `eslint-plugin-react-hooks` avisa quando você erra.

# Os hooks do dia a dia

## useState
```jsx
const [n, setN] = useState(0);
```
| Forma | Quando |
|---|---|
| `setN(5)` | o valor não depende do anterior |
| `setN((x) => x + 1)` | depende |
| `useState(() => ler())` | o valor inicial demora para calcular |

## useEffect
```jsx
useEffect(() => {
  const id = setInterval(marcar, 1000);
  return () => clearInterval(id);
}, []);
```
Serve para relógios, conexões, eventos da janela e bibliotecas que não são React.

| Lista | Roda depois |
|---|---|
| sem lista | de todo desenho |
| `[]` | do primeiro |
| `[id]` | do primeiro, e quando `id` mudar |

- Ponha na lista tudo o que o efeito usa e pode mudar. Não esconda um item para o efeito rodar menos: ele passa a trabalhar com um valor velho.
- A função do efeito não pode ser `async`. Crie uma função `async` dentro dela e chame.
- Em desenvolvimento, com `StrictMode`, o React roda efeito, limpeza e efeito de novo ao montar. É de propósito: mostra a limpeza que falta.

**Quando não usar:**

| Quero | Em vez de efeito |
|---|---|
| calcular algo a partir do estado | calcule no próprio componente |
| reagir a um clique | faça na função do clique |
| recomeçar um componente quando o `id` muda | passe `key={id}` |

**Buscar dados** num efeito funciona, mas trate a resposta que chega tarde (veja a cena). Em projetos maiores, um framework ou uma biblioteca de busca já cuida disso.

## useContext
```jsx
const Tema = createContext("claro");
<Tema.Provider value={tema}>...</Tema.Provider>
const tema = useContext(Tema);
```
Evita passar a mesma prop por muitos níveis. Bom para tema, idioma e pessoa conectada. Quando o valor muda, todos os que o leem são desenhados de novo.

- Desde o React 19, `<Tema value={tema}>` também funciona.
- Antes dos hooks, lia-se com `<Tema.Consumer>`. Ainda aparece em código antigo.

## useRef
Uma caixa com um campo `current`, que sobrevive aos desenhos. Mudar a caixa **não** desenha de novo. Dois usos:
```jsx
const campo = useRef(null);
<input ref={campo} />        // o elemento da página: campo.current.focus()

const relogio = useRef(null); // um valor que não aparece na tela
```
Não leia nem mude `current` enquanto o componente é desenhado. Faça isso em cliques e efeitos.

## useReducer
Para um estado com vários campos que mudam juntos, ou muitas ações:
```jsx
const [estado, dispatch] = useReducer(redutor, inicial);
```
O terceiro parâmetro, opcional, é uma função que calcula o estado inicial a partir do segundo.

# Desempenho

## memo, useMemo, useCallback
Quando um componente é desenhado, os filhos também são. Quase sempre é rápido, e não há nada a fazer.

| Ferramenta | O que guarda |
|---|---|
| `memo(Componente)` | não desenha se as props forem as mesmas |
| `useMemo(() => conta(x), [x])` | o resultado de uma conta |
| `useCallback(f, [x])` | a própria função |

Um objeto ou função criado no desenho é sempre novo. Por isso, `memo` sozinho não adianta quando uma prop é uma função: junte `useCallback`. Experimente na página.

Meça antes de usar. O **React Compiler**, uma ferramenta de build, faz boa parte disso sozinho.

# Os menos comuns

## useLayoutEffect
Igual ao `useEffect`, mas roda **antes** de o navegador pintar. Só para medir um elemento e corrigir a posição sem piscar. Ele atrasa a tela. Numa página montada no servidor, ele não roda lá.

## ref para um componente seu
Desde o React 19, `ref` é uma prop como as outras:
```jsx
function Campo({ rotulo, ref }) {
  return <label>{rotulo} <input ref={ref} /></label>;
}
```
Até o 18, era preciso embrulhar o componente em `forwardRef`.

## useImperativeHandle
Entrega ao pai só alguns comandos, em vez do elemento inteiro:
```jsx
useImperativeHandle(ref, () => ({ limpar: () => setTexto("") }), []);
```
Use pouco. Quase sempre uma prop resolve.

## useDebugValue
Põe uma etiqueta num hook seu, visível nas ferramentas do React no navegador. Não muda nada na página.

# Hooks seus
```jsx
function useLargura() {
  const [largura, setLargura] = useState(window.innerWidth);
  useEffect(() => {
    const medir = () => setLargura(window.innerWidth);
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);
  return largura;
}
```
Cada componente que o chama ganha o próprio estado: o hook compartilha a **regra**, não o valor.

# Depois da versão 16.13.1
Muitos textos param nela. Vieram depois, entre outros:

| Hook | Para que serve |
|---|---|
| `useId` | um `id` único, para ligar `label` e campo |
| `useTransition` e `useDeferredValue` | manter a digitação leve enquanto algo lento é desenhado |
| `useSyncExternalStore` | ler dados que moram fora do React |
| `useActionState` e `useOptimistic` | formulários que falam com o servidor |
| `useEffectEvent` | usar o valor mais novo num efeito, sem rodá-lo de novo |
| `use` | ler um contexto ou uma promessa. É o único que pode ficar dentro de um `if` |

# Enganos comuns
| Costuma-se ler | O certo hoje |
|---|---|
| `forwardRef` para receber `ref` | desde o React 19, `ref` é uma prop |
| `useDebugValue` é o último hook | era, na 16.13.1. Hoje há muitos outros |
| `memo`, `useMemo` e `useCallback` à mão | continuam valendo, e o React Compiler faz boa parte |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Por que um hook não pode ficar dentro de um `if`?
2. O que acontece com um `setInterval` sem limpeza quando o componente some?
3. O total de um carrinho deve ficar num efeito que chama `setTotal`?

<details>
<summary>Respostas</summary>

1. O React encontra cada valor pela ordem das chamadas. O `if` muda a ordem.
2. Continua rodando, e gastando, sem ninguém para ver.
3. Não. Calcule no componente, a partir dos itens. Com o efeito, há um desenho a mais e um momento com o total errado.

</details>

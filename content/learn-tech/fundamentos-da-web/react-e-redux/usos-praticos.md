# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Pôr React num pedaço de uma página pronta
O React não precisa cuidar da página toda. Basta um elemento vazio:
```jsx
const lugar = document.getElementById("comentarios");
if (lugar) createRoot(lugar).render(<Comentarios post={lugar.dataset.post} />);
```

## 2. Um formulário sem estado
```jsx
function Contato() {
  function enviar(evento) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget));
    console.log(dados);
  }
  return (
    <form onSubmit={enviar}>
      <label>E-mail <input name="email" type="email" required /></label>
      <button>Enviar</button>
    </form>
  );
}
```
O próprio navegador guarda os valores e confere o e-mail.

## 3. Guardar o estado da loja
```js
store.subscribe(() => localStorage.setItem("tarefas", JSON.stringify(store.getState().tarefas)));
```
Ao abrir a página, leia de volta e passe como estado inicial. Não guarde ali senhas nem provas de entrada.

# Fontes
| Assunto | Fonte |
|---|---|
| Começar com Vite | [Vite, Getting Started](https://vite.dev/guide/) e [React sem framework](https://react.dev/learn/build-a-react-app-from-scratch) |
| `createRoot` | [createRoot](https://react.dev/reference/react-dom/client/createRoot) |
| O que mudou no React 19 | [React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) |
| Listas e key | [Rendering Lists](https://react.dev/learn/rendering-lists) |
| Vários pedidos seguidos | [Queueing State Updates](https://react.dev/learn/queueing-a-series-of-state-updates) |
| Listas no estado | [Updating Arrays](https://react.dev/learn/updating-arrays-in-state) |
| Condições | [Conditional Rendering](https://react.dev/learn/conditional-rendering) |
| Campos | [input](https://react.dev/reference/react-dom/components/input) |
| Um valor para dois | [Sharing State](https://react.dev/learn/sharing-state-between-components) |
| Fragmento | [Fragment](https://react.dev/reference/react/Fragment) |
| `cloneElement` e classes | [cloneElement](https://react.dev/reference/react/cloneElement) e [Component](https://react.dev/reference/react/Component) |
| Peças do Redux | [Redux Essentials](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) e [Style Guide](https://redux.js.org/style-guide/) |
| Redux Toolkit | [Why Redux Toolkit is How To Use Redux Today](https://redux.js.org/introduction/why-rtk-is-redux-today) |
| Quando usar | [Redux FAQ](https://redux.js.org/faq/general) |
| Hooks do Redux | [React Redux, Hooks](https://react-redux.js.org/api/hooks) |
| Flux | [In-Depth Overview](https://facebookarchive.github.io/flux/docs/in-depth-overview) |

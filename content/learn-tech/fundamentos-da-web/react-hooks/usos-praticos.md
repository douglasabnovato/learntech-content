# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Saber se há internet
```jsx
function useConectado() {
  return useSyncExternalStore(
    (avisar) => {
      window.addEventListener("online", avisar);
      window.addEventListener("offline", avisar);
      return () => {
        window.removeEventListener("online", avisar);
        window.removeEventListener("offline", avisar);
      };
    },
    () => navigator.onLine,
  );
}
```
A função que se inscreve fica melhor fora do componente, para não ser criada de novo a cada desenho.

## 2. Fechar com Esc
```jsx
function useEsc(fechar) {
  useEffect(() => {
    const ouvir = (e) => e.key === "Escape" && fechar();
    document.addEventListener("keydown", ouvir);
    return () => document.removeEventListener("keydown", ouvir);
  }, [fechar]);
}
```
Para uma janela de diálogo, prefira o elemento `<dialog>`, que já fecha com Esc.

## 3. Guardar no navegador
Veja `useGuardado` em [notas.js](/fundamentos-da-web/react-hooks/exemplo/notas.js). Nunca guarde senhas ali.

# Fontes
| Assunto | Fonte |
|---|---|
| Lista de hooks | [Built-in React Hooks](https://react.dev/reference/react/hooks) |
| Regras | [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks) |
| `useEffect` | [useEffect](https://react.dev/reference/react/useEffect) |
| Quando não usar efeito | [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) |
| `StrictMode` | [StrictMode](https://react.dev/reference/react/StrictMode) |
| Contexto | [createContext](https://react.dev/reference/react/createContext) |
| `useRef` | [useRef](https://react.dev/reference/react/useRef) |
| `useReducer` | [useReducer](https://react.dev/reference/react/useReducer) |
| `useMemo` e `useCallback` | [useMemo](https://react.dev/reference/react/useMemo) e [useCallback](https://react.dev/reference/react/useCallback) |
| React Compiler | [Introduction](https://react.dev/learn/react-compiler/introduction) |
| `useLayoutEffect` | [useLayoutEffect](https://react.dev/reference/react/useLayoutEffect) |
| `forwardRef` | [forwardRef](https://react.dev/reference/react/forwardRef) |
| `useImperativeHandle` | [useImperativeHandle](https://react.dev/reference/react/useImperativeHandle) |
| `useDebugValue` | [useDebugValue](https://react.dev/reference/react/useDebugValue) |
| Hooks seus | [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) |
| `use` | [use](https://react.dev/reference/react/use) |
| `useEffectEvent` | [useEffectEvent](https://react.dev/reference/react/useEffectEvent) |

# Exemplo
Uma lista de tarefas com React e Redux. [Abra a lista](/fundamentos-da-web/react-e-redux/exemplo/index.html) no navegador, ou leia o código em [tarefas.js](/fundamentos-da-web/react-e-redux/exemplo/tarefas.js).

A página usa um React pequeno, escrito para a aula, que faz só o que esta aula e a de Hooks mostram. Num projeto, use o React de verdade.

## Levar para um projeto
Copie o conteúdo de `tarefas.js`, sem a primeira e a última linha de código, para `src/App.jsx`. Acrescente no começo:
```jsx
import { useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { combineReducers, legacy_createStore as createStore } from "redux";
```
E no fim: `export default App;`

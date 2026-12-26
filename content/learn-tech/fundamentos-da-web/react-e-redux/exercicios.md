# Exercícios resolvidos

> O código das respostas 3 a 10 é lido desta página e executado em testes automáticos. As outras foram conferidas à mão. Dá para colar as respostas 3 a 8 no editor da página.

# Ideias

## 1. Props ou estado?
**Enunciado.** Diga o que é cada um: a) o título de um cartão; b) se um menu está aberto; c) o texto que a pessoa está digitando; d) o total de uma lista que já está no estado.

**Resposta.** a) prop; b) estado; c) estado; d) nenhum: calcule a partir da lista.

## 2. Perguntas rápidas
**Enunciado.** a) Como devolver dois elementos sem criar uma `div`? b) No Flux, quem formata o que será enviado ao *dispatcher*? c) `Botao`, `Cartao` e `Janela`, que só mostram o que recebem, são componentes de que tipo? d) O que acontece ao passar um número onde o prop-types pede texto?

**Resposta.** a) Com um fragmento, `<>...</>`; b) as ações; c) de apresentação, também chamados de "burros"; d) até o React 18, um aviso no console, e a página continua. No React 19, nada: a conferência saiu.

# Componentes

## 3. Lista de pessoas
**Enunciado.** Mostre as pessoas com nome e idade. Marque com "(menor)" quem tem menos de 18. Sem ninguém, diga "Ninguém".

**Resposta.**
```jsx
function Pessoas({ pessoas }) {
  if (pessoas.length === 0) return <p>Ninguém</p>;
  return (
    <ul>
      {pessoas.map((p) => (
        <li key={p.id}>{p.nome}, {p.idade}{p.idade < 18 && " (menor)"}</li>
      ))}
    </ul>
  );
}
function App() {
  return <Pessoas pessoas={[{ id: 1, nome: "Bia", idade: 30 }, { id: 2, nome: "Caio", idade: 12 }]} />;
}
```

## 4. Contador com limites
**Enunciado.** Um contador de 0 a 3. Os botões ficam desligados nas pontas.

**Resposta.**
```jsx
function App() {
  const [n, setN] = useState(0);
  return (
    <div>
      <button onClick={() => setN(n - 1)} disabled={n === 0}>Menos</button>
      <output>{n}</output>
      <button onClick={() => setN(n + 1)} disabled={n === 3}>Mais</button>
    </div>
  );
}
```

## 5. Abrir e fechar
**Enunciado.** Faça um `Painel` com título. O botão mostra e esconde o que estiver entre as tags, e diz ao leitor de tela se está aberto.

**Resposta.**
```jsx
function Painel({ titulo, children }) {
  const [aberto, setAberto] = useState(false);
  return (
    <section>
      <button aria-expanded={aberto} onClick={() => setAberto(!aberto)}>{titulo}</button>
      {aberto && <div>{children}</div>}
    </section>
  );
}
function App() {
  return <Painel titulo="Horário"><p>Das 9h às 18h.</p></Painel>;
}
```

## 6. Procurar numa lista
**Enunciado.** Um campo filtra as frutas enquanto a pessoa digita, sem ligar para maiúsculas.

**Resposta.**
```jsx
const FRUTAS = ["Abacate", "Banana", "Uva"];
function App() {
  const [busca, setBusca] = useState("");
  const vistas = FRUTAS.filter((f) => f.toLowerCase().includes(busca.toLowerCase()));
  return (
    <div>
      <label>Procurar <input value={busca} onChange={(e) => setBusca(e.target.value)} /></label>
      <ul>{vistas.map((f) => <li key={f}>{f}</li>)}</ul>
    </div>
  );
}
```
A lista filtrada não vai para o estado: ela sai da busca.

## 7. Um valor para dois
**Enunciado.** Dois campos, Celsius e Fahrenheit. Mudar um muda o outro.

**Resposta.** O estado fica em `App`, e guarda o que foi digitado e em qual campo:
```jsx
const converter = {
  c: (f) => ((f - 32) * 5) / 9,
  f: (c) => (c * 9) / 5 + 32,
};
function Campo({ nome, valor, aoMudar }) {
  return <label>{nome} <input value={valor} onChange={(e) => aoMudar(e.target.value)} /></label>;
}
function App() {
  const [{ escala, texto }, setDigitado] = useState({ escala: "c", texto: "20" });
  const mostrar = (qual) => {
    if (qual === escala) return texto;
    const n = Number(texto);
    return texto.trim() === "" || Number.isNaN(n) ? "" : String(Math.round(converter[qual](n) * 10) / 10);
  };
  return (
    <div>
      <Campo nome="Celsius" valor={mostrar("c")} aoMudar={(t) => setDigitado({ escala: "c", texto: t })} />
      <Campo nome="Fahrenheit" valor={mostrar("f")} aoMudar={(t) => setDigitado({ escala: "f", texto: t })} />
    </div>
  );
}
```

## 8. Ache o erro
**Enunciado.** O botão deveria marcar a primeira tarefa. Nada acontece. Por quê?
`tarefas[0].feita = true; setTarefas(tarefas);`

**Resposta.** A lista é a mesma, mudada por dentro. É preciso criar outra lista **e** outro objeto:
```jsx
function App() {
  const [tarefas, setTarefas] = useState([{ id: 1, nome: "Ler", feita: false }]);
  const marcar = (id) => setTarefas(tarefas.map((t) => (t.id === id ? { ...t, feita: true } : t)));
  return <button onClick={() => marcar(1)}>{tarefas[0].nome}: {tarefas[0].feita ? "feita" : "aberta"}</button>;
}
```

# Redux

## 9. Um redutor
**Enunciado.** Escreva o redutor de um contador com passo. As ações são `mais`, `menos` e `passo`, que recebe o texto de um campo.

**Resposta.**
```js
function contador(estado = { passo: 1, numero: 0 }, acao) {
  switch (acao.type) {
    case "mais": return { ...estado, numero: estado.numero + estado.passo };
    case "menos": return { ...estado, numero: estado.numero - estado.passo };
    case "passo": {
      const passo = Number(acao.payload);
      return Number.isFinite(passo) ? { ...estado, passo } : estado;
    }
    default: return estado;
  }
}
```

## 10. Desfazer
**Enunciado.** Escreva `comDesfazer(redutor)`, que aceita a ação `desfazer` para qualquer redutor.

**Resposta.**
```js
const comDesfazer = (redutor) => (estado = { antes: [], agora: redutor(undefined, { type: "" }) }, acao) => {
  if (acao.type === "desfazer") {
    return estado.antes.length ? { antes: estado.antes.slice(0, -1), agora: estado.antes.at(-1) } : estado;
  }
  const agora = redutor(estado.agora, acao);
  return agora === estado.agora ? estado : { antes: [...estado.antes, estado.agora], agora };
};
```
Só funciona porque o redutor nunca muda o estado antigo.

## 11. Precisa de Redux?
**Enunciado.** a) Um formulário de contato; b) um carrinho visto no topo, na lista e no pagamento; c) o tema claro ou escuro.

**Resposta.** a) Não: `useState`; b) pode valer a pena; c) um contexto basta.

## 12. O aplicativo
**Enunciado.** Faça uma lista de tarefas com criar, marcar, apagar e filtrar, com o estado no Redux.

**Resposta.** Está em [tarefas.js](/fundamentos-da-web/react-e-redux/exemplo/tarefas.js). Abra [exemplo/index.html](/fundamentos-da-web/react-e-redux/exemplo/index.html) para usar.

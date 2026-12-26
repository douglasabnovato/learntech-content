// As cenas da aula: React Hooks. O teste roda as que têm App e confere a tela e o registro.
globalThis.Laboratorio = Cenas((() => {
  // passos: [linha, painéis, texto, falha]
  const roteiro = (titulo, codigo, passos) => ({
    titulo,
    codigo,
    rodar(m, foto) {
      for (const [linha, paineis, dito, falha] of passos) {
        m.paineis = paineis;
        foto(linha, dito, falha ? { falha } : {});
      }
    },
  });

  return {
    ordem: roteiro("Como o React acha cada estado", ["function Pessoa() {", '  const [nome, setNome] = useState("Bia");', "  const [idade, setIdade] = useState(30);", "  return <p>{nome}, {idade}</p>;", "}"], [
      [1, { Gavetas: { primeira: "Bia" } }, "Uma função esquece tudo ao terminar. Por isso o React guarda o estado fora dela, em gavetas."],
      [2, { Gavetas: { primeira: "Bia", segunda: 30 } }, "O segundo useState usa a segunda gaveta. Ninguém disse os nomes: vale a ordem."],
      [3, { Gavetas: { primeira: "Bia", segunda: 30 }, "Na tela": { mostra: "Bia, 30" } }, "Primeiro desenho pronto."],
      [1, { Gavetas: { primeira: "Bia", segunda: 31 }, "Na tela": { mostra: "Bia, 30" } }, "A idade mudou, e a função roda de novo. O primeiro useState abre a primeira gaveta."],
      [3, { Gavetas: { primeira: "Bia", segunda: 31 }, "Na tela": { mostra: "Bia, 31" } }, "O segundo abre a segunda. A ordem precisa ser sempre a mesma."],
    ]),
    condicional: roteiro("Erro: um hook dentro do if", ["function Pessoa({ mostrarNome }) {", '  if (mostrarNome) { const [nome] = useState("Bia"); }', "  const [idade] = useState(30);", "}"], [
      [1, { Props: { mostrarNome: true }, Gavetas: { primeira: "Bia" } }, "No primeiro desenho, o nome usa a primeira gaveta."],
      [2, { Props: { mostrarNome: true }, Gavetas: { primeira: "Bia", segunda: 30 } }, "A idade usa a segunda."],
      [2, { Props: { mostrarNome: false }, Gavetas: { primeira: "Bia", segunda: 30 }, idade: { recebe: "Bia" } }, "Sem o nome, a idade vira a primeira a chamar e abre a gaveta errada. O React para com um erro.", "a quantidade de hooks mudou entre um desenho e outro"],
    ]),
    inicial: roteiro("Um valor inicial que demora", ["const [a] = useState(calcular());", "const [b] = useState(() => calcular());"], [
      [0, { Contas: { "de a": 1 }, Desenhos: { total: 1 } }, "calcular() roda, e o resultado vira o valor inicial."],
      [1, { Contas: { "de a": 1, "de b": 1 }, Desenhos: { total: 1 } }, "Aqui vai a função, sem chamar. O React a chama no primeiro desenho."],
      [0, { Contas: { "de a": 2, "de b": 1 }, Desenhos: { total: 2 } }, "No segundo desenho, a primeira forma calcula de novo, e joga o resultado fora."],
      [1, { Contas: { "de a": 2, "de b": 1 }, Desenhos: { total: 2 } }, "A segunda não calcula mais. Use a função quando a conta é cara."],
    ]),
    efeito: roteiro("Depois que a tela muda", ["function App() {", "  const [n, setN] = useState(0);", '  useEffect(() => { console.log("efeito " + n); }, [n]);', '  console.log("desenha " + n);', "  return <button onClick={() => setN(n + 1)}>{n}</button>;", "}"], [
      [2, { Registro: { linhas: "" } }, "O efeito é anotado para depois. Ainda não roda."],
      [3, { Registro: { linhas: "desenha 0" } }, "A função continua até o fim."],
      [4, { Registro: { linhas: "desenha 0" }, "Na tela": { html: "<button>0</button>" } }, "A tela aparece."],
      [2, { Registro: { linhas: "desenha 0, efeito 0" }, "Na tela": { html: "<button>0</button>" } }, "Só então o efeito roda. É o lugar para falar com o que está fora do React."],
      [2, { Registro: { linhas: "desenha 0, efeito 0, desenha 1, efeito 1" }, "Na tela": { html: "<button>1</button>" } }, "Um clique: n mudou, está na lista [n], e o efeito roda outra vez."],
    ]),
    dependencias: roteiro("As três formas da lista", ["useEffect(salvar);", "useEffect(conectar, []);", "useEffect(buscar, [id]);"], [
      [0, { "Roda depois": { "de cada desenho": "sim" } }, "Sem lista, roda depois de todo desenho. Raramente é o que você quer."],
      [1, { "Roda depois": { "do primeiro desenho": "sim", "dos outros": "não" } }, "Lista vazia: o efeito não usa nada que muda."],
      [2, { "Roda depois": { "do primeiro desenho": "sim", "de id mudar": "sim", "dos outros": "não" } }, "A lista não é uma escolha: ponha nela tudo o que o efeito usa e pode mudar."],
    ]),
    limpeza: roteiro("Arrumar antes de sair", ["function Sala({ nome }) {", "  useEffect(() => {", '    console.log("entra " + nome);', '    return () => console.log("sai " + nome);', "  }, [nome]);", "  return <p>{nome}</p>;", "}", "function App() {", '  const [sala, setSala] = useState("A");', '  return <div><button onClick={() => setSala("B")}>B</button><button onClick={() => setSala(null)}>Fechar</button>{sala && <Sala nome={sala} />}</div>;', "}"], [
      [2, { Registro: { linhas: "entra A" } }, "A sala apareceu, e o efeito rodou."],
      [3, { Registro: { linhas: "entra A" }, Guardada: { limpeza: "sai A" } }, "O efeito devolve uma função. O React a guarda."],
      [3, { Registro: { linhas: "entra A, sai A" } }, "A sala muda para B. Antes do efeito novo, roda a limpeza do antigo."],
      [2, { Registro: { linhas: "entra A, sai A, entra B" }, Guardada: { limpeza: "sai B" } }, "Agora o efeito novo."],
      [3, { Registro: { linhas: "entra A, sai A, entra B, sai B" } }, "Fechou: o componente some, e a última limpeza roda. Sem ela, relógios e conexões ficam vivos."],
    ]),
    passado: roteiro("Erro: o relógio preso no passado", ["useEffect(() => {", "  const id = setInterval(() => setN(n + 1), 1000);", "  return () => clearInterval(id);", "}, []);", "setInterval(() => setN((x) => x + 1), 1000);"], [
      [1, { Estado: { n: 0 }, Relógio: { "n que ele conhece": 0 } }, "O relógio nasceu no primeiro desenho. A função dele conhece o n daquele momento."],
      [1, { Estado: { n: 1 }, Relógio: { "n que ele conhece": 0 } }, "Um segundo depois, pede 0 + 1."],
      [1, { Estado: { n: 1 }, Relógio: { "n que ele conhece": 0 } }, "Outro segundo, e ele pede 0 + 1 de novo. O contador parou no 1.", "o efeito usa n, e n não está na lista"],
      [4, { Estado: { n: 2 }, Relógio: { pede: "o que houver, mais 1" } }, "Com uma função no setN, o relógio não precisa conhecer n. A contagem anda."],
    ]),
    corrida: roteiro("Quando a resposta velha chega por último", ["useEffect(() => {", "  let vale = true;", "  buscar(id).then((dados) => { if (vale) setDados(dados); });", "  return () => { vale = false; };", "}, [id]);"], [
      [2, { Pedidos: { "id 1": "a caminho" }, Tela: { mostra: "vazio" } }, "A pessoa abriu o item 1. A rede está lenta."],
      [3, { Pedidos: { "id 1": "não vale mais" }, Tela: { mostra: "vazio" } }, "Ela trocou para o item 2. A limpeza marca o primeiro pedido."],
      [2, { Pedidos: { "id 1": "não vale mais", "id 2": "chegou" }, Tela: { mostra: "item 2" } }, "O segundo pedido chega antes."],
      [2, { Pedidos: { "id 1": "chegou, ignorado", "id 2": "chegou" }, Tela: { mostra: "item 2" } }, "Agora chega o primeiro. Sem a marca, a tela mostraria o item 1 com o 2 escolhido."],
    ]),
    contexto: roteiro("Um valor para a árvore toda", ['const Tema = createContext("claro");', "function Botao() {", "  const tema = useContext(Tema);", "  return <button className={tema}>Ok</button>;", "}", "function Barra() { return <nav><Botao /></nav>; }", "function App() {", '  return <><Tema.Provider value="escuro"><Barra /></Tema.Provider><Botao /></>;', "}"], [
      [0, { Tema: { padrão: "claro" } }, "O contexto nasce com um valor padrão."],
      [7, { Tema: { padrão: "claro", "dentro do Provider": "escuro" } }, "O Provider define o valor para tudo o que está dentro dele."],
      [5, { Tema: { padrão: "claro", "dentro do Provider": "escuro" }, Barra: { props: "nenhuma" } }, "Barra está no meio do caminho e não precisa saber de nada."],
      [2, { Tema: { padrão: "claro", "dentro do Provider": "escuro" }, Botao: { tema: "escuro" } }, "Botao procura, para cima, o Provider mais próximo."],
      [3, { "Na tela": { html: '<nav><button class="escuro">Ok</button></nav><button class="claro">Ok</button>' } }, "O segundo Botao está fora de qualquer Provider, e usa o padrão."],
    ]),
    redutor: roteiro("Vários campos que mudam juntos", ["function redutor(estado, acao) {", '  if (acao.type === "enviou") return { ...estado, enviando: true, erro: null };', '  if (acao.type === "falhou") return { enviando: false, erro: acao.erro };', "  return estado;", "}", "const [estado, dispatch] = useReducer(redutor, { enviando: false, erro: null });"], [
      [5, { Estado: { enviando: false, erro: "null" } }, "useReducer recebe a função que decide e o estado inicial. A forma é a mesma do Redux, dentro de um componente."],
      [1, { Estado: { enviando: true, erro: "null" }, Ação: { type: "enviou" } }, "Uma ação muda os dois campos de uma vez."],
      [2, { Estado: { enviando: false, erro: "Sem rede" }, Ação: { type: "falhou", erro: "Sem rede" } }, "Assim nunca sobra uma mistura impossível, como enviando e com erro."],
    ]),
    memoria: roteiro("Evitar um desenho", ['const Lista = memo(function Lista({ aoApagar }) { console.log("lista"); return <p>lista</p>; });', "function App() {", '  const [texto, setTexto] = useState("");', "  const apagar = useCallback(() => {}, []);", '  console.log("app");', "  return <div><input value={texto} onChange={(e) => setTexto(e.target.value)} /><Lista aoApagar={apagar} /></div>;", "}"], [
      [5, { Registro: { linhas: "app, lista" } }, "No começo, todos são desenhados."],
      [2, { Registro: { linhas: "app, lista, app" } }, "Alguém digita uma letra. App muda e roda de novo. Normalmente, os filhos vão junto."],
      [3, { Registro: { linhas: "app, lista, app" }, apagar: { função: "a mesma de antes" } }, "Sem useCallback, apagar seria uma função nova a cada desenho."],
      [0, { Registro: { linhas: "app, lista, app" }, Lista: { props: "iguais" } }, "memo compara as props. São as mesmas, e a lista não é desenhada. Só vale a pena se o desenho for lento."],
    ]),
    referencia: roteiro("Lembrar sem desenhar", ["function App() {", "  const cliques = useRef(0);", "  const [, desenhar] = useState(0);", "  return <div><button onClick={() => { cliques.current++; }}>Contar</button><button onClick={() => desenhar((x) => x + 1)}>Desenhar</button><p>{cliques.current}</p></div>;", "}"], [
      [1, { Caixa: { current: 0 }, "Na tela": { p: 0 } }, "useRef devolve uma caixa, sempre a mesma, com um campo current."],
      [3, { Caixa: { current: 1 }, "Na tela": { p: 0 } }, "Contar muda a caixa na hora. O React não fica sabendo."],
      [3, { Caixa: { current: 2 }, "Na tela": { p: 0 } }, "Outro clique, e a tela continua no 0."],
      [3, { Caixa: { current: 2 }, "Na tela": { p: 2 } }, "Só outro desenho mostra o 2. Por isso: se aparece na tela, use estado. A caixa serve para relógios e elementos."],
    ]),
    antes: roteiro("Antes ou depois de a pessoa ver", ["function App() {", '  useEffect(() => { console.log("depois da tela"); });', '  useLayoutEffect(() => { console.log("antes da tela"); });', '  console.log("desenha");', "  return <p>oi</p>;", "}"], [
      [3, { Registro: { linhas: "desenha" } }, "Os dois efeitos esperam o desenho."],
      [2, { Registro: { linhas: "desenha, antes da tela" } }, "useLayoutEffect vem primeiro, mesmo escrito depois. O elemento já existe, mas o navegador ainda não pintou."],
      [1, { Registro: { linhas: "desenha, antes da tela, depois da tela" } }, "useEffect vem depois. Use o outro só para medir um elemento e corrigir a posição sem piscar: ele atrasa a tela."],
    ]),
    proprio: roteiro("O seu hook", ["function useLigado(inicial) {", "  const [ligado, setLigado] = useState(inicial);", "  return [ligado, () => setLigado((x) => !x)];", "}", "function Chave({ nome }) {", "  const [ligado, trocar] = useLigado(false);", '  return <button onClick={trocar}>{nome}: {ligado ? "sim" : "não"}</button>;', "}", "function App() {", '  return <><Chave nome="Som" /><Chave nome="Luz" /></>;', "}"], [
      [0, { useLigado: { "é": "uma função comum" } }, "Um hook seu é uma função que chama outros hooks. O nome começa com use."],
      [5, { Som: { ligado: "não" }, Luz: { ligado: "não" } }, "Cada componente que o chama ganha o próprio estado."],
      [2, { Som: { ligado: "sim" }, Luz: { ligado: "não" } }, "Clique em Som. A regra é compartilhada. O valor, não."],
      [6, { "Na tela": { html: "<button>Som: sim</button><button>Luz: não</button>" } }, "Para compartilhar o valor também, use um contexto ou eleve o estado."],
    ]),
  };
})());

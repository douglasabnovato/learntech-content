// Uma linguagem pequena, em português, com todas as etapas:
// léxico -> sintático -> semântico -> instruções -> execução.
globalThis.Portugol = (() => {
  class Erro extends Error {
    constructor(tipo, linha, texto) {
      super(texto);
      Object.assign(this, { tipo, linha });
    }
  }
  const semAcento = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const RESERVADAS = new Set("leia escreva se entao senao fim_se enquanto faca fim_enquanto repita ate para de passo fim_para escolha caso outro_caso fim_escolha e ou nao div mod verdadeiro falso tamanho".split(" "));

  // 1. Léxico: corta o texto em palavras e diz de que tipo é cada uma.
  const PECAS = [
    ["espaço", /\s+|\/\/[^\n]*/y],
    ["número", /\d+(?:\.\d+)?(?![\p{L}\p{N}_])/uy],
    ["texto", /"[^"\n]*"/y],
    ["nome", /[\p{L}_][\p{L}\p{N}_]*/uy],
    ["sinal", /<-|<=|>=|<>|[-+*/^=<>(),:]/y],
  ];
  function lexico(codigo) {
    const palavras = [];
    let i = 0;
    let linha = 1;
    while (i < codigo.length) {
      let tipo;
      let texto;
      for (const [nome, padrao] of PECAS) {
        padrao.lastIndex = i;
        texto = padrao.exec(codigo)?.[0];
        if (texto) {
          tipo = nome;
          break;
        }
      }
      if (!texto) {
        const [ruim] = /^(?:"[^\n]*|\d[\p{L}\p{N}_.]*|.)/su.exec(codigo.slice(i));
        throw new Erro("léxico", linha, ruim[0] === '"' ? "falta fechar as aspas" : `"${ruim}" não é uma palavra da linguagem`);
      }
      if (tipo !== "espaço") {
        const reservada = tipo === "nome" && RESERVADAS.has(semAcento(texto));
        palavras.push({ tipo: reservada ? "reservada" : tipo, texto, valor: reservada ? semAcento(texto) : texto, linha });
      }
      linha += texto.split("\n").length - 1;
      i += texto.length;
    }
    return palavras;
  }

  // 2. Sintático: confere a ordem das palavras e monta a árvore.
  const NIVEIS = [["ou"], ["e"], ["=", "<>", "<", "<=", ">", ">="], ["+", "-"], ["*", "/", "div", "mod"]];
  function sintatico(palavras) {
    let i = 0;
    const fim = { tipo: "fim", valor: "", texto: "o fim do programa", linha: palavras.at(-1)?.linha ?? 1 };
    const atual = () => palavras[i] ?? fim;
    const e = (...valores) => ["reservada", "sinal"].includes(atual().tipo) && valores.includes(atual().valor);
    const falhar = (esperado) => {
      const { tipo, texto, linha } = atual();
      throw new Erro("sintático", linha, `esperava ${esperado}, e veio ${tipo === "fim" ? texto : `"${texto.replaceAll('"', "")}"`}`);
    };
    const pedir = (valor, nome = `"${valor}"`) => (e(valor) ? palavras[i++] : falhar(nome));
    const nome = () => (atual().tipo === "nome" ? palavras[i++].texto : falhar("o nome de uma variável"));

    const COM_ACENTO = { ate: "até", senao: "senão" };
    function bloco(...fins) {
      const comandos = [];
      while (!e(...fins)) {
        if (atual().tipo === "fim") falhar(fins.map((f) => `"${COM_ACENTO[f] ?? f}"`).join(" ou "));
        comandos.push(comando());
      }
      return comandos;
    }
    function lista(ler) {
      const itens = [ler()];
      while (e(",")) {
        i++;
        itens.push(ler());
      }
      return itens;
    }
    function comando() {
      const { linha } = atual();
      if (atual().tipo === "nome") {
        const variavel = nome();
        pedir("<-");
        return { c: "atribui", linha, variavel, valor: expressao() };
      }
      if (e("leia")) return i++, { c: "leia", linha, variaveis: lista(nome) };
      if (e("escreva")) return i++, { c: "escreva", linha, valores: lista(expressao) };
      if (e("se")) {
        i++;
        const condicao = expressao();
        pedir("entao", '"então"');
        const sim = bloco("senao", "fim_se");
        const nao = e("senao") ? (i++, bloco("fim_se")) : [];
        pedir("fim_se");
        return { c: "se", linha, condicao, sim, nao };
      }
      if (e("enquanto")) {
        i++;
        const condicao = expressao();
        pedir("faca", '"faça"');
        const corpo = bloco("fim_enquanto");
        pedir("fim_enquanto");
        return { c: "enquanto", linha, condicao, corpo };
      }
      if (e("repita")) {
        i++;
        const corpo = bloco("ate");
        const linhaFim = pedir("ate").linha;
        return { c: "repita", linha, linhaFim, corpo, condicao: expressao() };
      }
      if (e("para")) {
        i++;
        const variavel = nome();
        pedir("de");
        const de = expressao();
        pedir("ate", '"até"');
        const ate = expressao();
        let passo = 1;
        if (e("passo")) {
          i++;
          const sinal = e("-") ? (i++, -1) : 1;
          if (atual().tipo !== "número" || Number(atual().valor) === 0) falhar("um número diferente de zero");
          passo = sinal * Number(palavras[i++].valor);
        }
        pedir("faca", '"faça"');
        const corpo = bloco("fim_para");
        pedir("fim_para");
        return { c: "para", linha, variavel, de, ate, passo, corpo };
      }
      if (e("escolha")) {
        i++;
        const valor = expressao();
        const casos = [];
        while (e("caso")) {
          const { linha: linhaCaso } = palavras[i++];
          const opcoes = lista(expressao);
          pedir(":");
          casos.push({ linha: linhaCaso, opcoes, corpo: bloco("caso", "outro_caso", "fim_escolha") });
        }
        const outro = e("outro_caso") ? (i++, pedir(":"), bloco("fim_escolha")) : [];
        pedir("fim_escolha");
        return { c: "escolha", linha, valor, casos, outro };
      }
      return falhar("um comando");
    }

    function expressao(nivel = 0) {
      if (nivel === 2 && e("nao")) return { linha: palavras[i++].linha, op: "nao", a: expressao(2) };
      if (nivel === NIVEIS.length) return sinal();
      let a = expressao(nivel + 1);
      while (e(...NIVEIS[nivel])) {
        const { valor: op, linha } = palavras[i++];
        a = { linha, op, a, b: expressao(nivel + 1) };
        if (nivel === 2 && e(...NIVEIS[2])) falhar('"e" ou "ou" entre duas comparações');
      }
      return a;
    }
    function sinal() {
      if (e("-")) return { linha: palavras[i++].linha, op: "neg", a: sinal() };
      const base = simples();
      return e("^") ? { linha: palavras[i++].linha, op: "^", a: base, b: sinal() } : base;
    }
    function simples() {
      const p = atual();
      if (p.tipo === "número") return i++, { linha: p.linha, valor: Number(p.valor) };
      if (p.tipo === "texto") return i++, { linha: p.linha, valor: p.valor.slice(1, -1) };
      if (p.tipo === "nome") return i++, { linha: p.linha, nome: p.texto };
      if (e("verdadeiro", "falso")) return i++, { linha: p.linha, valor: p.valor === "verdadeiro" };
      if (e("tamanho")) {
        i++;
        pedir("(");
        const a = expressao();
        pedir(")");
        return { linha: p.linha, op: "tamanho", a };
      }
      if (e("(")) {
        i++;
        const dentro = expressao();
        pedir(")");
        return dentro;
      }
      return falhar("um valor");
    }

    const comandos = [];
    while (atual().tipo !== "fim") comandos.push(comando());
    return comandos;
  }

  // As contas, usadas na verificação, na otimização e na execução.
  const NOMES = { number: "número", string: "texto", boolean: "lógico" };
  const tipoDe = (v) => NOMES[typeof v];
  const UM = { neg: ["número", "número"], nao: ["lógico", "lógico"], tamanho: ["texto", "número"] };
  // Diz o tipo do resultado, ou null se os tipos não combinam. "?" é tipo ainda desconhecido.
  function combinar(op, a, b) {
    if (UM[op]) return a === "?" || a === UM[op][0] ? UM[op][1] : null;
    if (op === "e" || op === "ou") return [a, b].every((t) => t === "?" || t === "lógico") ? "lógico" : null;
    const iguais = a === "?" || b === "?" || a === b;
    if (op === "=" || op === "<>") return iguais ? "lógico" : null;
    if (["<", "<=", ">", ">="].includes(op)) return iguais && a !== "lógico" && b !== "lógico" ? "lógico" : null;
    if (op === "+") return iguais && a !== "lógico" && b !== "lógico" ? (a === "?" ? b : a) : null;
    return [a, b].every((t) => t === "?" || t === "número") ? "número" : null;
  }
  const VISTO = { neg: "-", nao: "não" };
  const recusar = (op, a, b) => `"${VISTO[op] ?? op}" não funciona com ${b === undefined ? a : a === b ? `dois valores do tipo ${a}` : `${a} e ${b}`}`;
  function calcular(op, a, b, linha) {
    const tipos = b === undefined ? [tipoDe(a)] : [tipoDe(a), tipoDe(b)];
    if (!combinar(op, ...tipos)) {
      const milhar = [a, b].find((v) => typeof v === "string" && /^-?\d{1,3}(\.\d{3})+,\d+$/.test(v));
      throw new Erro("de execução", linha, recusar(op, ...tipos) + (milhar ? `. "${milhar}" virou texto: escreva ${milhar.replaceAll(".", "")}, sem o ponto do milhar` : ""));
    }
    if (["/", "div", "mod"].includes(op) && b === 0) throw new Erro("de execução", linha, "divisão por zero");
    switch (op) {
      case "neg": return -a + 0;
      case "nao": return !a;
      case "tamanho": return [...a].length;
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b + 0; // + 0 tira o -0
      case "/": return a / b + 0;
      case "div": return Math.trunc(a / b) + 0;
      case "mod": return (a % b) + 0;
      case "^": {
        const r = a ** b;
        if (Number.isNaN(r)) throw new Erro("de execução", linha, "a conta não tem resultado");
        return r;
      }
      case "=": return a === b;
      case "<>": return a !== b;
      case "<": return a < b;
      case "<=": return a <= b;
      case ">": return a > b;
      case ">=": return a >= b;
      case "e": return a && b;
      default: return a || b;
    }
  }

  // 3. Semântico: as frases estão certas, mas fazem sentido?
  function semantico(comandos) {
    const conhecidas = new Set();
    const tipo = (x) => {
      if ("valor" in x) return tipoDe(x.valor);
      if (x.nome) {
        if (!conhecidas.has(x.nome)) throw new Erro("semântico", x.linha, `"${x.nome}" não recebeu nenhum valor antes`);
        return "?";
      }
      const tipos = [tipo(x.a), ...(x.b ? [tipo(x.b)] : [])];
      const resultado = combinar(x.op, ...tipos);
      if (!resultado) throw new Erro("semântico", x.linha, recusar(x.op, ...tipos));
      return resultado;
    };
    const exigir = (x, quero, onde) => {
      const t = tipo(x);
      if (t !== "?" && t !== quero) throw new Erro("semântico", x.linha, `${onde} precisa ser ${quero}, e é ${t}`);
    };
    const visitar = (lista) => {
      for (const k of lista) {
        if (k.c === "atribui") {
          tipo(k.valor);
          conhecidas.add(k.variavel);
        } else if (k.c === "leia") k.variaveis.forEach((v) => conhecidas.add(v));
        else if (k.c === "escreva") k.valores.forEach(tipo);
        else if (k.c === "se") {
          exigir(k.condicao, "lógico", "a condição");
          visitar(k.sim);
          visitar(k.nao);
        } else if (k.c === "enquanto") {
          exigir(k.condicao, "lógico", "a condição");
          visitar(k.corpo);
        } else if (k.c === "repita") {
          visitar(k.corpo);
          exigir(k.condicao, "lógico", "a condição");
        } else if (k.c === "para") {
          exigir(k.de, "número", "o começo");
          exigir(k.ate, "número", "o fim");
          conhecidas.add(k.variavel);
          visitar(k.corpo);
        } else {
          const quero = tipo(k.valor);
          for (const { opcoes, corpo } of k.casos) {
            for (const o of opcoes) {
              const veio = tipo(o);
              if (veio !== "?" && quero !== "?" && veio !== quero) throw new Erro("semântico", o.linha, `o caso é ${veio}, e a escolha é ${quero}`);
            }
            visitar(corpo);
          }
          visitar(k.outro);
        }
      }
    };
    visitar(comandos);
  }

  // Otimização: conta só com números é feita agora, uma vez, e não a cada execução.
  function dobrar(x) {
    if (!x.op) return x;
    const a = dobrar(x.a);
    const b = x.b && dobrar(x.b);
    if ("valor" in a && (!b || "valor" in b)) {
      try {
        return { linha: x.linha, valor: calcular(x.op, a.valor, b?.valor, x.linha) };
      } catch {
        // Divisão por zero: deixa para a execução avisar.
      }
    }
    return { ...x, a, ...(b && { b }) };
  }

  // 4. Síntese: a árvore vira uma lista de instruções para uma máquina de pilha.
  function gerar(comandos, otimizar = true) {
    const saida = [];
    let ocultas = 0;
    let linha = 1;
    const por = (op, arg) => saida.push({ op, arg, linha }) - 1;
    const aqui = (posicao) => (saida[posicao].arg = saida.length);
    const conta = (x) => {
      if ("valor" in x) por("PÕE", x.valor);
      else if (x.nome) por("PEGA", x.nome);
      else if (x.op === "e" || x.op === "ou") {
        // Se o primeiro já decide, o segundo nem é calculado.
        conta(x.a);
        const pulo = por(x.op === "e" ? "DECIDE_FALSO" : "DECIDE_VERDADEIRO");
        conta(x.b);
        por("CALCULA", x.op);
        aqui(pulo);
      } else {
        conta(x.a);
        if (x.b) conta(x.b);
        por("CALCULA", x.op);
      }
    };
    const expressao = (x) => conta(otimizar ? dobrar(x) : x);
    const visitar = (lista) => {
      for (const k of lista) {
        linha = k.linha;
        if (k.c === "atribui") {
          expressao(k.valor);
          por("GUARDA", k.variavel);
        } else if (k.c === "leia") k.variaveis.forEach((v) => por("LEIA", v));
        else if (k.c === "escreva") {
          k.valores.forEach(expressao);
          por("ESCREVA", k.valores.length);
        } else if (k.c === "se") {
          expressao(k.condicao);
          const senao = por("PULA_SE_FALSO");
          visitar(k.sim);
          if (k.nao.length) {
            const fim = por("PULA");
            aqui(senao);
            visitar(k.nao);
            aqui(fim);
          } else aqui(senao);
        } else if (k.c === "enquanto") {
          const topo = saida.length;
          expressao(k.condicao);
          const sair = por("PULA_SE_FALSO");
          visitar(k.corpo);
          linha = k.linha;
          por("PULA", topo);
          aqui(sair);
        } else if (k.c === "repita") {
          const topo = saida.length;
          visitar(k.corpo);
          linha = k.linhaFim;
          expressao(k.condicao);
          por("PULA_SE_FALSO", topo);
        } else if (k.c === "para") {
          const limite = `(fim ${++ocultas})`;
          expressao(k.de);
          por("GUARDA", k.variavel);
          expressao(k.ate);
          por("GUARDA", limite);
          const topo = saida.length;
          por("PEGA", k.variavel);
          por("PEGA", limite);
          por("CALCULA", k.passo > 0 ? "<=" : ">=");
          const sair = por("PULA_SE_FALSO");
          visitar(k.corpo);
          linha = k.linha;
          por("PEGA", k.variavel);
          por("PÕE", k.passo);
          por("CALCULA", "+");
          por("GUARDA", k.variavel);
          por("PULA", topo);
          aqui(sair);
        } else {
          const valor = `(escolha ${++ocultas})`;
          expressao(k.valor);
          por("GUARDA", valor);
          const fins = [];
          for (const { linha: linhaCaso, opcoes, corpo } of k.casos) {
            linha = linhaCaso;
            const entradas = opcoes.map((o) => {
              por("PEGA", valor);
              expressao(o);
              por("CALCULA", "<>");
              saida.at(-1).livre = true; // um valor de outro tipo só não é igual
              return por("PULA_SE_FALSO");
            });
            const proximo = por("PULA");
            entradas.forEach(aqui);
            visitar(corpo);
            fins.push(por("PULA"));
            aqui(proximo);
          }
          visitar(k.outro);
          fins.forEach(aqui);
        }
      }
    };
    visitar(comandos);
    por("PARA");
    return saida;
  }

  function compilar(codigo, { otimizar = true } = {}) {
    const palavras = lexico(codigo);
    const arvore = sintatico(palavras);
    semantico(arvore);
    return { palavras, arvore, instrucoes: gerar(arvore, otimizar) };
  }

  // 5. A máquina: uma pilha para as contas, e uma gaveta para cada variável.
  const mostrar = (v) => (typeof v === "boolean" ? (v ? "verdadeiro" : "falso") : String(v));
  const entender = (t) => (/^\s*-?\d+([.,]\d+)?\s*$/.test(t) ? Number(t.replace(",", ".")) : t.trim());
  function executar(instrucoes, entradas = [], { limite = 100000, aoPassar } = {}) {
    const pilha = [];
    const variaveis = new Map();
    const saida = [];
    const fila = entradas.map(String);
    let i = 0;
    let passos = 0;
    try {
      while (instrucoes[i].op !== "PARA") {
        const { op, arg, linha, livre } = instrucoes[i++];
        const logico = () => {
          const v = pilha.at(-1);
          if (typeof v !== "boolean") throw new Erro("de execução", linha, `a condição precisa ser lógico, e é ${tipoDe(v)}`);
          return v;
        };
        if (++passos > limite) throw new Erro("de execução", linha, `parei em ${limite} passos: a repetição parece não ter fim`);
        if (op === "PÕE") pilha.push(arg);
        else if (op === "PEGA") {
          if (!variaveis.has(arg)) throw new Erro("de execução", linha, `"${arg}" ainda não tem valor`);
          pilha.push(variaveis.get(arg));
        } else if (op === "GUARDA") variaveis.set(arg, pilha.pop());
        else if (op === "CALCULA") {
          const b = arg in UM ? undefined : pilha.pop();
          pilha.push(livre ? pilha.pop() !== b : calcular(arg, pilha.pop(), b, linha));
        } else if (op === "LEIA") {
          if (!fila.length) throw new Erro("de execução", linha, `falta uma entrada para "${arg}"`);
          const veio = fila.shift().trim();
          // "1.000" é mil para quem digita no Brasil e 1 para o computador: perguntar é melhor que adivinhar.
          if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(veio)) throw new Erro("de execução", linha, `"${veio}" tem dois sentidos: escreva ${veio.replaceAll(".", "")}, sem o ponto do milhar${veio.split(".").length === 2 ? `, ou ${veio.replace(".", ",")}, com vírgula, se for decimal` : ""}`);
          variaveis.set(arg, entender(veio));
        } else if (op === "ESCREVA") saida.push(pilha.splice(pilha.length - arg, arg).map(mostrar).join(""));
        else if (op === "PULA") i = arg;
        else if (op === "PULA_SE_FALSO") {
          if (!logico()) i = arg;
          pilha.pop();
        } else if (logico() === (op === "DECIDE_VERDADEIRO")) i = arg;
        aoPassar?.({ op, arg, linha, pilha: [...pilha], variaveis: new Map(variaveis) });
      }
      return { saida, variaveis, passos, erro: null };
    } catch (erro) {
      if (!(erro instanceof Erro)) throw erro;
      return { saida, variaveis, passos, erro };
    }
  }

  const rodar = (codigo, entradas, opcoes) => executar(compilar(codigo).instrucoes, entradas, opcoes);
  return { Erro, lexico, sintatico, semantico, compilar, executar, rodar, mostrar };
})();

// Os TADs e as cenas, sem tela.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Tad = (() => {
  // Um pedido que o TAD não aceita. O estado de antes continua valendo.
  class Recusa extends Error {}

  const formatar = (n) => n.toLocaleString("pt-BR", { useGrouping: false, maximumFractionDigits: 2 });

  // Duas formas de guardar o mesmo círculo. Quem usa o TAD não percebe qual está em uso.
  const FORMAS = {
    raio: { guardar: (r) => r, raio: (g) => g },
    diametro: { guardar: (r) => 2 * r, raio: (g) => g / 2 },
  };

  class Circulo {
    #forma;
    #x;
    #y;
    #guardado;

    constructor(x, y, raio, forma = "raio") {
      this.#forma = forma;
      this.#x = x;
      this.#y = y;
      this.mudarRaio(raio);
    }
    mudarRaio(raio) {
      if (!Number.isFinite(raio) || raio <= 0) throw new Recusa("o raio precisa ser maior que zero");
      this.#guardado = FORMAS[this.#forma].guardar(raio);
    }
    raio() {
      return FORMAS[this.#forma].raio(this.#guardado);
    }
    area() {
      return Math.PI * this.raio() ** 2;
    }
    perimetro() {
      return 2 * Math.PI * this.raio();
    }
    contem(x, y) {
      return Math.hypot(x - this.#x, y - this.#y) <= this.raio();
    }
    // Só para o desenho: um programa de verdade não teria acesso a isto.
    campos() {
      return [["x", this.#x], ["y", this.#y], [this.#forma === "raio" ? "raio" : "diâmetro", this.#guardado]];
    }
  }

  const mdc = (a, b) => (b === 0 ? Math.abs(a) : mdc(b, a % b));

  class Racional {
    #num;
    #den;

    constructor(num, den) {
      if (!Number.isInteger(num) || !Number.isInteger(den)) throw new Recusa("use números inteiros");
      if (den === 0) throw new Recusa("o denominador não pode ser zero");
      const divisor = mdc(num, den) * Math.sign(den);
      // Somar 0 troca o −0 do JavaScript por 0.
      this.#num = num / divisor + 0;
      this.#den = den / divisor;
    }
    mais(r) {
      return new Racional(this.#num * r.#den + r.#num * this.#den, this.#den * r.#den);
    }
    menos(r) {
      return new Racional(this.#num * r.#den - r.#num * this.#den, this.#den * r.#den);
    }
    vezes(r) {
      return new Racional(this.#num * r.#num, this.#den * r.#den);
    }
    dividido(r) {
      if (r.#num === 0) throw new Recusa("divisão por zero");
      return new Racional(this.#num * r.#den, this.#den * r.#num);
    }
    igual(r) {
      return this.#num === r.#num && this.#den === r.#den;
    }
    texto() {
      return this.#den === 1 ? String(this.#num) : `${this.#num}/${this.#den}`;
    }
    campos() {
      return [["num", this.#num], ["den", this.#den]];
    }
  }

  // Um círculo que guarda o centro com new e não define a cópia.
  class CirculoComPonteiro {
    constructor(raio, x, y) {
      this.raio = raio;
      this.centro = { x, y, vivo: true };
    }
    copiar() {
      return Object.assign(Object.create(CirculoComPonteiro.prototype), this);
    }
    mudarCentro(x, y) {
      Object.assign(this.centro, { x, y });
    }
    destruir() {
      if (!this.centro.vivo) throw new Recusa("o centro já tinha sido devolvido");
      this.centro.vivo = false;
    }
  }

  const simNao = (v) => (v ? "sim" : "não");
  const cartao = (titulo, tad) => ({ titulo, campos: tad.campos() });

  // Cada passo é [código, ação, explicação]. A ação devolve a resposta que o programa vê, se houver.
  const CENAS = {
    fora: {
      titulo: "Usar um TAD pelas operações",
      passos: (v) => [
        ["Circulo c(0, 0, 5);", () => { v.c = new Circulo(0, 0, 5); }, "O construtor recebe o centro e o raio, e entrega um círculo pronto."],
        ["c.area()", () => formatar(v.c.area()), "O programa pede a área. Como ela é calculada, só o TAD sabe."],
        ["c.contem(3, 4)", () => simNao(v.c.contem(3, 4)), "O ponto está a 5 do centro, bem na borda. Neste TAD, a borda conta como dentro."],
        ["c.mudarRaio(2);", () => v.c.mudarRaio(2), "Só uma operação do TAD muda os dados privados."],
        ["c.contem(3, 4)", () => simNao(v.c.contem(3, 4)), "O mesmo pedido agora tem outra resposta, porque o círculo encolheu."],
      ],
      dentro: (v) => (v.c ? [cartao("c", v.c)] : []),
    },
    aberta: {
      titulo: "Sem proteção: uma struct aberta",
      passos: (v) => [
        ["CirculoAberto c = {0, 0, 5};", () => { v.c = { x: 0, y: 0, raio: 5 }; }, "Todos os campos são públicos. Qualquer parte do programa pode mudar qualquer um."],
        ["c.raio = -5;", () => { v.c.raio = -5; }, "Um raio negativo não existe, mas nada impede. O erro entra em silêncio."],
        ["area(c)", () => formatar(Math.PI * v.c.raio ** 2), "A área parece certa, porque o quadrado esconde o sinal."],
        ["perimetro(c)", () => formatar(2 * Math.PI * v.c.raio), "O perímetro sai negativo. O defeito aparece longe da linha que o causou."],
        ["contem(c, 0, 0)", () => simNao(Math.hypot(v.c.x, v.c.y) <= v.c.raio), "Nem o próprio centro está dentro do círculo."],
      ],
      dentro: (v) => (v.c ? [{ titulo: "c", campos: Object.entries(v.c), aviso: v.c.raio < 0 ? "Estado impossível: raio negativo" : "" }] : []),
    },
    protecao: {
      titulo: "Com proteção: o TAD recusa",
      passos: (v) => [
        ["Circulo c(0, 0, 5);", () => { v.c = new Circulo(0, 0, 5); }, "O mesmo círculo, agora com os dados privados."],
        ["c.mudarRaio(-5);", () => v.c.mudarRaio(-5), "A operação confere o pedido antes de gravar. O erro aparece na linha que o causou."],
        ["c.raio()", () => formatar(v.c.raio()), "O raio continua 5. Um pedido recusado não deixa o círculo pela metade."],
        ["c.perimetro()", () => formatar(v.c.perimetro()), "As outras operações podem confiar no raio, sem conferir de novo."],
      ],
      dentro: (v) => (v.c ? [cartao("c", v.c)] : []),
    },
    troca: {
      titulo: "Trocar o que há dentro sem mexer fora",
      passos: (v) => [
        ["Circulo c(1, 2, 3);", () => { v.a = new Circulo(1, 2, 3); v.b = new Circulo(1, 2, 3, "diametro"); }, "Duas versões do mesmo TAD. A primeira guarda o raio, e a segunda guarda o diâmetro."],
        ["c.raio()", () => iguais(v, (c) => formatar(c.raio())), "A versão 1 só entrega o que guardou. A versão 2 divide por 2."],
        ["c.mudarRaio(4);", () => { v.a.mudarRaio(4); v.b.mudarRaio(4); }, "Por dentro, uma guarda 4, e a outra, 8."],
        ["c.area()", () => iguais(v, (c) => formatar(c.area())), "A resposta é a mesma. O programa que usa o TAD não muda nenhuma linha."],
      ],
      dentro: (v) => (v.a ? [cartao("versão 1", v.a), cartao("versão 2", v.b)] : []),
    },
    racional: {
      titulo: "Uma regra que vale sempre: o TAD Racional",
      passos: (v) => [
        ["Racional a(2, 4);", () => { v.a = new Racional(2, 4); }, "O construtor já reduz a fração: 2/4 fica guardado como 1/2."],
        ["Racional b(3, -6);", () => { v.b = new Racional(3, -6); }, "O sinal vai sempre para o numerador, e a fração vira −1/2."],
        ["a.mais(b).texto()", () => v.a.mais(v.b).texto(), "1/2 mais −1/2 é zero. A resposta também sai reduzida."],
        ["a.igual(Racional(5, 10))", () => simNao(v.a.igual(new Racional(5, 10))), "Como cada número tem uma forma só, comparar é comparar os dois campos."],
        ["Racional z(1, 0);", () => new Racional(1, 0), "Denominador zero é recusado, e z não chega a existir."],
      ],
      dentro: (v) => ["a", "b"].filter((n) => v[n]).map((n) => cartao(n, v[n])),
    },
    ponteiro: {
      titulo: "Erro: copiar um TAD que guarda um ponteiro",
      passos: (v) => [
        ["Circulo a(5, 1, 2);", () => { v.a = new CirculoComPonteiro(5, 1, 2); }, "Este círculo guarda o raio e o endereço de um ponto criado com new."],
        ["Circulo b = a;", () => { v.b = v.a.copiar(); }, "A cópia automática copia o endereço, e não o ponto. Os dois dividem o mesmo centro."],
        ["b.mudarCentro(9, 9);", () => v.b.mudarCentro(9, 9), "O pedido foi só para b."],
        ["a.centro().x()", () => formatar(v.a.centro.x), "Mas a também mudou de lugar: o x do centro dele era 1."],
        ["// b acaba: delete centro", () => v.b.destruir(), "O destrutor de b devolve o ponto. O de a ficou apontando para nada."],
        ["// a acaba: delete centro", () => v.a.destruir(), "O destrutor de a devolve o mesmo ponto pela segunda vez. Em C++, o resultado é imprevisível."],
      ],
      dentro: (v) => {
        if (!v.a) return [];
        const circulos = ["a", "b"].filter((n) => v[n]).map((n) => ({ titulo: n, campos: [["raio", v[n].raio], ["centro", "→ ponto"]] }));
        const { x, y, vivo } = v.a.centro;
        return [...circulos, { titulo: "ponto", nota: `Apontado por: ${circulos.map((c) => c.titulo).join(", ")}`, campos: [["x", x], ["y", y]], aviso: vivo ? "" : "Devolvido", solto: !vivo }];
      },
    },
  };

  // A resposta das duas versões precisa ser a mesma. Se não for, a cena mostra as duas.
  function iguais(v, pergunta) {
    const [a, b] = [pergunta(v.a), pergunta(v.b)];
    return a === b ? `${a}, nas duas versões` : `${a} e ${b}`;
  }

  // Roda a cena e devolve uma foto depois de cada passo.
  function rodar(nome) {
    const v = {};
    const fora = [];
    const fotos = [];
    for (const [codigo, acao, texto] of CENAS[nome].passos(v)) {
      let falha = null;
      try {
        const resposta = acao();
        if (typeof resposta === "string") fora.push({ codigo, resposta });
      } catch (e) {
        if (!(e instanceof Recusa)) throw e;
        falha = e.message;
        fora.push({ codigo, resposta: "erro", falha: true });
      }
      const dentro = CENAS[nome].dentro(v).map((c) => ({
        aviso: "",
        nota: "",
        solto: false,
        ...c,
        campos: c.campos.map(([n, x]) => [n, typeof x === "number" ? formatar(x) : x]),
      }));
      fotos.push({ codigo, texto, falha, fora: [...fora], dentro });
    }
    return { titulo: CENAS[nome].titulo, fotos };
  }

  return { Circulo, Racional, CirculoComPonteiro, Recusa, rodar, cenas: Object.keys(CENAS) };
})();

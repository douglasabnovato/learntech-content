// As cenas da aula: orientação a objetos. Os valores saem de classes de verdade.
globalThis.Laboratorio = Cenas((() => {
  const campos = (o) => ({ ...o });

  return {
    molde: {
      titulo: "Um molde, vários objetos",
      codigo: ["class Livro {", "  constructor(titulo, paginas) {", "    this.titulo = titulo;", "    this.paginas = paginas;", "  }", "}", 'const a = new Livro("Contos", 120);', 'const b = new Livro("Poemas", 80);'],
      rodar(m, foto) {
        class Livro {
          constructor(titulo, paginas) {
            this.titulo = titulo;
            this.paginas = paginas;
          }
        }
        m.paineis = { Classe: { nome: "Livro" } };
        foto(0, "A classe é o molde. Declarar não cria nenhum livro.");
        const novo = (n, linha, args, texto) => {
          m.paineis["Construtor"] = { titulo: args[0], paginas: args[1], this: `o novo ${n}` };
          foto(linha, texto);
          m.paineis[n] = campos(new Livro(...args));
          delete m.paineis["Construtor"];
          foto(3, n === "a" ? "this é o objeto que está nascendo. Os valores viram atributos dele." : "Cada objeto tem os seus valores. Mudar um não mexe no outro.");
        };
        novo("a", 6, ["Contos", 120], "new cria um objeto vazio e chama o construtor com esses valores.");
        novo("b", 7, ["Poemas", 80], "O mesmo molde, com outros valores.");
      },
    },
    metodo: {
      titulo: "O método usa os dados do objeto",
      codigo: ["class Conta {", "  saldo = 0;", "  depositar(valor) {", "    this.saldo += valor;", "    return this;", "  }", "}", "const ana = new Conta();", "const rui = new Conta();", "ana.depositar(50);", "rui.depositar(10).depositar(5);"],
      rodar(m, foto) {
        class Conta {
          saldo = 0;
          depositar(valor) {
            this.saldo += valor;
            return this;
          }
        }
        const [ana, rui] = [new Conta(), new Conta()];
        const ver = () => (m.paineis = { ana: campos(ana), rui: campos(rui) });
        ver();
        foto(8, "Duas contas. Cada uma nasce com o próprio saldo, em zero.");
        ana.depositar(50);
        ver();
        foto(9, "O this é quem está antes do ponto: aqui, ana.");
        rui.depositar(10);
        ver();
        foto(3, "Agora o this é rui. O código do método é um só, para todas as contas.");
        rui.depositar(5);
        ver();
        foto(10, "Como o método devolve this, dá para emendar outra chamada.");
      },
    },
    estrito: {
      titulo: "Erro: o nome digitado errado",
      codigo: ['"use strict";', "let nota1 = 7;", "nata1 = 9;"],
      rodar(m, foto) {
        m.paineis = { Modo: { estrito: "ligado" } };
        foto(0, "Esta linha, no começo do arquivo, liga o modo estrito. Módulos e classes já são assim.");
        m.paineis["Variáveis"] = { nota1: 7 };
        foto(1, "Uma variável, declarada com let.");
        m.saida.push("ReferenceError: nata1 is not defined");
        foto(2, "Sem o modo estrito, nasceria uma variável global chamada nata1, em silêncio, e nota1 continuaria 7.", { falha: "nata1 não foi declarada em lugar nenhum", olha: ["Variáveis.nota1"] });
      },
    },
    referencia: {
      titulo: "Dois nomes, um objeto",
      codigo: ["let a = 10;", "let b = a;", "b += 5;", 'const caneca = { cor: "azul" };', "const outra = caneca;", 'outra.cor = "verde";', "console.log(outra === caneca);"],
      rodar(m, foto) {
        let a = 10;
        let b = a;
        m.paineis = { Números: { a, b } };
        foto(1, "Com números e textos, a atribuição copia o valor.");
        b += 5;
        m.paineis["Números"].b = b;
        foto(2, "Mudar b não mexe em a.", { olha: ["Números.a"] });
        const caneca = { cor: "azul" };
        m.paineis["Nomes"] = { caneca: "objeto 1" };
        m.paineis["Objeto 1"] = campos(caneca);
        foto(3, "Com objetos, o nome guarda o caminho até ele.");
        const outra = caneca;
        m.paineis["Nomes"].outra = "objeto 1";
        foto(4, "A atribuição copia o caminho, e não o objeto.");
        outra.cor = "verde";
        m.paineis["Objeto 1"] = campos(caneca);
        foto(5, "Há um objeto só. Quem olhar pelo nome caneca também vê verde.");
        m.saida.push(String(outra === caneca));
        foto(6, "Os três iguais perguntam se é o mesmo objeto. Para copiar, use { ...caneca } ou structuredClone.");
      },
    },
    estatico: {
      titulo: "O que é da classe, e não do objeto",
      codigo: ["class Musica {", "  static total = 0;", "  constructor(segundos) {", "    this.segundos = segundos;", "    Musica.total++;", "  }", "  static emMinutos(s) {", '    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;', "  }", "}", "const m1 = new Musica(190);", "console.log(Musica.total, m1.total);", "console.log(Musica.emMinutos(m1.segundos));"],
      rodar(m, foto) {
        class Musica {
          static total = 0;
          constructor(segundos) {
            this.segundos = segundos;
            Musica.total++;
          }
          static emMinutos(s) {
            return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
          }
        }
        m.paineis = { "Classe Musica": { total: Musica.total } };
        foto(1, "static põe o atributo na própria classe. Existe um só, mesmo sem nenhum objeto.");
        const m1 = new Musica(190);
        m.paineis = { "Classe Musica": { total: Musica.total }, m1: campos(m1) };
        foto(10, "Nasceu uma música, e a classe contou.");
        m.saida.push(`${Musica.total} ${m1.total}`);
        foto(11, "Pela classe, o total aparece. Pelo objeto, vem undefined: ele não tem esse atributo.", { olha: ["Classe Musica.total"] });
        m.saida.push(Musica.emMinutos(m1.segundos));
        foto(12, "Método estático também se chama pela classe. Serve para contas que não dependem de um objeto.", { olha: ["m1.segundos"] });
      },
    },
    heranca: {
      titulo: "A herança aproveita o que já existe",
      codigo: ["class Produto {", "  constructor(nome) { this.nome = nome; }", "  dados() { return this.nome; }", "}", "class Livro extends Produto {", "  constructor(nome, autoria) {", "    super(nome);", "    this.autoria = autoria;", "  }", "}", 'const l = new Livro("Contos", "Ana");', "console.log(l.dados());"],
      rodar(m, foto) {
        m.paineis = { Livro: { "herda de": "Produto" } };
        foto(4, "extends diz que todo livro é um produto. Livro é a subclasse; Produto, a superclasse.");
        m.paineis.l = { nome: "ainda não há" };
        foto(10, "new chama o construtor de Livro.");
        m.paineis.l.nome = "Contos";
        foto(6, "super chama o construtor de Produto, que preenche a parte comum.");
        m.paineis.l.autoria = "Ana";
        foto(7, "Depois vem o que só os livros têm.");
        m.saida.push("Contos");
        foto(11, "dados não está em Livro. O JavaScript sobe e acha em Produto.", { olha: ["l.nome"] });
      },
    },
    antes: {
      titulo: "Erro: usar this antes do super",
      codigo: ["class Livro extends Produto {", "  constructor(nome, autoria) {", "    this.autoria = autoria;", "    super(nome);", "  }", "}", 'new Livro("Contos", "Ana");'],
      rodar(m, foto) {
        m.paineis = { Livro: { "herda de": "Produto" } };
        foto(0, "Quase igual à cena anterior, com duas linhas trocadas.");
        m.paineis["Construtor"] = { this: "ainda não existe" };
        foto(6, "Numa subclasse, é a superclasse que cria o objeto.");
        m.saida.push("ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor");
        foto(2, "Sem o super, não há objeto para receber a autoria. Troque as duas linhas.", { falha: "o this só passa a existir depois do super", olha: ["Construtor.this"] });
      },
    },
    privado: {
      titulo: "Erro: mexer no que é privado",
      codigo: ["class Cofre {", "  #segredo = 1234;", "  abrir(tentativa) {", '    return tentativa === this.#segredo ? "aberto" : "fechado";', "  }", "}", "const c = new Cofre();", "console.log(c.abrir(1111));", "console.log(c.segredo);", "console.log(c.#segredo);"],
      rodar(m, foto) {
        class Cofre {
          #segredo = 1234;
          abrir(tentativa) {
            return tentativa === this.#segredo ? "aberto" : "fechado";
          }
        }
        const c = new Cofre();
        m.paineis = { "Dentro da classe": { "#segredo": 1234 }, "De fora": { abrir: "pode chamar" } };
        foto(1, "O # torna o atributo privado: ele só existe para o código de dentro das chaves da classe.");
        m.saida.push(c.abrir(1111));
        foto(7, "De fora, conversamos pelos métodos. O segredo não aparece.", { olha: ["De fora.abrir"] });
        m.saida.push(String(c.segredo));
        foto(8, "Sem o #, é outro nome, que ninguém criou.");
        m.saida = ["SyntaxError: Private field '#segredo' must be declared in an enclosing class"];
        foto(9, "É um erro de escrita: com esta linha no arquivo, nada roda, nem as linhas de cima.", { falha: "#segredo só pode ser usado dentro da classe" });
      },
    },
    acesso: {
      titulo: "Ler e trocar com regras",
      codigo: ["class Sala {", "  #lugares = 10;", "  get lugares() { return this.#lugares; }", "  set lugares(n) {", '    if (n < 1) throw new RangeError("Precisa de 1 lugar ou mais");', "    this.#lugares = n;", "  }", "}", "const s = new Sala();", "console.log(s.lugares);", "s.lugares = 25;", "try { s.lugares = 0; } catch (e) { console.log(e.message); }"],
      rodar(m, foto) {
        class Sala {
          #lugares = 10;
          get lugares() {
            return this.#lugares;
          }
          set lugares(n) {
            if (n < 1) throw new RangeError("Precisa de 1 lugar ou mais");
            this.#lugares = n;
          }
        }
        const s = new Sala();
        const ver = () => (m.paineis = { Sala: { "#lugares": s.lugares } });
        ver();
        foto(8, "O número fica escondido.");
        m.saida.push(String(s.lugares));
        foto(9, "Parece um atributo, sem parênteses, mas é o get que roda.", { olha: ["Sala.#lugares"] });
        s.lugares = 25;
        ver();
        foto(10, "Aqui roda o set. Ele confere e guarda.");
        try {
          s.lugares = 0;
        } catch (e) {
          m.saida.push(e.message);
        }
        ver();
        foto(11, "O set recusou, e o valor continua bom. É para isso que se esconde um dado.", { olha: ["Sala.#lugares"] });
      },
    },
    formas: {
      titulo: "O mesmo pedido, respostas diferentes",
      codigo: ['class Forma { area() { return 0; } nome() { return "forma"; } }', "class Quadrado extends Forma {", "  constructor(lado) { super(); this.lado = lado; }", "  area() { return this.lado ** 2; }", "}", "class Retangulo extends Forma {", "  constructor(b, h) { super(); this.b = b; this.h = h; }", "  area() { return this.b * this.h; }", "}", "for (const f of [new Quadrado(3), new Retangulo(2, 5), new Forma()]) {", "  console.log(f.area());", "}"],
      rodar(m, foto) {
        class Forma {
          area() {
            return 0;
          }
        }
        class Quadrado extends Forma {
          constructor(lado) {
            super();
            this.lado = lado;
          }
          area() {
            return this.lado ** 2;
          }
        }
        class Retangulo extends Forma {
          constructor(b, h) {
            super();
            this.b = b;
            this.h = h;
          }
          area() {
            return this.b * this.h;
          }
        }
        foto(0, "Toda forma sabe responder a area.");
        const textos = ["O laço não pergunta de que tipo é: só pede a área. Quem responde é Quadrado.", "O mesmo pedido, e agora quem responde é Retangulo.", "Sem uma versão própria, vale a de Forma. Isto é o polimorfismo: trocar um if por tipo por um método em cada classe."];
        [new Quadrado(3), new Retangulo(2, 5), new Forma()].forEach((f, i) => {
          m.paineis = { f: { classe: f.constructor.name, ...f } };
          m.saida.push(String(f.area()));
          foto(10, textos[i]);
        });
      },
    },
    composicao: {
      titulo: "Um objeto feito de outros",
      codigo: ["class Loja {", "  #itens = [];", "  incluir(produto) { this.#itens.push(produto); return this; }", "  total() { return this.#itens.reduce((s, p) => s + p.preco, 0); }", "}", "const loja = new Loja();", 'loja.incluir({ nome: "Caneca", preco: 30 });', 'loja.incluir({ nome: "Livro", preco: 45 });', "console.log(loja.total());"],
      rodar(m, foto) {
        class Loja {
          #itens = [];
          incluir(produto) {
            this.#itens.push(produto);
            return this;
          }
          total() {
            return this.#itens.reduce((s, p) => s + p.preco, 0);
          }
          quantos() {
            return this.#itens.length;
          }
        }
        const loja = new Loja();
        const ver = () => (m.paineis = { Loja: { itens: loja.quantos() } });
        ver();
        foto(5, "Uma loja não é um produto: ela tem produtos. Quando a frase pede tem, use composição.");
        loja.incluir({ nome: "Caneca", preco: 30 });
        ver();
        foto(6, "O primeiro entrou.");
        loja.incluir({ nome: "Livro", preco: 45 });
        ver();
        foto(7, "Serve qualquer objeto que tenha preco. A loja não precisa saber de que classe ele é.");
        m.saida.push(String(loja.total()));
        foto(8, "A loja pede o preço de cada um e soma.", { olha: ["Loja.itens"] });
      },
    },
    perdido: {
      titulo: "Erro: o método que perdeu o dono",
      codigo: ["class Botao {", "  cliques = 0;", "  clicar() { this.cliques++; }", "}", "const b = new Botao();", "b.clicar();", "const solto = b.clicar;", "const preso = () => b.clicar();", "preso();", "solto();"],
      rodar(m, foto) {
        class Botao {
          cliques = 0;
          clicar() {
            this.cliques++;
          }
        }
        const b = new Botao();
        b.clicar();
        m.paineis = { b: campos(b) };
        foto(5, "Antes do ponto está b, e o this é ele.");
        m.paineis["Funções"] = { solto: "o método, sem dono" };
        foto(6, "Aqui não há parênteses: guardamos a função. O dono não vai junto.");
        m.paineis["Funções"].preso = "chama b.clicar()";
        foto(7, "Esta outra função guarda a chamada inteira, com o ponto.");
        b.clicar();
        m.paineis.b = campos(b);
        foto(8, "Funciona. É a forma de passar um método para addEventListener ou setTimeout.");
        m.saida.push("TypeError: Cannot read properties of undefined (reading 'cliques')");
        foto(9, "Sem nada antes do ponto, o this é undefined.", { falha: "a função foi chamada sem um objeto", olha: ["Funções.solto"] });
      },
    },
  };
})());

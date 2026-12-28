// Roda os programas e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Oficina = (() => {
  // Marca as casas: { atual: [1], errado: [2] }. As outras ficam sem destaque.
  function casas(valores, { atual = [], lidas = [], errado = [] } = {}, rotulos = valores.map((_, i) => i)) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    return valores.map((valor, i) => ({ valor: String(valor), rotulo: String(rotulos[i]), estado: estado(i) }));
  }
  const de = (inicio, fim) => Array.from({ length: Math.max(fim - inicio, 0) }, (_, i) => inicio + i);

  // Cada cena recebe foto(linha, texto, faixas, variaveis, falha). Uma faixa é [nome, casas].
  const CENAS = {
    laco: {
      titulo: "Somar com um laço",
      codigo: ["int soma = 0;", "for (int i = 0; i < n; i++)", "  soma += v[i];"],
      rodar(foto) {
        const v = [5, 2, 8];
        let soma = 0;
        foto(0, "Um vetor de 3 valores. O laço usa sempre as mesmas duas variáveis.", [["O vetor", casas(v)]], { soma, i: "–" });
        v.forEach((x, i) => {
          soma += x;
          foto(2, `Soma v[${i}], que é ${x}.`, [["O vetor", casas(v, { atual: [i], lidas: de(0, i) })]], { soma, i });
        });
        foto(1, "i chega a 3, e o laço para. O total é 15.", [["O vetor", casas(v, { lidas: de(0, 3) })]], { soma, i: 3 });
      },
    },
    recursao: {
      titulo: "Recursão: o ponteiro anda",
      codigo: ["int somar(const int* v, int n) {", "  if (n == 0) return 0;", "  return v[0] + somar(v + 1, n - 1);", "}"],
      rodar(foto) {
        const v = [5, 2, 8];
        const contas = [];
        const mostrar = (l, t, i, atual, volta = "–") =>
          foto(l, t, [["O vetor", casas(v, { atual: i < 3 ? [i] : [], lidas: de(0, i) })], ["Contas que esperam", casas(contas, { atual }, contas.map((_, k) => `n = ${3 - k}`))]], { n: 3 - i, "o que voltou": volta });
        const somar = (i) => {
          if (i === v.length) {
            mostrar(1, "Agora n é 0: não sobrou nada, e a soma de nada é 0. As respostas começam a voltar.", i, [], 0);
            return 0;
          }
          contas.push(`${v[i]} + ?`);
          mostrar(2, i === 0 ? "v[0] é 5. Falta a soma do resto: a mesma pergunta, para um vetor que começa uma casa depois." : `Para esta chamada, v começa na casa ${i}. Por isso v[0] é ${v[i]}.`, i, [i]);
          const resto = somar(i + 1);
          const total = v[i] + resto;
          contas[i] = `${v[i]} + ${resto}`;
          mostrar(2, `O resto deu ${resto}. Então ${v[i]} + ${resto} = ${total}${i === 0 ? ", e acabou" : ""}.`, i, [i], total);
          contas.pop();
          return total;
        };
        somar(0);
      },
    },
    metades: {
      titulo: "O menor: dividir ao meio",
      codigo: ["int menor(const int* v, int n) {", "  if (n == 1) return v[0];", "  int meio = n / 2;", "  int e = menor(v, meio);", "  int d = menor(v + meio, n - meio);", "  return e < d ? e : d;", "}"],
      rodar(foto) {
        const v = [7, 3, 9, 4];
        const mostrar = (l, t, atual, vars = {}) => foto(l, t, [["O vetor", casas(v, { atual })]], { e: "–", d: "–", ...vars });
        mostrar(2, "São 4 valores. O meio é 2: duas casas para cada lado.", []);
        mostrar(3, "Pergunta o menor da metade da esquerda. Ela também se divide, até sobrar 1 valor de cada lado.", [0, 1]);
        const e = Math.min(v[0], v[1]);
        mostrar(3, `A esquerda respondeu ${e}.`, [1], { e });
        mostrar(4, "Agora a metade da direita: ela começa em v + 2.", [2, 3], { e });
        const d = Math.min(v[2], v[3]);
        mostrar(4, `A direita respondeu ${d}.`, [3], { e, d });
        mostrar(5, `Entre ${e} e ${d}, fica o ${Math.min(e, d)}. A pilha só chegou a 3 chamadas de altura. Com 1.000 valores, chegaria a 11.`, [v.indexOf(Math.min(e, d))], { e, d });
      },
    },
    passoZero: {
      titulo: "Erro: um passo que não anda",
      codigo: ["void mostrar(int a, int b, int passo) {", "  if (a > b) return;", "  std::cout << a << ' ';", "  mostrar(a + passo, b, passo);", "}"],
      rodar(foto) {
        const chamadas = [];
        const mostrar = (l, t, falha) => foto(l, t, [["Valor de a em cada chamada", casas(chamadas, falha ? { errado: [chamadas.length - 1] } : { atual: [chamadas.length - 1] }, chamadas.map((_, i) => `${i + 1}ª`))]], { b: 8, passo: 0 }, falha);
        chamadas.push(1);
        mostrar(2, "Alguém pediu de 1 a 8, com passo 0. O caso base existe: parar quando a passar de b.");
        for (let i = 0; i < 3; i++) {
          chamadas.push(1);
          mostrar(3, i === 0 ? "1 + 0 é 1: a nova chamada recebe o mesmo problema, e não um menor." : "De novo 1. A pilha cresce, e nada muda.");
        }
        chamadas.push("…");
        mostrar(3, "Ter caso base não basta: cada chamada precisa chegar mais perto dele. A nossa função recusa o passo 0.", "a pilha enche, e o programa cai");
      },
    },
    copias: {
      titulo: "Erro: trocar as cópias",
      codigo: ["void trocar(int a, int b) {", "  int t = a;", "  a = b;", "  b = t;", "}", "trocar(x, y);"],
      rodar(foto) {
        const fora = [3, 8];
        const dentro = [3, 8, "–"];
        const mostrar = (l, t, atual) => foto(l, t, [["Quem chamou", casas(fora, {}, ["x", "y"])], ["Dentro de trocar", casas(dentro, { atual }, ["a", "b", "t"])]], {});
        mostrar(0, "a e b recebem cópias de x e y.", [0, 1]);
        dentro[2] = dentro[0];
        mostrar(1, "Guarda o 3 em t, para não perder.", [2]);
        dentro[0] = dentro[1];
        mostrar(2, "a recebe 8.", [0]);
        dentro[1] = dentro[2];
        mostrar(3, "b recebe 3. Aqui dentro, a troca deu certo.", [1]);
        foto(5, "A função acabou, e as cópias sumiram com ela.", [["Quem chamou", casas(fora, { errado: [0, 1] }, ["x", "y"])]], {}, "x e y continuam como estavam");
      },
    },
    enderecos: {
      titulo: "Trocar pelos endereços",
      codigo: ["void trocar(int* a, int* b) {", "  int t = *a;", "  *a = *b;", "  *b = t;", "}", "trocar(&x, &y);"],
      rodar(foto) {
        const fora = [3, 8];
        let t = "–";
        const mostrar = (l, texto, atual, dentro) => foto(l, texto, [["Quem chamou", casas(fora, { atual }, ["x", "y"])], ["Dentro de trocar", casas(["→ x", "→ y", t], { atual: dentro }, ["a", "b", "t"])]], {});
        mostrar(0, "Agora a e b guardam os endereços de x e y.", [], [0, 1]);
        t = fora[0];
        mostrar(1, "*a é o valor que está em x: 3. Ele vai para t.", [0], [2]);
        fora[0] = fora[1];
        mostrar(2, "O valor de y vai para x. Quem mudou foi a variável de fora.", [0], []);
        fora[1] = t;
        mostrar(3, "O 3, guardado em t, vai para y.", [1], []);
        foto(5, "A função acabou, e a troca ficou. Com referências, int& a, o efeito é o mesmo, e a chamada é trocar(x, y).", [["Quem chamou", casas(fora, { lidas: [0, 1] }, ["x", "y"])]], {});
      },
    },
    ponteiros: {
      titulo: "Trocar ponteiros, não valores",
      codigo: ["int *p = &x, *q = &y;", "int* t = p;", "p = q;", "q = t;", "std::cout << *p << ' ' << x;"],
      rodar(foto) {
        const valores = { x: 3, y: 8 };
        let [p, q, t] = ["x", "y", null];
        const seta = (a) => (a === null ? "–" : `→ ${a}`);
        const mostrar = (l, texto, atual, lidas = []) => foto(l, texto, [["Valores", casas(Object.values(valores), { lidas }, ["x", "y"])], ["Ponteiros", casas([seta(p), seta(q), seta(t)], { atual }, ["p", "q", "t"])]], { "*p": valores[p], "*q": valores[q] });
        mostrar(0, "p aponta para x, e q aponta para y.", [0, 1]);
        t = p;
        mostrar(1, "Guarda em t o endereço que estava em p.", [2]);
        p = q;
        mostrar(2, "p passa a apontar para y. Nenhum valor mudou.", [0]);
        q = t;
        mostrar(3, "q passa a apontar para x.", [1]);
        mostrar(4, "Aparece 8 3: *p agora é o valor de y, e x continua 3. Trocar dois endereços é rápido, mesmo se cada um levar a um bloco enorme.", [], [0, 1]);
      },
    },
    crescer: {
      titulo: "Um vetor que cresce na leitura",
      codigo: ["if (quantos == cabem) {", "  int* maior = new int[cabem * 2];", "  // copia de v para maior", "  delete[] v;  v = maior;", "  cabem *= 2;", "}", "v[quantos] = x;  quantos++;"],
      rodar(foto) {
        let v = [6];
        let quantos = 1;
        const mostrar = (l, t, marcas, x, maior = null, noMaior = {}) =>
          foto(l, t, [["Bloco de v", casas(v, marcas)], ...(maior ? [["Bloco maior", casas(maior, noMaior)]] : [])], { x, quantos, cabem: v.length });
        mostrar(0, "Não sabemos quantos números virão. O 6 já entrou, num bloco de 1 casa.", {}, "–");
        for (const x of [1, 4, 7]) {
          if (quantos === v.length) {
            const maior = new Array(v.length * 2).fill("");
            mostrar(1, `Chegou o ${x}, e não há casa livre. Pede um bloco com o dobro: ${maior.length} casas.`, {}, x, maior);
            v.forEach((valor, i) => (maior[i] = valor));
            mostrar(2, quantos === 1 ? "Copia o valor que já tinha." : `Copia os ${quantos} valores que já tinha.`, { lidas: de(0, quantos) }, x, maior, { atual: de(0, quantos) });
            v = maior;
            mostrar(3, "Devolve o bloco antigo. v passa a guardar o endereço do novo.", {}, x);
          }
          v[quantos] = x;
          quantos++;
          mostrar(6, `O ${x} entra na casa ${quantos - 1}.`, { atual: [quantos - 1] }, x);
        }
        mostrar(6, "O 7 não precisou de cópia nenhuma. Dobrar de cada vez faz as cópias ficarem raras.", { lidas: de(0, quantos) }, "–");
      },
    },
    enderecoVelho: {
      titulo: "Erro: endereço velho",
      codigo: ["int* primeiro = &v[0];", "int* maior = new int[4];", "// copia de v para maior", "delete[] v;  v = maior;", "*primeiro = 9;"],
      rodar(foto) {
        const antigo = [6, 1];
        const maior = ["", "", "", ""];
        const guardado = { primeiro: "casa 0 do bloco antigo" };
        foto(0, "Guarda o endereço da casa 0, para usar depois.", [["Bloco antigo", casas(antigo, { atual: [0] })]], guardado);
        foto(1, "Mais adiante, o vetor precisa crescer.", [["Bloco antigo", casas(antigo)], ["Bloco maior", casas(maior)]], guardado);
        antigo.forEach((x, i) => (maior[i] = x));
        foto(2, "Copia os valores.", [["Bloco antigo", casas(antigo, { lidas: [0, 1] })], ["Bloco maior", casas(maior, { atual: [0, 1] })]], guardado);
        foto(3, "O bloco antigo foi devolvido. v mudou de endereço, mas primeiro não ficou sabendo.", [["Bloco antigo, devolvido", casas(["?", "?"])], ["Bloco de v", casas(maior)]], guardado);
        foto(4, "Para não errar, guarde a posição, que é 0, e não o endereço. v[0] funciona antes e depois.", [["Bloco antigo, devolvido", casas(["?", "?"], { errado: [0] })], ["Bloco de v", casas(maior)]], guardado, "gravou num bloco que já foi devolvido");
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, faixas, variaveis, falha = null) =>
      fotos.push({ linha, texto, falha, faixas: faixas.map(([nome, lista]) => ({ nome, casas: lista })), saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();

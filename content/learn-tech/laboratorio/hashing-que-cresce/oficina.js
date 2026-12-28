// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const LIVRE = "";
  const POR_BALDE = 2;
  const binario = (n, bits) => n.toString(2).padStart(bits, "0");

  // Uma faixa de casas. Embaixo de cada uma vai o número da posição, ou o que vier em rotulos.
  function faixa(nome, valores, { atual = [], lidas = [], errado = [] } = {}, rotulos = valores.map((_, i) => String(i))) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    return { nome, casas: valores.map((valor, i) => ({ valor: String(valor), rotulo: rotulos[i], estado: estado(i) })) };
  }
  // As casas de um balde. marcas traz chaves, e não posições: { atual: [9] }.
  function balde(nome, chaves, marcas, rotular = () => "") {
    const casas = [...chaves, ...Array(Math.max(0, POR_BALDE - chaves.length)).fill(LIVRE)];
    const onde = (quais = []) => quais.map((c) => casas.indexOf(c)).filter((i) => i >= 0);
    return faixa(nome, casas, { atual: onde(marcas.atual), lidas: onde(marcas.lidas), errado: onde(marcas.errado) }, casas.map((c, i) => (c === LIVRE ? "" : rotular(c, i))));
  }

  // Tabela extensível: chaves de 4 bits. diretorio guarda o nome do balde de cada entrada.
  const BITS = 4;
  // fortes diz quantos bits do rótulo o balde usa: eles aparecem em negrito.
  const comBits = (f, fortes) => ({ ...f, casas: f.casas.map((c) => ({ ...c, fortes })) });
  const mostrarExtensivel = ({ diretorio, baldes }, { entrada = [], ...marcas } = {}) => {
    const bits = Math.log2(diretorio.length);
    return [
      faixa("Diretório", diretorio, { atual: entrada }, diretorio.map((_, e) => binario(e, bits))),
      ...Object.entries(baldes).map(([nome, { local, chaves }]) => comBits(balde(`Balde ${nome}: ${local} ${local === 1 ? "bit" : "bits"}`, chaves, marcas, (c) => binario(c, BITS)), local)),
    ];
  };
  const comUmBit = () => ({ diretorio: ["A", "B"], baldes: { A: { local: 1, chaves: [2, 5] }, B: { local: 1, chaves: [9, 12] } } });
  const comDoisBits = () => ({ diretorio: ["A", "A", "B", "C"], baldes: { A: { local: 1, chaves: [2, 5] }, B: { local: 2, chaves: [9] }, C: { local: 2, chaves: [12, 14] } } });
  const dividida = () => ({ diretorio: ["A", "D", "B", "C"], baldes: { A: { local: 2, chaves: [2, 3] }, D: { local: 2, chaves: [5] }, B: { local: 2, chaves: [9] }, C: { local: 2, chaves: [12, 14] } } });

  // Tabela com hashing linear: 2 baldes no começo. O balde da vez leva um aviso no nome.
  // As chaves que não cabem no balde vão para uma faixa própria, logo depois dele.
  const mostrarLinear = (lista, vez, marcas = {}) =>
    lista.flatMap((chaves, b) => {
      const doBalde = balde(`Balde ${b}${b === vez ? " (é a vez dele)" : ""}`, chaves.slice(0, POR_BALDE), marcas);
      const extras = chaves.slice(POR_BALDE);
      return extras.length ? [doBalde, { ...balde(`Extra do balde ${b}`, extras, marcas), casas: balde("", extras, marcas).casas.slice(0, extras.length) }] : [doBalde];
    });

  const ACHAR = ["int entrada = chave >> (4 - bits);", "Balde& b = *diretorio[entrada];", "procura a chave em b"];
  const INSERIR = ["while (o balde está cheio) {", "  if (local == bits) dobrar();", "  dividir();", "}", "balde.push_back(chave);"];
  const ONDE = ["int b = chave % base;", "if (b < vez)", "  b = chave % (2 * base);"];

  // Cada cena recebe foto(linha, texto, faixas, variaveis, falha).
  const CENAS = {
    crescer: {
      titulo: "Crescer de uma vez",
      codigo: ["for (int chave : antiga) {", "  int p = chave % 11;", "  nova[p] = chave;", "}"],
      rodar(foto) {
        const antiga = [10, LIVRE, 7, 13, LIVRE];
        const nova = Array(11).fill(LIVRE);
        const mostrar = (chave, p) => [faixa("Tabela antiga", antiga, { lidas: chave === undefined ? [] : [antiga.indexOf(chave)] }), faixa("Tabela nova", nova, { atual: p === undefined ? [] : [p] })];
        foto(0, "A tabela de 5 posições está enchendo. O programa reserva outra, de 11, e vai levar as chaves para lá.", mostrar());
        for (const chave of [10, 7, 13]) {
          const p = chave % 11;
          nova[p] = chave;
          foto(2, `O ${chave} estava na posição ${chave % 5}. Agora, ${chave} % 11 = ${p}.${chave === 13 ? " Todas as chaves foram copiadas. Com um milhão delas, esta inserção demoraria muito mais que as outras." : ""}`, mostrar(chave, p), { chave, p });
        }
      },
    },
    copiar: {
      titulo: "Erro: copiar sem refazer a conta",
      codigo: ["for (int p = 0; p < 5; p++)", "  nova[p] = antiga[p];", "int p = chave % 11;", "return nova[p] == chave;"],
      rodar(foto) {
        const antiga = [10, LIVRE, 7, 13, LIVRE];
        const nova = [...antiga, ...Array(6).fill(LIVRE)];
        foto(1, "Este programa copia cada chave para a mesma posição da tabela nova.", [faixa("Tabela antiga", antiga), faixa("Tabela nova", nova, { atual: [0, 2, 3] })]);
        foto(2, "Agora, buscar o 7. A tabela tem 11 posições, e 7 % 11 = 7.", [faixa("Tabela nova", nova, { atual: [7] })], { chave: 7, p: 7 });
        foto(3, "A posição 7 está livre. O 7 ficou na posição 2, onde a conta nova não procura.", [faixa("Tabela nova", nova, { lidas: [2], errado: [7] })], { chave: 7, p: 7 }, "o 7 está na tabela e não foi achado");
      },
    },
    bits: {
      titulo: "Os primeiros bits dizem o balde",
      codigo: ACHAR,
      rodar(foto) {
        const t = comDoisBits();
        const variaveis = { chave: 9, bits: 2 };
        foto(0, "As chaves vão de 0 a 15 e aparecem também em binário, com 4 bits. O diretório usa os 2 primeiros: são 4 entradas, e cada uma diz o nome de um balde.", mostrarExtensivel(t));
        foto(0, "Buscar o 9, que é 1001. Os 2 primeiros bits são 10.", mostrarExtensivel(t, { entrada: [2] }), variaveis);
        foto(2, "A entrada 10 leva ao balde B, e o 9 está lá. Nenhum outro balde foi aberto.", mostrarExtensivel(t, { atual: [9] }), variaveis);
        foto(1, "As entradas 00 e 01 levam ao mesmo balde, o A. Ele só usa 1 bit, que é a profundidade local dele: guarda tudo o que começa com 0.", mostrarExtensivel(t, { entrada: [0, 1], lidas: [2, 5] }), { bits: 2 });
      },
    },
    dobrar: {
      titulo: "Dobrar o diretório",
      codigo: INSERIR,
      rodar(foto) {
        const t = comUmBit();
        foto(0, "O diretório usa 1 bit e tem 2 entradas. Vai entrar o 14, que é 1110.", mostrarExtensivel(t), { chave: 14 });
        foto(0, "O primeiro bit é 1: balde B. Ele está cheio.", mostrarExtensivel(t, { entrada: [1], lidas: [9, 12] }), { chave: 14 });
        t.diretorio = ["A", "A", "B", "B"];
        foto(1, "O balde B já usa todos os bits do diretório. O diretório dobra: cada entrada vira duas, e nenhuma chave se move.", mostrarExtensivel(t, { entrada: [0, 1, 2, 3] }), { chave: 14 });
        t.diretorio = ["A", "A", "B", "C"];
        t.baldes.B = { local: 2, chaves: [9] };
        t.baldes.C = { local: 2, chaves: [12] };
        foto(2, "Só o balde B se divide, pelo segundo bit. O 9 é 1001 e fica em B. O 12 é 1100 e vai para o balde novo, C.", mostrarExtensivel(t, { atual: [9, 12] }), { chave: 14 });
        t.baldes.C.chaves.push(14);
        foto(4, "O 14 começa com 11 e entra em C. O balde A não mudou, e agora duas entradas levam a ele.", mostrarExtensivel(t, { atual: [14] }), { chave: 14 });
      },
    },
    dividir: {
      titulo: "Dividir sem dobrar",
      codigo: INSERIR,
      rodar(foto) {
        const t = comDoisBits();
        foto(0, "Agora entra o 3, que é 0011. A entrada 00 leva ao balde A, que está cheio.", mostrarExtensivel(t, { entrada: [0], lidas: [2, 5] }), { chave: 3 });
        foto(1, "O balde A usa 1 bit, e o diretório tem 2. Duas entradas levam a ele, então não é preciso dobrar.", mostrarExtensivel(t, { entrada: [0, 1] }), { chave: 3 });
        t.diretorio = ["A", "D", "B", "C"];
        t.baldes = { A: { local: 2, chaves: [2] }, D: { local: 2, chaves: [5] }, B: t.baldes.B, C: t.baldes.C };
        foto(2, "O balde A se divide pelo segundo bit. O 2 é 0010 e fica. O 5 é 0101 e vai para o balde novo, D. A entrada 01 passa a levar a D.", mostrarExtensivel(t, { entrada: [1], atual: [2, 5] }), { chave: 3 });
        t.baldes.A.chaves.push(3);
        foto(4, "O 3 entra em A. Só um balde foi mexido, e o diretório continua do mesmo tamanho.", mostrarExtensivel(t, { atual: [3] }), { chave: 3 });
      },
    },
    esquecer: {
      titulo: "Erro: dividir sem repartir as chaves",
      codigo: ["Balde* d = new Balde();", "diretorio[1] = d;", ...ACHAR],
      rodar(foto) {
        const t = comDoisBits();
        foto(0, "O balde A vai se dividir. Este programa só cria o balde novo.", mostrarExtensivel(t, { lidas: [2, 5] }));
        t.diretorio = ["A", "D", "B", "C"];
        t.baldes = { A: { local: 2, chaves: [2, 5] }, D: { local: 2, chaves: [] }, B: t.baldes.B, C: t.baldes.C };
        foto(1, "A entrada 01 já leva ao balde D. Mas o 5, que é 0101, ficou em A.", mostrarExtensivel(t, { entrada: [1], lidas: [5] }));
        foto(2, "Agora, buscar o 5. Os 2 primeiros bits são 01.", mostrarExtensivel(t, { entrada: [1] }), { chave: 5 });
        const faixas = mostrarExtensivel(t, { lidas: [5] });
        faixas[2].casas[0].estado = "errado";
        foto(4, "O balde D está vazio. A busca responde que o 5 não está.", faixas, { chave: 5 }, "o 5 está na tabela e não foi achado");
      },
    },
    juntar: {
      titulo: "Remover e juntar baldes",
      codigo: ["tira a chave do balde", "while (o amigo tem os mesmos bits,", "       e os dois cabem num balde)", "  junta os dois;", "while (ninguém usa todos os bits)", "  corta o diretório pela metade;"],
      rodar(foto) {
        const t = dividida();
        t.baldes.D.chaves = [];
        foto(0, "O 5 saiu, e o balde D ficou vazio. O amigo dele é o balde A: 00 e 01 só diferem no último bit.", mostrarExtensivel(t, { entrada: [0, 1], lidas: [2, 3] }), { chave: 5 });
        t.diretorio = ["A", "A", "B", "C"];
        t.baldes = { A: { local: 1, chaves: [2, 3] }, B: t.baldes.B, C: t.baldes.C };
        foto(3, "As chaves dos dois cabem num balde só. D some, e o balde A volta a usar 1 bit.", mostrarExtensivel(t, { entrada: [0, 1], atual: [2, 3] }), { chave: 5 });
        t.baldes.C.chaves = [12];
        foto(0, "Agora sai o 14. O balde C fica com uma chave, e o amigo dele, B, tem outra.", mostrarExtensivel(t, { lidas: [9, 12] }), { chave: 14 });
        t.diretorio = ["A", "A", "B", "B"];
        t.baldes = { A: t.baldes.A, B: { local: 1, chaves: [9, 12] } };
        foto(3, "As duas cabem num balde. C some, e B volta a usar 1 bit.", mostrarExtensivel(t, { entrada: [2, 3], atual: [9, 12] }), { chave: 14 });
        t.diretorio = ["A", "B"];
        foto(5, "Nenhum balde usa 2 bits. O diretório volta a ter 2 entradas.", mostrarExtensivel(t, { entrada: [0, 1] }), { chave: 14 });
      },
    },
    linear: {
      titulo: "Hashing linear: um balde de cada vez",
      codigo: ["baldes[posicao(chave)].push_back(chave);", "if (a carga passa de 75%)", "  dividir o balde da vez;", "vez = vez + 1;", "if (vez == base) {", "  base = 2 * base;", "  vez = 0;", "}"],
      rodar(foto) {
        const vars = (vez, base, carga) => ({ vez, base, carga: `${carga}%` });
        foto(0, "Aqui não há diretório. São 2 baldes, com 2 casas cada. O 4, o 6 e o 7 ocupam 3 das 4 casas: 75%, o limite.", mostrarLinear([[4, 6], [7]], 0), vars(0, 2, 75));
        foto(0, "10 % 2 = 0. O balde 0 está cheio, e o 10 fica como extra, ligado a ele. São 4 chaves para 4 casas: a carga passou do limite.", mostrarLinear([[4, 6, 10], [7]], 0, { atual: [10] }), vars(0, 2, 100));
        foto(2, "É a vez do balde 0. As chaves dele usam a conta nova, chave % 4. O 4 dá 0 e fica. O 6 e o 10 dão 2 e vão para o balde novo.", mostrarLinear([[4], [7], [6, 10]], 0, { atual: [4, 6, 10] }), vars(0, 2, 67));
        foto(3, "A vez passa para o balde 1. Nenhum outro balde foi mexido.", mostrarLinear([[4], [7], [6, 10]], 1), vars(1, 2, 67));
        foto(0, "Entra o 14. 14 % 2 = 0, mas o balde 0 já se dividiu, então vale 14 % 4 = 2. O balde 2 está cheio, e o 14 fica como extra.", mostrarLinear([[4], [7], [6, 10, 14]], 1, { atual: [14] }), vars(1, 2, 83));
        foto(2, "A carga passou de 75%. Quem se divide é o balde 1, porque é a vez dele, e não o que encheu. 7 % 4 = 3: o 7 vai para o balde 3.", mostrarLinear([[4], [], [6, 10, 14], [7]], 1, { atual: [7] }), vars(1, 2, 63));
        foto(6, "Os 2 baldes do começo já se dividiram. A rodada acabou: agora são 4, e a vez volta ao balde 0. O extra do balde 2 espera a vez dele.", mostrarLinear([[4], [], [6, 10, 14], [7]], 0, { lidas: [14] }), vars(0, 4, 63));
      },
    },
    duascontas: {
      titulo: "Buscar com duas contas",
      codigo: ONDE,
      rodar(foto) {
        const lista = [[4], [7], [6, 10]];
        const mostrar = (marcas) => mostrarLinear(lista, 1, marcas);
        foto(0, "No meio da rodada, o balde 0 já se dividiu, e o balde 1 ainda não. A busca precisa saber qual conta usar.", mostrar(), { vez: 1, base: 2 });
        foto(0, "Buscar o 10. 10 % 2 = 0.", mostrar({ lidas: [4] }), { chave: 10, b: 0, vez: 1 });
        foto(2, "O balde 0 vem antes da vez: já se dividiu. Vale a conta nova, 10 % 4 = 2, e o 10 está no balde 2.", mostrar({ atual: [10] }), { chave: 10, b: 2, vez: 1 });
        foto(1, "Agora, o 7. 7 % 2 = 1, e o balde 1 ainda não se dividiu. A primeira conta basta, e o 7 está lá.", mostrar({ atual: [7] }), { chave: 7, b: 1, vez: 1 });
      },
    },
    sonova: {
      titulo: "Erro: usar só a conta nova",
      codigo: ["int b = chave % (2 * base);", "procura a chave em baldes[b]"],
      rodar(foto) {
        const lista = [[4], [7], [6, 10]];
        foto(0, "Este programa usa chave % 4 para todas as chaves. Para o 10, dá 2, e ele está lá.", mostrarLinear(lista, 1, { atual: [10] }), { chave: 10, b: 2 });
        foto(0, "Para o 7, a conta dá 7 % 4 = 3. Mas só existem os baldes 0, 1 e 2.", mostrarLinear(lista, 1), { chave: 7, b: 3 });
        foto(1, "O balde 1 ainda não se dividiu, e o 7 continua nele. O programa lê fora do vetor de baldes.", [...mostrarLinear(lista, 1, { lidas: [7] }), faixa("Balde 3?", ["?"], { errado: [0] }, [""])], { chave: 7, b: 3 }, "o balde 3 não existe");
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, faixas, variaveis = {}, falha = null) => fotos.push({ linha, texto, falha, faixas, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();

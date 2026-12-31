// A foto absurda: as quantidades passam, e as três regras quebram. Depois, o conserto com duas trocas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const FOTO = [
    { id: "L1", cliente: "Ana", bicicleta: "B1", saida: 9, volta: 11 },
    { id: "L2", cliente: "Beto", bicicleta: "B1", saida: 10, volta: null },
    { id: "L3", cliente: "Ana", bicicleta: "B1", saida: 12, volta: null },
    { id: "L4", cliente: "Caio", bicicleta: "B2", saida: 15, volta: 14 },
  ];
  const fim = (a) => a.volta ?? Infinity;
  const cruza = (a, b) => a.bicicleta === b.bicicleta && fim(a) > b.saida && fim(b) > a.saida;
  const invertido = (a) => a.volta !== null && a.volta <= a.saida;
  const abertos = (f, b) => f.filter((a) => a.bicicleta === b && a.volta === null);
  const REGRAS = [
    ["um aberto por vez", (f) => f.every((a) => abertos(f, a.bicicleta).length <= 1)],
    ["volta depois da saída", (f) => !f.some(invertido)],
    ["sem horários cruzados", (f) => !f.some((a, i) => f.slice(i + 1).some((b) => cruza(a, b)))],
  ];
  const horas = (a) => (a.volta === null ? `${a.saida}, sem volta` : `${a.saida} às ${a.volta}`);
  return motor({
    quantidades: {
      titulo: "As quantidades passam",
      codigo: ["cada aluguel tem 1 cliente", "cada aluguel tem 1 bicicleta"],
      rodar(foto) {
        const ver = (linha, texto, campo) => foto(linha, texto, [{ nome: "Os quatro aluguéis", itens: FOTO.map((a) => item(a.id, campo ? a[campo] : horas(a), campo ? "pronto" : "")) }], [conta("Clientes por aluguel", campo ? 1 : "…"), conta("Bicicletas por aluguel", campo === "bicicleta" ? 1 : "…")]);
        ver(undefined, "Quatro aluguéis, com a hora de saída e a de volta. O desenho de classes aceita?");
        ver(0, "Um cliente para cada aluguel. Passa.", "cliente");
        ver(1, "Uma bicicleta para cada aluguel. Passa. Mas olhe quantas vezes aparece B1.", "bicicleta");
      },
    },
    abertos: {
      titulo: "Duas regras quebradas",
      codigo: ["regra 1: no máximo um aberto por bicicleta", "regra 2: a volta é depois da saída"],
      rodar(foto) {
        const ver = (linha, texto, marca, a = "…", b = "…") => foto(linha, texto, [{ nome: "Os quatro aluguéis", itens: FOTO.map((x) => item(x.id, `${x.bicicleta}, ${horas(x)}`, marca(x) ? "marcado" : "")) }], [conta("Abertos em B1", a), conta("Voltas antes da saída", b)]);
        const l = abertos(FOTO, "B1");
        ver(0, "Quais aluguéis ainda não voltaram?", () => false);
        ver(0, "L2 e L3, os dois com a B1. A mesma bicicleta está com duas pessoas.", (x) => l.includes(x), l.length);
        ver(1, "Agora compare as horas. Alguma volta veio antes da saída?", () => false, l.length);
        ver(1, "Em L4, saiu às 15 e voltou às 14. O desenho aceitou isso também.", invertido, l.length, FOTO.filter(invertido).length);
      },
    },
    cruzar: {
      titulo: "Dois a dois",
      codigo: ["pegue dois aluguéis da mesma bicicleta", "um terminou antes de o outro começar?", "não? eles se cruzam"],
      rodar(foto) {
        const b1 = FOTO.filter((a) => a.bicicleta === "B1");
        const PARES = [[0, 1], [0, 2], [1, 2]];
        const ver = (linha, texto, k, sabe) => { const par = PARES[k].map((i) => b1[i]); const feitos = PARES.slice(0, sabe ? k + 1 : k); foto(linha, texto, [{ nome: "Aluguéis de B1", itens: b1.map((a) => item(a.id, horas(a), !par.includes(a) ? "" : !sabe ? "atual" : cruza(...par) ? "marcado" : "pronto")) }], [conta("Este par", sabe ? (cruza(...par) ? "cruza" : "não cruza") : "…"), conta("Pares que se cruzam", feitos.filter(([i, j]) => cruza(b1[i], b1[j])).length)]); };
        ver(0, "L1 volta às 11, e L2 sai às 10. Eles se cruzam?", 0, false);
        ver(2, "Sim: das 10 às 11, a B1 estava em dois lugares.", 0, true);
        ver(1, "L1 e L3: um volta às 11, e o outro sai às 12.", 1, true);
        ver(0, "L2 não voltou, e L3 sai às 12. E este par?", 2, false);
        ver(2, "Cruza, das 12 em diante. Quem não voltou cruza com tudo o que vem depois.", 2, true);
      },
    },
    conserto: {
      titulo: "O menor conserto",
      codigo: ["confira as três regras", "mude o mínimo", "confira de novo"],
      rodar(foto) {
        const muda = (f, id, novo) => f.map((a) => (a.id === id ? { ...a, ...novo } : a));
        const um = muda(FOTO, "L2", { bicicleta: "B3" });
        const dois = muda(um, "L4", { volta: 16 });
        const ver = (linha, texto, f, mudou, sabe = true) => foto(linha, texto, [{ nome: "Os quatro aluguéis", itens: f.map((a) => item(a.id, `${a.bicicleta}, ${horas(a)}`, a.id === mudou ? "atual" : "")) }, { nome: "As regras", itens: REGRAS.map(([n, vale]) => item(n, sabe ? (vale(f) ? "vale" : "quebrada") : "…", !sabe ? "" : vale(f) ? "pronto" : "marcado")) }], [conta("Regras quebradas", sabe ? REGRAS.filter(([, vale]) => !vale(f)).length : "…")]);
        ver(0, "As três regras estão quebradas. Com quantas mudanças tudo se acerta?", FOTO);
        ver(1, "L2 passa para outra bicicleta, a B3. Quantas regras isso conserta?", um, "L2", false);
        ver(2, "Duas de uma vez. Falta a volta antes da saída.", um, "L2");
        ver(2, "L4 volta às 16. Nenhuma quebrada. Guarde a foto antiga: ela virou um teste.", dois, "L4");
      },
    },
  });
})();

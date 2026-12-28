// O braço do disco, a fome da trilha 95, a área de espera e a tecla. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PEDIDOS = [82, 17, 95, 43, 60, 9];
  const crescente = (l) => [...l].sort((a, b) => a - b);
  const REGRAS = {
    chegada: () => PEDIDOS,
    perto: () => {
      const falta = [...PEDIDOS];
      const ordem = [];
      for (let aqui = 50; falta.length; ) {
        aqui = falta.reduce((a, b) => (Math.abs(b - aqui) < Math.abs(a - aqui) ? b : a));
        falta.splice(falta.indexOf(aqui), 1);
        ordem.push(aqui);
      }
      return ordem;
    },
    elevador: () => [...crescente(PEDIDOS.filter((x) => x >= 50)), ...crescente(PEDIDOS.filter((x) => x < 50)).reverse()],
    subida: () => [...crescente(PEDIDOS.filter((x) => x >= 50)), ...crescente(PEDIDOS.filter((x) => x < 50))],
  };
  const braco = (titulo, regra, codigo, inicio, fim) => ({
    titulo,
    codigo: ["o braço está na trilha 50", codigo, "some o quanto andou"],
    rodar(foto) {
      const feitos = [];
      let aqui = 50;
      let andou = 0;
      const ver = (linha, texto) => foto(linha, texto, [{ nome: "Pedidos, por trilha", itens: crescente(PEDIDOS).map((p) => item(p, feitos.includes(p) ? `${feitos.indexOf(p) + 1}º` : "espera", p === aqui ? "atual" : feitos.includes(p) ? "pronto" : "")) }], [conta("Braço na trilha", aqui), conta("Andou", andou)]);
      ver(0, inicio);
      const ordem = REGRAS[regra]();
      ordem.forEach((p, i) => {
        const d = Math.abs(p - aqui);
        const de = aqui;
        andou += d;
        aqui = p;
        feitos.push(p);
        ver(i === ordem.length - 1 ? 2 : 1, `Da ${de} à ${p}: anda ${d}.${i === ordem.length - 1 ? ` ${fim}` : ""}`);
      });
    },
  });
  const fome = (titulo, regra, fim) => ({
    titulo,
    codigo: ["um pedido espera na 95", "não param de chegar pedidos perto da 50", regra === "perto" ? "vá ao mais perto" : "siga subindo até o último, e só então volte"],
    rodar(foto) {
      const novos = [52, 49, 53, 48, 54, 51, 50, 52];
      const falta = [95, novos.shift()];
      let aqui = 50;
      let n = 0;
      const perto = (l) => l.reduce((a, b) => (Math.abs(b - aqui) < Math.abs(a - aqui) ? b : a));
      const ver = (linha, texto) => foto(linha, texto, [{ nome: "Na fila", itens: falta.map((p) => item(p, "", p === 95 ? "marcado" : "")) }], [conta("Braço na trilha", aqui), conta("Passaram na frente da 95", n)]);
      ver(0, "A 95 chegou primeiro. O braço está na 50.");
      while (falta.includes(95)) {
        // Subindo, o elevador só olha para cima. A 95 está sempre lá.
        const x = perto(regra === "perto" ? falta : falta.filter((p) => p >= aqui));
        falta.splice(falta.indexOf(x), 1);
        aqui = x;
        if (x !== 95) n++;
        if (novos.length) falta.push(novos.shift());
        ver(x === 95 ? 2 : 1, x === 95 ? fim : `Atende a ${x}.${falta.length > 1 ? ` Já chegou a ${falta.at(-1)}.` : ""}`);
      }
    },
  });
  const espera = (titulo, lugares, fim) => ({
    titulo,
    codigo: ["chegam pacotes em rajada", "o que não cabe se perde", "sai 1 por vez"],
    rodar(foto) {
      let dentro = 0;
      let perdidos = 0;
      const ver = (linha, texto) => foto(linha, texto, [{ nome: "Área de espera", itens: Array.from({ length: lugares }, (_, i) => item(i < dentro ? "●" : "…", i < dentro ? "cheio" : "livre", i < dentro ? "atual" : "nada")) }], [conta("Esperando", dentro), conta("Perdidos", perdidos)]);
      ver(0, `Uma área de ${lugares} lugares, vazia.`);
      [3, 3, 0, 0, 1].forEach((c, t) => {
        const cabe = Math.min(c, lugares - dentro);
        dentro += cabe;
        perdidos += c - cabe;
        const texto = c === 0 ? "Não chega nada." : c === 1 ? "Chega 1." : `Chegam ${c}.`;
        ver(c > cabe ? 1 : 0, texto + (c > cabe ? ` Só cabem ${cabe}: perdeu-se ${c - cabe}.` : c ? " Cabe tudo." : " A área vai esvaziando."));
        if (dentro) dentro--;
        ver(2, t === 4 ? fim : "Sai um para o programa.");
      });
    },
  });
  return motor({
    chegada: braco("Por ordem de chegada", "chegada", "atenda na ordem em que pediram", "Pediram, nesta ordem, 82, 17, 95, 43, 60 e 9.", "Total: 295. Justa e lenta."),
    perto: braco("O mais perto", "perto", "vá sempre ao mais perto", "Os mesmos pedidos. Agora, sempre o mais perto do braço.", "Total: 145. Parecia imbatível."),
    elevador: braco("O elevador", "elevador", "suba até o último e volte descendo", "Os mesmos pedidos. O braço sobe até o último e desce atendendo.", "Total: 131, o menor dos quatro."),
    subida: braco("Só na subida", "subida", "suba atendendo e volte ao mais baixo", "Atende só subindo. No fim, volta direto ao mais baixo.", "Total: 165. A espera fica parecida para todos."),
    fomeperto: fome("A fome, com o mais perto", "perto", "Só agora a 95, porque pararam de chegar outros. Oito passaram na frente."),
    fomeelevador: fome("A fome, com o elevador", "elevador", "Subindo, a próxima é a 95. Só um passou na frente."),
    area4: espera("Área de 4 lugares", 4, "Sai mais um. Um se perdeu na segunda rajada."),
    area6: espera("Área de 6 lugares", 6, "Sai mais um. Nenhum perdido: a área aguentou a rajada."),
  });
})();

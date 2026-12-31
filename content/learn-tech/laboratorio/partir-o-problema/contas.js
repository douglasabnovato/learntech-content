// O mutirão da praça: quem espera quem, a parte esquecida e o que muda a conta. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const PARTES = { "lixo": [1, []], "lixar": [1, ["lixo"]], "pintar": [1, ["lixar"]], "secar": [2, ["pintar"]], "repintar": [1, ["secar"]], "podar": [2, []], "lanche": [1, []] };
  const horas = (partes) => { const fim = {}; for (const [p, [h, espera]] of Object.entries(partes)) { const c = Math.max(0, ...espera.map((e) => fim[e])); fim[p] = c + h; } return fim; };
  const agenda = (titulo, partes, falas, lugar) => ({
    titulo,
    codigo: ["o que não espera ninguém?", "comece todas essas juntas", "acabou uma? solte quem a esperava"],
    rodar(foto) {
      const fim = horas(partes), total = Math.max(...Object.values(fim));
      const setas = Object.entries(partes).flatMap(([p, [, es]]) => es.map((e) => [e, p]));
      const ver = (l, t, h) => {
        const est = Object.fromEntries(Object.entries(partes).map(([p, [d]]) => [p, h < 0 ? "" : fim[p] <= h ? "pronto" : fim[p] - d <= h ? "atual" : ""]));
        const soltos = Object.keys(partes).filter((p) => !partes[p][1].length && !setas.some(([a]) => a === p));
        foto(l, t, [{ nome: "Não esperam ninguém, e ninguém espera", itens: soltos.map((p) => item(p, `${partes[p][0]} h`, est[p])) }], [conta("Hora do mutirão", h < 0 ? "antes de começar" : `${h} h`), conta("Praça pronta em", h === total ? `${total} h` : "…")], mapa(Object.fromEntries(Object.entries(lugar).filter(([p]) => partes[p])), setas, 114, est, () => "", (p) => `${partes[p][0]} h`, true));
      };
      for (const [l, h, t] of falas(fim, total)) ver(l, t, h);
    },
  });
  const LUGAR = { "lixo": [30, 24], "lixar": [140, 24], "pintar": [270, 24], "secar": [270, 90], "repintar": [100, 90] };
  const semSecar = Object.fromEntries(Object.entries(PARTES).filter(([p]) => p !== "secar").map(([p, x]) => [p, p === "repintar" ? [1, ["pintar"]] : x]));
  const O_QUE_SE_SABE = [["6 bancos", "n", 7], ["1,5 m² cada", "m", 2], ["2 demãos", "d", 3], ["doados em 1998", "ano", 2005], ["um coração riscado", "marca", "nada"]];
  const crivo = (titulo, abertura, nome, conta1, mostra, fala, fim) => ({
    titulo,
    codigo: ["pegue uma coisa que se sabe", "troque por outros valores e refaça", "a resposta mudou? fica", "nenhum valor muda? risque"],
    rodar(foto) {
      const base = { n: 6, m: 1.5, d: 2, ano: 1998, marca: "coração" }, certa = conta1(base), res = [];
      const ver = (l, t, i, v = mostra(certa)) => foto(l, t, [{ nome: "O que se sabe dos bancos", itens: O_QUE_SE_SABE.map(([x], k) => item(x, res[k] ?? "", res[k] === "fica" ? "pronto" : k === i ? "atual" : "")) }], [conta(nome, v)]);
      ver(0, abertura, -1);
      O_QUE_SE_SABE.forEach(([x, k, outro], i) => {
        const curto = (a) => mostra(a).split(", ").at(-1), nova = conta1({ ...base, [k]: outro }), muda = mostra(nova) !== mostra(certa);
        ver(1, fala(k, outro), i, "…");
        res[i] = muda ? "fica" : "riscado";
        ver(muda ? 2 : 3, muda ? `Mudou: iria de ${curto(certa)} para ${curto(nova)}. “${x}” fica.` : `Nem com esse, nem com outro valor: continua ${curto(certa)}. “${x}” sai desta conta.`, i);
      });
      ver(3, fim, -1);
    },
  });
  const falas = (k, o) => ({ n: "E se fossem 7 bancos?", m: "E se cada banco tivesse 2 m²?", d: "E se fossem 3 demãos?", ano: `E se a doação fosse em ${o}?`, marca: "E se não houvesse coração nenhum?" })[k];
  const br = (n) => String(n).replace(".", ",");
  return motor({
    mutirao: agenda("Quem começa agora?", PARTES, (f, total) => [[0, -1, "Sete partes. As setas dizem quem espera quem. Quais podem começar já?"], [1, 0, "Lixo, poda e lanche não esperam ninguém. As três começam juntas."], [2, 1, "O lixo saiu do chão, e isso soltou a lixa dos bancos."], [2, 2, "Bancos lixados: começa a pintura. A poda acabou também."], [2, 3, "Agora, só esperar a tinta secar. Esperar também é uma parte."], [2, 5, "Secou. Pode vir a segunda demão."], [2, total, `Pronto em ${total} horas. Somando as partes, uma de cada vez, seriam 9.`]], LUGAR),
    esquecida: agenda("A parte esquecida", semSecar, (f, total) => [[0, -1, "O mesmo plano, mas alguém esqueceu de escrever “secar”. Quanto tempo ele promete?"], [1, 0, "Começam o lixo, a poda e o lanche, como antes."], [2, 2, "Lixo e lixa feitos. Vai a primeira demão."], [2, 3, "O plano manda pintar de novo na mesma hora. A tinta ainda está molhada."], [2, total, `O papel diz ${total} horas. A praça de verdade leva 6: faltaram as 2 de secar.`]], LUGAR),
    tinta: crivo("Quantas latas de tinta?", "Cada lata cobre 10 m². O que, desta lista, muda o número de latas?", "Tinta", (b) => b.n * b.m * b.d, (a) => `${br(a)} m², ${Math.ceil(a / 10)} latas`, falas, "Sobraram três. 6 × 1,5 × 2 = 18 m², e isso pede 2 latas."),
    idade: crivo("Quantos anos em 2028?", "Mesma lista, outra pergunta: os bancos fazem 30 anos em 2028. O que muda essa conta?", "Idade", (b) => 2028 - b.ano, (a) => `${a} anos`, falas, "Agora só o ano ficou. O que era enfeite virou o que importa: depende da pergunta."),
  });
})();

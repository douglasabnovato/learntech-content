// Repartir 256 endereços, a ordem ruim, o vizinho e o curioso. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PEDIDOS = { hóspedes: 100, câmeras: 40, trabalho: 20, ligação: 2 };
  const tamanhoDe = (n) => { let t = 4; while (t - 2 < n) t *= 2; return t; };
  const repartir = (foto, ordem, abertura, frase, fecho) => {
    let pedacos = [{ de: 0, t: 256, nome: "" }];
    const feitos = {};
    const ver = (linha, texto, atual = "") => foto(linha, texto, [
      { nome: "Pedidos, em aparelhos", itens: ordem.map((n) => item(n, `${PEDIDOS[n]}`, n === atual ? "atual" : feitos[n] ? "pronto" : "")) },
      { nome: "A faixa, de .0 a .255", itens: pedacos.map((p) => item(p.nome || "livre", `.${p.de} a .${p.de + p.t - 1}`, p.nome && p.nome === atual ? "atual" : p.nome ? "pronto" : "")) },
    ], [conta("Livres", pedacos.filter((p) => !p.nome).reduce((s, p) => s + p.t, 0)), conta("Buracos no meio", pedacos.filter((p, i) => !p.nome && i < pedacos.length - 1).length)]);
    ver(0, abertura);
    for (const nome of ordem) {
      const t = tamanhoDe(PEDIDOS[nome]);
      const comeco = (p) => Math.ceil(p.de / t) * t;
      const i = pedacos.findIndex((p) => !p.nome && comeco(p) + t <= p.de + p.t);
      const [p, de] = [pedacos[i], comeco(pedacos[i])];
      pedacos.splice(i, 1, ...[{ de: p.de, t: de - p.de, nome: "" }, { de, t, nome }, { de: de + t, t: p.de + p.t - de - t, nome: "" }].filter((x) => x.t > 0));
      feitos[nome] = true;
      ver(2, frase[nome], nome);
    }
    ver(3, fecho);
  };
  return motor({
    repartir: {
      titulo: "Do maior para o menor",
      codigo: ["ordena os pedidos", "acha o tamanho que serve", "e encaixa onde pode começar", "sobrou quanto?"],
      rodar(foto) {
        repartir(foto, ["hóspedes", "câmeras", "trabalho", "ligação"], "São 256 endereços e quatro pedidos. Cada pedaço tem 4, 8, 16, 32, 64 ou 128, e perde dois.", {
          hóspedes: "Para 100, 64 é pouco. Vai um de 128, o /25, do .0 ao .127.",
          câmeras: "Para 40, um de 64, o /26. Ele começa em .128, logo depois.",
          trabalho: "Para 20, um de 32, o /27. Começa em .192.",
          ligação: "Para 2, um de 4, o /30. Começa em .224.",
        }, "Coube tudo, sem buraco. Os 28 livres ficaram no fim, e ninguém precisou procurar lugar.");
      },
    },
    desordem: {
      titulo: "Fora de ordem",
      codigo: ["pega o pedido que chegou", "acha o tamanho que serve", "e encaixa onde pode começar", "sobrou quanto?"],
      rodar(foto) {
        repartir(foto, ["ligação", "hóspedes", "câmeras", "trabalho"], "Os mesmos pedidos, na ordem em que chegaram. O menor veio na frente. O que muda?", {
          ligação: "A ligação pega os quatro primeiros, do .0 ao .3. Parece bom.",
          hóspedes: "Um pedaço de 128 só começa em .0 ou .128. O .0 está ocupado: vai para .128, e abre um buraco.",
          câmeras: "Depois dos hóspedes, a faixa acabou. É preciso voltar ao buraco e achar onde cabem 64: em .64.",
          trabalho: "Os 32 do trabalho começam em .32. O buraco foi quase todo usado.",
        }, "Coube, porque voltamos ao buraco. Quem só segue em frente diria que não há lugar para as câmeras.");
      },
    },
    vizinho: {
      titulo: "Vizinho ou roteador?",
      codigo: ["apaga a parte dos aparelhos", "deu a mesma rede?", "sim: fala direto", "não: manda ao roteador"],
      rodar(foto) {
        const rede = (fim, barra) => fim - (fim % 2 ** (32 - barra));
        const ver = (linha, texto, b, ma, mb, marca = "") => {
          const engano = ma !== mb && rede(b, mb) !== rede(10, mb);
          const [ra, rb] = [rede(10, ma), rede(b, ma)];
          foto(linha, texto, [
            { nome: "Quem quer falar", itens: [item(".10", `máscara /${ma}`, marca === "a" ? "marcado" : "atual"), item(`.${b}`, `máscara /${mb}`, marca === "b" ? "marcado" : "")] },
            { nome: "A conta feita pelo .10", itens: [item(`.10 vira .${ra}`, "a rede dele", linha ? "pronto" : ""), item(`.${b} vira .${rb}`, engano ? "conta errada" : "a rede do outro", linha ? (ra === rb && !engano ? "pronto" : "marcado") : "")] },
          ], [conta("Para o .10, o outro é", linha ? (engano ? "vizinho, por engano" : ra === rb ? "vizinho" : "de outra rede") : "?")]);
        };
        ver(0, "O 192.168.50.10 quer falar com o .120. Com a máscara /25, a rede muda de 128 em 128.", 120, 25, 25);
        ver(2, "Os dois viram .0. São vizinhos: a conversa é direta, pelo comutador.", 120, 25, 25);
        ver(3, "Com o .130, a conta dá .0 e .128. Redes diferentes: o recado vai para o roteador.", 130, 25, 25);
        ver(2, "Os mesmos dois endereços, com a máscara /24 nos dois. Agora ambos viram .0, e são vizinhos.", 130, 24, 24);
        ver(2, "E se só o .10 está com /24, por engano? Ele acha que o .130 é vizinho e chama direto. Ninguém responde.", 130, 24, 25, "a");
        ver(2, "Com o .120, ele fala bem. Fala com alguns e não com outros: olhe primeiro a máscara dele.", 120, 24, 25, "a");
      },
    },
    curioso: {
      titulo: "O hóspede curioso",
      codigo: ["tudo junto", "só endereços separados", "rede virtual, e tudo liberado", "rede virtual e regra"],
      rodar(foto) {
        const ver = (linha, texto, rede, internet, caixa, marca = "", mudou = -1, protegido = caixa === "não alcança" ? "sim" : "não") => foto(linha, texto, [
          { nome: "O computador do hóspede", itens: [item("endereço", rede[0], mudou === 0 ? "atual" : ""), item("rede virtual", rede[1], mudou === 1 ? "atual" : "")] },
          { nome: "O que ele alcança", itens: [item("internet", internet, internet === "alcança" ? "pronto" : ""), item("caixa", caixa, marca)] },
        ], [conta("O caixa está protegido?", protegido)]);
        ver(0, "Todos na mesma rede. O hóspede imprimiu um poema na recepção. Se alcança a impressora, alcança o caixa.", ["o mesmo de todos", "nenhuma"], "alcança", "alcança", "marcado");
        ver(1, "A Tainá dá ao hóspede outra faixa de endereços. Pronto?", ["dos hóspedes", "nenhuma"], "alcança", "não, por enquanto", "", 0, "parece");
        ver(1, "Não. Ele troca o endereço do próprio computador por um do trabalho, e está dentro de novo.", ["um do trabalho", "nenhuma"], "alcança", "alcança", "marcado", 0);
        ver(2, "Agora a rede virtual: trocar o endereço não adianta mais. Só que o roteador liga tudo com tudo.", ["dos hóspedes", "hóspedes"], "alcança", "alcança", "marcado", 1);
        ver(3, "Entra a regra no roteador: hóspede vai à internet, e não vai ao caixa.", ["dos hóspedes", "hóspedes"], "alcança", "não alcança", "atual");
        ver(3, "Os três juntos: faixa própria, rede virtual e regra. E falta testar o não, do lado do hóspede.", ["dos hóspedes", "hóspedes"], "alcança", "não alcança", "pronto");
      },
    },
  });
})();

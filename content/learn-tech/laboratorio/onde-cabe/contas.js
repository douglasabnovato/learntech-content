// Três regras para os mesmos buracos, e a saída das páginas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const REGRAS = {
    primeiro: ["olhe os buracos na ordem", "pare no primeiro que serve"],
    melhor: ["olhe todos os buracos", "fique com o mais justo"],
    pior: ["olhe todos os buracos", "fique com o maior"],
  };
  const acha = (regra, b, n) => {
    const servem = b.map((t, i) => [t, i]).filter(([t]) => t >= n);
    if (!servem.length) return -1;
    if (regra === "primeiro") return servem[0][1];
    return servem.reduce((m, x) => ((regra === "melhor" ? x[0] < m[0] : x[0] > m[0]) ? x : m))[1];
  };
  const guarda = (titulo, regra, comeco, pedidos, falas) => ({
    titulo,
    codigo: [...REGRAS[regra], "guarde e anote a sobra", "ninguém serve: não coube"],
    rodar(foto) {
      const livres = [...comeco];
      let k = 0, dentro = 0;
      const ver = (linha, i, estado) => foto(linha, falas[k++], [{ nome: "Buracos livres", itens: livres.map((t, j) => item(`${j + 1}º`, String(t), j === i ? estado : "")) }, { nome: "Pedidos", itens: pedidos.map((n, j) => item(String(n), j < dentro ? "guardado" : estado === "marcado" && j === dentro ? "não coube" : "", j < dentro ? "pronto" : estado === "marcado" && j === dentro ? "marcado" : "")) }], [conta("Livre no total", livres.reduce((a, b) => a + b, 0))]);
      ver(0, -1, "");
      for (const n of pedidos) {
        const i = acha(regra, livres, n);
        if (i < 0) { ver(3, -1, "marcado"); return; }
        livres[i] -= n; dentro++;
        ver(2, i, "atual");
      }
    },
  });
  const B = [140, 210, 90], P = [50, 120, 100];
  return motor({
    primeiro: guarda("O primeiro que serve", "primeiro", B, P, ["Três buracos livres e três pedidos: 50, 120 e 100.", "O 50 entra no primeiro buraco. Sobram 90 ali.", "O 120 só cabe no segundo. Sobram 90.", "Faltou o 100. Há 270 livres, mas em três pedaços de 90."]),
    melhor: guarda("O mais justo", "melhor", B, P, ["Os mesmos buracos e os mesmos pedidos.", "O 50 entra no de 90, o mais justo. A sobra é 40.", "O 120 entra no de 140. A sobra é 20.", "O 100 cabe no de 210. Entrou tudo."]),
    perde: guarda("O mais justo também perde", "melhor", [20, 15], [13, 15, 7], ["Outros números: dois buracos e três pedidos.", "O 13 entra no de 15. A sobra é 2, que quase não serve.", "O 15 vai para o de 20. A sobra é 5.", "O 7 não coube: há 5 e 2, separados. Nenhuma regra vence sempre."]),
    paginas: {
      titulo: "Cortar em páginas",
      codigo: ["corte o programa em páginas", "ponha cada uma num quadro livre", "conte a sobra da última"],
      rodar(foto) {
        const PAGINA = 4096, bytes = 10000, n = Math.ceil(bytes / PAGINA), quadros = ["outro", "", "", "outro", "", "outro"];
        const ver = (linha, texto, novo = -1, sobra = "…") => foto(linha, texto, [{ nome: "Quadros da memória", itens: quadros.map((q, i) => item(`${i + 1}º`, q || "livre", i === novo ? "atual" : q.startsWith("pág") ? "pronto" : "")) }], [conta("Páginas", n), conta("Sobra, em bytes", sobra)]);
        ver(0, "São 10.000 bytes. Em páginas de 4.096, dá três. Os quadros livres estão separados.");
        for (let p = 1; p <= n; p++) { const i = quadros.indexOf(""); quadros[i] = `pág. ${p}`; ver(1, ["A primeira página vai para o 2º quadro.", "A segunda, para o 3º.", "A terceira, para o 5º. Não precisam ficar juntas."][p - 1], i); }
        ver(2, "Coube. O desperdício ficou dentro da última página.", -1, (n * PAGINA - bytes).toLocaleString("pt-BR"));
      },
    },
  });
})();

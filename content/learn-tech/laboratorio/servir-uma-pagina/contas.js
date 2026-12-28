// O caminho do pedido, o conserto certo e o 403 com tudo certo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const SITES = { "circo.test": "/srv/circo", "escola.test": "/srv/escola" };
  const DISCO = { "/srv": 0o755, "/srv/circo": 0o755, "/srv/circo/index.html": 0o644, "/srv/circo/fotos": 0o750, "/srv/circo/fotos/leao.jpg": 0o644, "/srv/escola": 0o755, "/srv/escola/index.html": 0o600 };
  // Anda pelo caminho, uma parte por vez, como o servidor faz. Devolve o que viu e a resposta.
  const atender = (disco, site, caminho) => {
    const arquivo = (SITES[site] ?? SITES["circo.test"]) + (caminho === "/" ? "/index.html" : caminho);
    const partes = arquivo.split("/").slice(1);
    const vistos = [];
    let aqui = "";
    for (const [i, parte] of partes.entries()) {
      aqui += `/${parte}`;
      if (!(aqui in disco)) return { arquivo, partes, vistos: [...vistos, "não existe"], codigo: 404 };
      vistos.push(disco[aqui].toString(8));
      if (!(disco[aqui] & (i < partes.length - 1 ? 1 : 4))) return { arquivo, partes, vistos, codigo: 403 };
    }
    return { arquivo, partes, vistos, codigo: 200 };
  };
  const fileira = ({ partes, vistos, codigo }, ate) => ({ nome: "O caminho, da raiz ao arquivo", itens: partes.map((p, i) => item(p, i <= ate ? (vistos[i] ?? "") : "", i > ate || i >= vistos.length ? "" : i < vistos.length - 1 ? "pronto" : codigo === 200 ? "atual" : "marcado")) });
  return motor({
    pedido: {
      titulo: "Seguir um pedido",
      codigo: ["de qual site é?", "que arquivo é?", "dá para passar pelas pastas e ler?"],
      rodar(foto) {
        const PEDIDOS = [
          ["circo.test", "/", "Pastas abertas e arquivo que se lê. A página sai: 200."],
          ["circo.test", "/fotos/leao.jpg", "A foto se pode ler, mas a pasta “fotos” não deixa entrar. É a porta do corredor: 403."],
          ["circo.test", "/preco.html", "As pastas deixam passar, e o arquivo não existe: 404."],
          ["escola.test", "/", "A página da escola tem 600: só o dono lê. O servidor não é o dono: 403."],
          ["outro.test", "/", "Achou a página. É a do circo, e não a do site pedido: 200."],
        ];
        foto(0, "O servidor roda com uma conta sem poderes. Para ele, vale o último número de cada permissão.", [{ nome: "O pedido", itens: [] }, { nome: "O caminho, da raiz ao arquivo", itens: [] }], [conta("Resposta", "?")]);
        for (const [site, caminho, frase] of PEDIDOS) {
          const r = atender(DISCO, site, caminho);
          const pedido = { nome: "O pedido", itens: [item(site, "site"), item(caminho, "caminho")] };
          foto(1, SITES[site] ? `Pedido de ${site}${caminho === "/" ? "" : caminho}. O arquivo é ${r.arquivo}.` : `Ninguém conhece ${site}. Este servidor mostra o primeiro site: ${r.arquivo}.`, [pedido, fileira(r, -1)], [conta("Resposta", "?")]);
          foto(2, frase, [pedido, fileira(r, 9)], [conta("Resposta", r.codigo)]);
        }
      },
    },
    conserto: {
      titulo: "Qual é o conserto?",
      codigo: ["pede a foto", "lê o registro e confere as pastas", "muda uma coisa só", "pede de novo"],
      rodar(foto) {
        const disco = { ...DISCO };
        const FOTO = "/fotos/leao.jpg";
        const ver = (linha, texto, extra) => { const r = atender(disco, "circo.test", FOTO); foto(linha, texto, [fileira(r, 9)], [conta("Resposta", r.codigo), conta("Qualquer conta grava?", extra ?? (Object.values(disco).some((m) => m & 2) ? "sim" : "não"))]); };
        ver(0, "O navegador diz “proibido”. O arquivo da foto está em 644, e todos podem ler. O que há de errado?");
        ver(1, "O registro diz que falta passagem em alguma parte do caminho. Pasta por pasta, acha-se a “fotos”, em 750.");
        disco["/srv/circo/fotos"] = 0o777; ver(2, "Alguém sugere 777. A foto abre. Mas agora qualquer conta da máquina grava na pasta.");
        disco["/srv/circo/fotos"] = 0o751; ver(2, "Com 751, quem não é dono nem do grupo só passa pela pasta. Não vê a lista e não grava.");
        ver(3, "A foto abre, e as outras contas da máquina só ganharam a passagem.");
      },
    },
    lista: {
      titulo: "Proibido, e tudo em ordem",
      codigo: ["o Linux deixa?", "o Apache deixa a pasta?", "a pasta tem página?", "responde"],
      rodar(foto) {
        const ver = (linha, texto, estados, resposta, atual = -1, marca = "atual") => foto(linha, texto, [{ nome: "As três conferências", itens: ["permissões", "regra Require", "index.html"].map((n, i) => item(n, estados[i], i === atual ? marca : ["certas", "libera", "existe"].includes(estados[i]) ? "pronto" : "")) }], [conta("Resposta", resposta)]);
        ver(0, "Pastas em 755, arquivos em 644, e mesmo assim o endereço circo.test/fotos/ responde 403. Por quê?", ["?", "?", "?"], "403");
        ver(0, "Primeira conferência: as permissões do Linux. Estão certas, da raiz até a pasta.", ["certas", "?", "?"], "403", 0);
        ver(1, "Segunda: a regra do Apache. “Require all granted” libera a pasta.", ["certas", "libera", "?"], "403", 1);
        ver(2, "Terceira: o pedido é de uma pasta, e nela não há index.html. Com a lista desligada, a resposta é 403.", ["certas", "libera", "não existe"], "403", 2, "marcado");
        ver(2, "Há dois jeitos: ligar a lista, que mostra todos os arquivos, ou pôr uma página na pasta.", ["certas", "libera", "não existe"], "403", 2);
        ver(3, "Com a página no lugar, a resposta é 200. Os três disseram sim.", ["certas", "libera", "existe"], "200", 2);
      },
    },
  });
})();

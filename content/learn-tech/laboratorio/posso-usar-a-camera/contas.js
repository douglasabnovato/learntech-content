// A hora do pedido, o segundo não, a margem do GPS e o ninho no mapa. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const metros = (a, b) => {
    const rad = (g) => (g * Math.PI) / 180;
    const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
    return Math.round(2 * 6371000 * Math.asin(Math.sqrt(h)));
  };
  const LAGO = { nome: "lago", lat: -10.7612, lon: -50.3524, margem: 8 };
  const BANCO = { nome: "banco", lat: -10.7613, lon: -50.3525, margem: 10 };
  const PORTAO = { nome: "portão", lat: -10.7632, lon: -50.3524, margem: 8 };
  return motor({
    hora: {
      titulo: "Cinco perguntas",
      codigo: ["pede tudo ao abrir", "pede no toque em “fotografar”"],
      rodar(foto) {
        const PEDIDOS = ["câmera", "microfone", "localização", "contatos", "avisos"];
        const ver = (linha, texto, pedidos, estado, detalhe, serve) => foto(linha, texto, [{ nome: "O app pede", itens: pedidos.map((p) => item(p, detalhe, estado)) }], [conta("Perguntas", pedidos.length), conta("A Bete sabe para quê?", serve)]);
        ver(0, "Primeira abertura. A Bete ainda não viu um pássaro, e já são cinco perguntas.", PEDIDOS, "atual", "", "não");
        ver(0, "Ela nega todas. O app gastou o pedido da câmera sem ninguém querer fotografar.", PEDIDOS, "marcado", "negado", "não");
        ver(1, "Do outro jeito: nada ao abrir. Ela entra, anota e conhece o app.", [], "", "", "nada a perguntar");
        ver(1, "Ela toca em “fotografar”. Agora vem uma pergunta só, e o motivo está à vista.", ["câmera"], "atual", "", "sim");
        ver(1, "Ela concede. Se negasse, a anotação continuaria funcionando, sem foto.", ["câmera"], "pronto", "concedido", "sim");
      },
    },
    nao: {
      titulo: "Depois do primeiro não",
      codigo: ["nunca pedida: pedir", "negada: explicar e oferecer", "negada de novo: seguir sem", "mostrar o caminho das configurações"],
      rodar(foto) {
        const ver = (linha, texto, sistema, app, estado, nega) => foto(linha, texto, [{ nome: "O sistema", itens: [item(sistema)] }, { nome: "A pessoa vê", itens: [item(app, "", estado)] }], [conta("Vezes que negou", nega)]);
        ver(0, "A pessoa toca em “fotografar”, e o Android pergunta.", "mostra a pergunta", "pode usar a câmera?", "atual", 0);
        ver(1, "Ela nega. Este app não trata o “não”: ela toca, e nada acontece.", "negada", "nada", "marcado", 1);
        ver(1, "Do outro jeito, o app diz para que serve e deixa a escolha com ela.", "negada", "para juntar uma foto. Quer tentar?", "pronto", 1);
        ver(2, "Ela tenta e nega de novo. No Android, a pergunta não aparece mais.", "não pergunta mais", "anote sem a foto", "pronto", 2);
        ver(3, "Se mudar de ideia, só pelas configurações. Mostre o caminho, sem insistir.", "não pergunta mais", "como ligar a câmera", "pronto", 2);
      },
    },
    margem: {
      titulo: "O mesmo lugar?",
      codigo: ["mede a distância", "soma as duas margens", "distância menor: pode ser o mesmo"],
      rodar(foto) {
        const ver = (linha, texto, a, b, estado = "") => {
          const [d, m] = [metros(a, b), a.margem + b.margem];
          foto(linha, texto, [{ nome: "As posições", itens: [a, b].map((p) => item(p.nome, `margem ${p.margem} m`, estado)) }], [conta("Distância", `${d} m`), conta("Soma das margens", linha ? `${m} m` : "?")]);
        };
        ver(0, "Duas posições, anotadas por dois celulares. As coordenadas são inventadas.", LAGO, BANCO, "atual");
        ver(1, "Cada uma pode errar alguns metros. As margens se somam.", LAGO, BANCO, "atual");
        ver(2, "16 é menos que 18: pode ser o mesmo lugar. A conta não diz que é.", LAGO, BANCO, "pronto");
        ver(2, "Já o portão está bem além das margens: provavelmente é outro lugar.", LAGO, PORTAO, "marcado");
      },
    },
    ninho: {
      titulo: "O ninho no mapa",
      codigo: ["quatro casas: o lugar exato", "três casas", "duas casas: só a região", "arredonda antes de enviar"],
      rodar(foto) {
        const corta = (casas) => ({ lat: Number(LAGO.lat.toFixed(casas)), lon: Number(LAGO.lon.toFixed(casas)) });
        const diz = (p, casas) => `${p.lat.toFixed(casas).replace(".", ",")} e ${p.lon.toFixed(casas).replace(".", ",")}`;
        const ver = (linha, texto, casas, estado, servidor) => foto(linha, texto, [{ nome: "Vai para o mapa", itens: [item(diz(corta(casas), casas), "", estado)] }], [conta("Distância do ninho", `${metros(LAGO, corta(casas))} m`), conta("O servidor sabe o lugar?", servidor)]);
        ver(0, "O ninho de uma ave rara, com a posição exata num mapa público. Qualquer um chega lá.", 4, "marcado", "sim");
        ver(1, "Com três casas, o ponto anda pouco. Quem procura ainda acha.", 3, "marcado", "quase");
        ver(2, "Com duas, o lago e o portão viram o mesmo ponto. O mapa mostra a região, e não a árvore.", 2, "atual", "não");
        ver(3, "A conta é feita no celular. O que não foi enviado não vaza do servidor.", 2, "pronto", "não");
      },
    },
  });
})();

// O tempo do disco, perguntar ou ser avisado, quanto passa no barramento e o disco recuperado. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
  return motor({
    disco: {
      titulo: "Chegar e carregar",
      codigo: ["mover o braço", "esperar meia volta", "transferir 4 KB", "repetir 1.000 vezes"],
      rodar(foto) {
        const partes = [8, 60000 / 7200 / 2, 4096 / 150000];
        const um = partes.reduce((a, b) => a + b, 0);
        const ver = (linha, texto, quantas, total = "…") => foto(linha, texto, [{ nome: "Uma leitura", itens: ["braço", "meia volta", "transferir"].map((n, i) => item(i < quantas ? `${br(partes[i])} ms` : "…", n, i === quantas - 1 && total === "…" ? "atual" : "")) }], [conta("Uma leitura", quantas === 3 ? `${br(um, 1)} ms` : "…"), conta("1.000 leituras", total)]);
        ver(0, "Ler 4 KB de um disco que gira. Qual das três partes demora menos?", 0);
        ver(0, "O braço leva 8 ms até a trilha certa.", 1);
        ver(1, "O disco dá 7.200 voltas por minuto. Meia volta, em média, são 4,17 ms.", 2);
        ver(2, "Carregar o dado, só 0,03 ms. Quase tudo foi o caminho.", 3);
        ver(3, "Mil pedaços espalhados pagam o caminho mil vezes: 12,2 segundos.", 3, `${br((1000 * um) / 1000, 1)} s`);
        ver(3, "Mil pedaços seguidos pagam uma vez só: 39,5 ms. Trezentas vezes menos.", 3, `${br(partes[0] + partes[1] + 1000 * partes[2], 1)} ms`);
      },
    },
    avisar: {
      titulo: "Perguntar ou ser avisado",
      codigo: ["perguntar custa 800 ciclos", "o processador tem 2 bilhões por segundo", "avisar: 800 ciclos por aviso"],
      rodar(foto) {
        const VEZES = [["sensor", 5], ["rede", 200000]];
        const parte = (n) => `${br((n * 800) / 2e7, 4)}%`;
        const ver = (linha, texto, quantos, copia = "…") => foto(linha, texto, [{ nome: "Perguntas por segundo", itens: VEZES.map(([n, v], i) => item(v.toLocaleString("pt-BR"), i < quantos ? `${n}: ${parte(v)}` : `${n}: …`, i === quantos - 1 && copia === "…" ? "atual" : "")) }], [conta("Ciclos por segundo", quantos ? (VEZES[quantos - 1][1] * 800).toLocaleString("pt-BR") : "…"), conta("Ciclos em avisos, por 4 KB", copia)]);
        ver(0, "\"Tem algo novo?\" custa 800 ciclos. Para qual aparelho isso pesa?", 0);
        ver(1, "O sensor da porta, 5 vezes por segundo: 4.000 ciclos em 2 bilhões. Ninguém sente.", 1);
        ver(1, "A rede, 200 mil vezes: 160 milhões de ciclos, 8% do processador só perguntando.", 2);
        ver(2, "E avisar a cada 4 bytes? Para trazer 4 KB são 1.024 avisos: 819.200 ciclos.", 2, ((4096 / 4) * 800).toLocaleString("pt-BR"));
        ver(2, "Com acesso direto, o aparelho copia sozinho e avisa uma vez: 800 ciclos.", 2, "800");
      },
    },
    barramento: {
      titulo: "Quanto passa no caminho",
      codigo: ["1 batida para o endereço, 5 de espera", "1 batida para cada 8 bytes", "bytes ÷ batidas × 100 milhões"],
      rodar(foto) {
        const batidas = (bytes) => 6 + bytes / 8;
        const passa = (bytes) => Math.round((bytes / batidas(bytes)) * 100);
        const ver = (linha, texto, bytes, sabe) => foto(linha, texto, [{ nome: "Batidas do pedido", itens: [item(1, "endereço", sabe ? "" : "atual"), item(5, "espera", sabe ? "marcado" : ""), item(bytes / 8, "dados", sabe ? "pronto" : "")] }], [conta("Bytes", bytes), conta("Batidas", sabe ? batidas(bytes) : "…"), conta("Milhões de bytes por segundo", sabe ? passa(bytes) : "…")]);
        ver(0, "Um pedido de 8 bytes. De 7 batidas, quantas levam dado?", 8, false);
        ver(1, "Uma só. As outras seis são caminho: passam 114 milhões de bytes por segundo.", 8, true);
        ver(1, "Agora um bloco de 64 bytes. O endereço e a espera são os mesmos.", 64, false);
        ver(2, "Oito vezes mais dados, no dobro das batidas: 457 milhões.", 64, true);
        ver(2, "E pedindo 512 de uma vez? 731. O teto é 800, e a cada passo se ganha menos.", 512, true);
      },
    },
    raid: {
      titulo: "O disco que voltou",
      codigo: ["reserva = ou exclusivo dos três dados", "perdeu um: junte os outros com a reserva", "perdeu dois: não há como"],
      rodar(foto) {
        const dados = [0b1010, 0b0110, 0b1100];
        const reserva = dados.reduce((a, b) => a ^ b);
        const tudo = [...dados, reserva];
        const b = (n) => n.toString(2).padStart(4, "0");
        const junta = (fora) => tudo.filter((_, i) => i !== fora).reduce((x, y) => x ^ y);
        const ver = (linha, texto, { perdidos = [], volta = -1, sabe = true } = {}) => foto(linha, texto, [{ nome: "Os quatro discos", itens: tudo.map((v, i) => item(perdidos.includes(i) ? "perdido" : i === 3 && !sabe ? "…" : i === volta ? b(junta(i)) : b(v), i === 3 ? "reserva" : `dado ${i + 1}`, perdidos.includes(i) ? "nada" : i === volta ? "atual" : "")) }], [conta("Discos perdidos", perdidos.length), conta("Dá para recuperar", perdidos.length > 1 ? "não" : "sim")]);
        ver(0, "Em cada coluna de bits: se o número de uns é par, a reserva é 0. Qual é a reserva?", { sabe: false });
        ver(0, "Cada coluna tem dois uns, ou nenhum: 0000.");
        ver(1, "O segundo disco quebrou. O que se faz com os três que sobraram?", { perdidos: [1] });
        ver(1, "O mesmo ou exclusivo: 1010, 1100 e 0000 dão 0110. O dado voltou.", { volta: 1 });
        ver(2, "Se quebrarem dois antes da troca, a conta tem duas incógnitas. Perdeu.", { perdidos: [1, 2] });
      },
    },
  });
})();

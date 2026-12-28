// As cenas desta demonstração: o ponto dobrado, as duas ligações do FTP, um número em bytes e o contador.
globalThis.Oficina = Memoria(
  (() => {
    const cru = (texto) => ({ toString: () => texto });
    const hexa = (v) => cru(v.map((b) => b.toString(16).padStart(2, "0")).join(" "));
    const mil = (n) => cru(String(n).replace(/\B(?=(\d{3})+$)/g, "."));

    return {
      ponto: {
        titulo: "Erro: a carta com um ponto sozinho",
        codigo: ["C: DATA", "C: Segue a lista.", "C: .", "C: Não esqueça o bolo.", "# o certo", "C: .."],
        rodar(m, foto) {
          const v = m.variaveis;
          v.guardou = "";
          foto(0, "Depois de DATA, tudo é carta, até uma linha com um ponto sozinho.", { olha: ["guardou"] });
          v.guardou = "Segue a lista.";
          foto(1, "A primeira linha entra.", { muda: ["guardou"] });
          foto(2, "Quem escreveu queria só um ponto. O servidor entendeu fim.", { errado: ["guardou"], falha: "a carta acabou no meio" });
          foto(3, "O resto chega como se fosse um comando. O servidor não entende.", { olha: ["guardou"] });
          v.guardou = cru('"Segue a lista." e "."');
          foto(5, "Quem envia dobra o ponto, e quem recebe tira um. A carta continua.", { muda: ["guardou"] });
        },
      },
      ftp: {
        titulo: "Duas ligações para um arquivo",
        codigo: ["C: PASV", "S: 227 (192,0,2,10,195,80)", "C: RETR cardapio.pdf", "S: 150 abrindo", "S: 226 arquivo entregue"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.conversa = cru("aberta, porta 21");
          foto(0, "A primeira ligação só leva comandos. O cliente pede uma segunda.", { muda: ["conversa"] });
          v.porta = mil(195 * 256 + 80);
          foto(1, "Os dois últimos números são a porta: 195 × 256 + 80.", { muda: ["porta"], olha: ["conversa"] });
          foto(2, "Pede o arquivo pela conversa.", { olha: ["conversa", "porta"] });
          v.carga = cru("aberta");
          foto(3, "O cliente chama a porta 50.000. O roteador da casa deixa: foi alguém de dentro.", { muda: ["carga"], olha: ["porta"] });
          v.carga = cru("fechada");
          foto(4, "Fechar a segunda é o sinal de fim. A conversa continua.", { muda: ["carga"], olha: ["conversa"] });
        },
      },
      bytes: {
        titulo: "O 300 vira bytes",
        codigo: ["tipo: inteiro é 02", "conteúdo em bytes", "tamanho do conteúdo", "tipo, tamanho, conteúdo"],
        rodar(m, foto) {
          const v = m.variaveis;
          v.tipo = hexa([2]);
          foto(0, "O primeiro byte diz o que vem.", { muda: ["tipo"] });
          const conteudo = [Math.floor(300 / 256), 300 % 256];
          v.conteúdo = hexa(conteudo);
          foto(1, "300 = 1 × 256 + 44. O 44 é 2c.", { muda: ["conteúdo"] });
          v.tamanho = hexa([conteudo.length]);
          foto(2, "São dois bytes.", { muda: ["tamanho"], olha: ["conteúdo"] });
          v.envia = hexa([2, conteudo.length, ...conteudo]);
          foto(3, "Quatro bytes que toda fábrica lê igual.", { muda: ["envia"], olha: ["tipo", "tamanho", "conteúdo"] });
        },
      },
      contador: {
        titulo: "O contador que volta ao zero",
        codigo: ["antes = leitura", "espere um pouco", "agora = leitura", "agora < antes? deu a volta", "passou = até o fim + agora"],
        rodar(m, foto) {
          const v = m.variaveis;
          const [antes, agora] = [4294967000, 500];
          v.antes = mil(antes);
          foto(0, "O contador de 32 bits está quase no fim.", { muda: ["antes"] });
          v.agora = mil(agora);
          foto(3, "Diminuiu? Contador de bytes não volta. Ele chegou ao fim e recomeçou.", { muda: ["agora"], olha: ["antes"] });
          v.passou = mil(2 ** 32 - antes + agora);
          foto(4, "Faltavam 296 para o fim, e depois vieram 500.", { muda: ["passou"], olha: ["antes", "agora"] });
        },
      },
    };
  })(),
);

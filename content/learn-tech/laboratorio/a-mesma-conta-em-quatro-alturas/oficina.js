// As cenas desta demonstração: uma máquina de pilha que roda um passo por vez.
globalThis.Oficina = Memoria(
  (() => {
    // Roda os passos e fotografa a pilha depois de cada um. Os textos vêm na mesma ordem.
    function pilha(m, foto, memoria, linhas, textos) {
      const pratos = m.criar("pilha", {});
      Object.assign(m.variaveis, memoria);
      const valores = [];
      linhas.forEach(([linha, passo], i) => {
        const [ordem, x] = passo.split(" ");
        const marcas = { muda: [], olha: [] };
        if (ordem === "PÕE") valores.push(Number(x));
        else if (ordem === "LÊ") {
          valores.push(m.variaveis[x]);
          marcas.olha.push(x);
        } else if (ordem === "GUARDA") {
          m.variaveis[x] = valores.pop();
          marcas.muda.push(x);
        } else {
          const [b, a] = [valores.pop(), valores.pop()];
          valores.push(ordem === "SOMA" ? a + b : a * b);
        }
        pratos.campos = Object.fromEntries(
          valores.map((v, k) => [`prato ${k + 1}`, v]),
        );
        if (ordem !== "GUARDA") marcas.muda.push(`1.prato ${valores.length}`);
        const { texto, errado, falha } =
          typeof textos[i] === "string" ? { texto: textos[i] } : textos[i];
        if (errado) foto(linha, texto, { errado: [errado], falha });
        else foto(linha, texto, marcas);
      });
    }
    const cena = (titulo, memoria, passos, textos) => ({
      titulo,
      codigo: passos,
      rodar: (m, foto) =>
        pilha(
          m,
          foto,
          memoria,
          passos.map((p, i) => [i, p]),
          textos,
        ),
    });

    return {
      conta: cena(
        "x = 2 + 3 * y, com y = 4",
        { y: 4 },
        ["PÕE 2", "PÕE 3", "LÊ y", "MULTIPLICA", "SOMA", "GUARDA x"],
        [
          "O 2 vai para a pilha e fica esperando a soma.",
          "O 3 fica em cima do 2.",
          "O valor de y vai para cima. É a pilha mais alta desta conta.",
          "Tira os dois de cima, 4 e 3, e devolve 12. O 2 não foi tocado.",
          "Tira 12 e 2, e devolve 14.",
          "O resultado sai da pilha e vai para x.",
        ],
      ),
      parenteses: cena(
        "s = (a + b) * 2",
        { a: 1, b: 5 },
        ["LÊ a", "LÊ b", "SOMA", "PÕE 2", "MULTIPLICA", "GUARDA s"],
        [
          "Os parênteses mandam somar primeiro. Então o a entra logo.",
          "O b entra em cima.",
          "A soma saiu antes do 2 entrar. Não foi preciso guardar parêntese nenhum.",
          "Agora entra o 2.",
          "6 vezes 2 dá 12.",
          "O resultado vai para s.",
        ],
      ),
      enxuta: {
        titulo: "O tradutor faz a conta antes",
        codigo: [
          "PÕE 2",
          "PÕE 3",
          "PÕE 4",
          "MULTIPLICA",
          "SOMA",
          "GUARDA x",
          "# enxuto",
          "PÕE 14",
          "GUARDA x",
        ],
        rodar(m, foto) {
          pilha(
            m,
            foto,
            {},
            [
              [0, "PÕE 2"],
              [1, "PÕE 3"],
              [2, "PÕE 4"],
              [3, "MULTIPLICA"],
              [4, "SOMA"],
              [5, "GUARDA x"],
              [7, "PÕE 14"],
              [8, "GUARDA x"],
            ],
            [
              "A conta é x = 2 + 3 * 4. Todos os números já são conhecidos.",
              "Mais um prato.",
              "E mais um.",
              "3 vezes 4 dá 12, hoje e sempre.",
              "2 mais 12 dá 14.",
              "Foram seis passos para um resultado que nunca muda.",
              "O tradutor fez a conta uma vez e escreveu só o resultado.",
              "Dois passos, e o mesmo x.",
            ],
          );
        },
      },
      antes: cena(
        "Erro: somar antes da hora",
        { y: 4 },
        ["PÕE 2", "PÕE 3", "SOMA", "LÊ y", "MULTIPLICA", "GUARDA x"],
        [
          "A conta é a mesma: x = 2 + 3 * y.",
          "Até aqui, igual.",
          "O tradutor leu da esquerda para a direita e já somou.",
          "O y chega tarde.",
          "5 vezes 4 dá 20. A conta virou (2 + 3) * y.",
          {
            texto: "O programa rodou sem reclamar. O resultado certo é 14.",
            errado: "x",
            falha: "a multiplicação tinha de vir antes",
          },
        ],
      ),
      semValor: {
        titulo: "Erro: ler o que não tem valor",
        codigo: [
          "PÕE 3",
          "LÊ y",
          "# o certo",
          "y = 4",
          "PÕE 3",
          "LÊ y",
          "MULTIPLICA",
        ],
        rodar(m, foto) {
          const pratos = m.criar("pilha", { "prato 1": 3 });
          foto(0, "O 3 vai para a pilha.", { muda: ["1.prato 1"] });
          m.variaveis.y = undefined;
          foto(
            1,
            "A tradução passou: a escrita está certa. Só ao rodar se vê que falta o y.",
            { errado: ["y"], olha: ["1.prato 1"], falha: "y não tem valor" },
          );
          m.variaveis.y = 4;
          pratos.campos = {};
          foto(3, "Dê um valor a y antes de usar.", { muda: ["y"] });
          pratos.campos = { "prato 1": 3 };
          foto(4, "Começa de novo.", { muda: ["1.prato 1"] });
          pratos.campos = { "prato 1": 3, "prato 2": 4 };
          foto(5, "Agora há o que ler.", { muda: ["1.prato 2"], olha: ["y"] });
          pratos.campos = { "prato 1": 12 };
          foto(6, "3 vezes 4 dá 12.", { muda: ["1.prato 1"] });
        },
      },
    };
  })(),
);

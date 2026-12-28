// A fileira repetida, a cópia rasa, trocar o caminho e a parede numa lista só. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const nova = () => ["livre", "livre", "livre"];
  const desenhar = (parede, mudou) => parede.map((f, i) => ({ nome: `Fileira ${i}`, itens: f.map((e, c) => item(e, "", e !== "mala" ? "" : mudou === `${i},${c}` ? "atual" : "marcado")) }));
  const deVerdade = (parede) => conta("Fileiras de verdade", new Set(parede).size);
  return motor({
    errada: {
      titulo: "Uma mala, três armários",
      codigo: ["fileira = ['livre'] * 3", "parede = [fileira] * 3", "parede[0][0] = 'mala'", "for _ in range(3): cria outra"],
      rodar(foto) {
        const f = nova();
        foto(0, "Primeiro, uma fileira de três armários.", desenhar([f]), [deVerdade([f])]);
        const errada = [f, f, f];
        foto(1, "Vezes 3: a tela mostra três fileiras. São três caminhos para a mesma.", desenhar(errada), [deVerdade(errada)]);
        errada[0][0] = "mala";
        foto(2, "Uma mala no primeiro armário, e ela aparece nas três fileiras.", desenhar(errada, "0,0"), [deVerdade(errada)]);
        const certa = [nova(), nova(), nova()];
        foto(3, "Com o for, cada volta cria uma fileira nova. Agora são três.", desenhar(certa), [deVerdade(certa)]);
        certa[0][0] = "mala";
        foto(2, "A mesma ordem, e só um armário muda.", desenhar(certa, "0,0"), [deVerdade(certa)]);
      },
    },
    copia: {
      titulo: "A foto de antes",
      codigo: ["rasa = parede[:]", "funda = copy.deepcopy(parede)", "parede[1][0] = 'mala'", "compare as três"],
      rodar(foto) {
        const parede = [["livre", "livre"], ["livre", "livre"]];
        const rasa = [...parede];
        const funda = parede.map((f) => [...f]);
        const ver = (linha, texto, quais) => foto(linha, texto, quais.map(([nome, p]) => ({ nome, itens: p.map((f, i) => item(f.join(" "), `fileira ${i}`, !f.includes("mala") ? "" : nome === "Parede" ? "atual" : "marcado")) })), [["Rasa", rasa], ["Funda", funda]].map(([nome, p]) => conta(`${nome}: fileiras em comum`, quais.some(([q]) => q === nome) ? p.filter((f) => parede.includes(f)).length : "ainda não existe")));
        ver(0, "A cópia rasa é outra lista, com os caminhos para as mesmas duas fileiras.", [["Parede", parede], ["Rasa", rasa]]);
        ver(1, "A funda copiou também as fileiras. Não divide nada com a parede.", [["Parede", parede], ["Rasa", rasa], ["Funda", funda]]);
        parede[1][0] = "mala";
        ver(2, "Entrou uma mala na parede. A foto rasa mudou junto.", [["Parede", parede], ["Rasa", rasa], ["Funda", funda]]);
        ver(3, "Só a funda ainda conta como era antes.", [["Parede", parede], ["Rasa", rasa], ["Funda", funda]]);
      },
    },
    trocar: {
      titulo: "Mexer ou trocar?",
      codigo: ["a = [[]] * 3", "a[0].append(1)", "a = [[]] * 3, de novo", "a[0] = [1]"],
      rodar(foto) {
        const ver = (linha, texto, a, cheio) => foto(linha, texto, [{ nome: "A lista a", itens: a.map((l, i) => item(l.length ? `[${l}]` : "[ ]", `lugar ${i}`, l.length ? cheio(i) : "")) }], [conta("Listas de verdade", new Set(a).size)]);
        const l = [];
        const a = [l, l, l];
        ver(0, "Três lugares, e uma lista vazia só. Os três levam a ela.", a, () => "");
        a[0].push(1);
        ver(1, "O append mexe na lista que os três dividem. O 1 aparece nos três.", a, (i) => (i ? "marcado" : "atual"));
        const m = [];
        const b = [m, m, m];
        ver(2, "Começando de novo, com a mesma armadilha.", b, () => "");
        b[0] = [1];
        ver(3, "Aqui o primeiro lugar passou a apontar para outra lista. Os dois lugares de trás não mudaram.", b, () => "atual");
      },
    },
    reta: {
      titulo: "A parede numa fila só",
      codigo: ["4 fileiras de 6 armários", "lugar = fileira × 6 + coluna", "divmod(lugar, 6) desfaz a conta"],
      rodar(foto) {
        const ver = (linha, texto, f, c, volta) => {
          const lugar = f * 6 + c;
          foto(linha, texto, [{ nome: `Fileira ${f}`, itens: Array.from({ length: 6 }, (_, k) => item(String(f * 6 + k), `coluna ${k}`, k === c ? "atual" : "")) }], [conta(volta ? "Fileira e coluna" : "Lugar na lista", volta ? `${Math.floor(lugar / 6)} e ${lugar % 6}` : `${f} × 6 + ${c} = ${lugar}`)]);
        };
        ver(0, "O primeiro armário da parede é o lugar 0 da lista.", 0, 0);
        ver(1, "Cada fileira completa vale 6 lugares. Fileira 2, coluna 3: o 15.", 2, 3);
        ver(1, "O último armário: fileira 3, coluna 5. São 24 lugares, e ele é o 23.", 3, 5);
        ver(2, "Na volta, dividir 15 por 6 dá 2, e sobram 3: a fileira e a coluna.", 2, 3, true);
      },
    },
  });
})();

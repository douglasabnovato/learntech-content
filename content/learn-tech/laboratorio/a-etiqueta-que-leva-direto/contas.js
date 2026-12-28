// O gancho que sai da etiqueta, a colisão, a chave que mudou e a chave criada só de ler. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ETIQUETAS = [12, 7, 30, 21, 9];
  // Pendura cada etiqueta no gancho que a regra diz; a procura olha só aquele gancho.
  const pendurar = (regra) => Array.from({ length: 8 }, (_, g) => ETIQUETAS.filter((e) => regra(e) === g));
  const quadro = (ganchos, olhado, estado = "atual") => ({ nome: "Ganchos", itens: ganchos.map((g, i) => item(g.length ? g.join(" ") : "–", `gancho ${i}`, i === olhado ? estado : "")) });
  return motor({
    direto: {
      titulo: "Procurar ou ler onde está",
      codigo: ["9 in lista: olha uma por uma", "gancho = 9 % 8", "9 in conjunto: vai ao gancho"],
      rodar(foto) {
        const lista = (n) => ({ nome: "Lista", itens: ETIQUETAS.map((e, i) => item(String(e), "", i === n ? (e === 9 ? "pronto" : "atual") : i < n ? "marcado" : "")) });
        foto(0, "Procure a etiqueta 9 na lista. A primeira é a 12.", [lista(0)], [conta("Olhadas", 1)]);
        foto(0, "A 9 era a última: cinco olhadas. Com mil etiquetas, poderiam ser mil.", [lista(4)], [conta("Olhadas", 5)]);
        const g = pendurar((e) => e % 8);
        foto(1, "No quadro, a própria etiqueta diz o gancho: o resto de 9 dividido por 8 é 1.", [quadro(g, -1)], [conta("Olhadas", 0)]);
        foto(2, "Vai ao gancho 1, e lá está ela. Se vierem muitas outras, o quadro ganha ganchos.", [quadro(g, 1, "pronto")], [conta("Olhadas", g[1].length)]);
      },
    },
    gancho: {
      titulo: "Todas no mesmo gancho",
      codigo: ["regra boa: número % 8", "regra média: número % 3", "regra ruim: sempre 1"],
      rodar(foto) {
        const ver = (linha, texto, regra) => {
          const g = pendurar(regra);
          foto(linha, texto, [quadro(g, regra(9))], [conta("Olhadas para achar a 9, no máximo", g[regra(9)].length)]);
        };
        ver(0, "A regra boa espalha: cada etiqueta ficou num gancho só dela.", (e) => e % 8);
        ver(1, "Com o resto por 3, quatro delas dividem o gancho 0. É a colisão.", (e) => e % 3);
        ver(2, "A regra que sempre diz 1 junta todas. O quadro virou uma lista.", () => 1);
      },
    },
    mudou: {
      titulo: "A chave que mudou",
      codigo: ["pendura pela soma % 8", "alguém muda a chave guardada", "procura a chave nova", "o Python recusa: TypeError"],
      rodar(foto) {
        const soma = (c) => c.reduce((a, b) => a + b) % 8;
        const chave = [8, 4];
        const onde = soma(chave);
        const ver = (linha, texto, olhado, estado, achou) => foto(linha, texto, [{ nome: "Ganchos", itens: Array.from({ length: 8 }, (_, i) => item(i === onde && estado ? `[${chave}]` : "–", `gancho ${i}`, i === olhado ? "atual" : i === onde ? estado : "")) }], [conta("Achou a mala?", achou)]);
        ver(0, "Imagine uma lista como chave: 8 e 4 somam 12. O resto por 8 é 4: gancho 4.", onde, "marcado", "sim");
        chave[1] = 5;
        ver(1, "Alguém troca o 4 por 5. A etiqueta mudou, e continua no gancho velho.", -1, "marcado", "ainda não procurou");
        ver(2, "A soma agora dá 13, e o resto é 5. O gancho 5 está vazio. A mala existe, e ninguém acha.", soma(chave), "marcado", "não");
        ver(3, "Por isso o Python não aceita lista como chave. A tupla não muda, e serve.", -1, "", "nem guardou");
      },
    },
    ler: {
      titulo: "Só de olhar, criou",
      codigo: ["por_dono = defaultdict(list)", "por_dono['Ana'].append(12)", "if por_dono['Zé']: …", "if 'Zé' in por_dono: …"],
      rodar(foto) {
        const d = new Map();
        const ver = (linha, texto, novo, estado) => foto(linha, texto, [{ nome: "Donos", itens: [...d].map(([n, a]) => item(n, a.length ? a.join(", ") : "lista vazia", n === novo ? estado : "")) }], [conta("Chaves guardadas", d.size)]);
        ver(0, "O dicionário começa vazio, e cria uma lista para cada chave nova.", "", "");
        d.set("Ana", [12]);
        ver(1, "A Ana guardou no 12. A lista dela nasceu sozinha: é a vantagem.", "Ana", "atual");
        d.set("Zé", []);
        ver(2, "Aqui era só uma pergunta: o Zé tem mala? E o Zé virou chave, sem mala nenhuma.", "Zé", "marcado");
        d.delete("Zé");
        ver(3, "Voltando ao começo, só com a Ana: com o in, a pergunta não guarda nada. O get também não.", "", "");
      },
    },
  });
})();

// Quem recebe, o que fica retido, a repetida e o testamento. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ASSINANTES = [["Celeste", "queijaria/+/alerta"], ["contadora", "queijaria/#"], ["Ravi", "queijaria/camara1/temperatura"]];
  const MENSAGENS = ["queijaria/camara1/temperatura", "queijaria/camara1/alerta", "queijaria/camara1/sala2/temperatura"];
  // Devolve se combina, o motivo e até que nível a comparação foi.
  const comparar = (filtro, assunto) => {
    const [f, a] = [filtro.split("/"), assunto.split("/")];
    for (let i = 0; i < f.length; i++) {
      if (f[i] === "#") return [true, "o # vale por tudo o que vem depois", i, 2];
      if (a[i] === undefined) return [false, "o filtro pede mais níveis do que o assunto tem", i, 0];
      if (f[i] !== "+" && f[i] !== a[i]) return [false, `“${f[i]}” não é “${a[i]}”`, i, 0];
    }
    if (f.length < a.length) return [false, "sobrou nível no assunto", f.length, 0];
    return [true, f.includes("+") ? "o + vale por um nível, e o resto é igual" : "todos os níveis são iguais", f.length - 1, f.includes("+") ? 1 : 0];
  };
  const PESSOA = { Celeste: "A Celeste", contadora: "A contadora", Ravi: "O Ravi" };
  const caixas = (n) => `${n} ${n === 1 ? "caixa" : "caixas"}`;
  return motor({
    quem: {
      titulo: "Quem recebe?",
      codigo: ["compara nível por nível", "+ vale por um nível", "# vale por todo o resto", "entrega a quem combina"],
      rodar(foto) {
        let entregues = 0;
        const ver = (linha, texto, assunto, ate, marcas, dequem) => foto(linha, texto, [
          { nome: "Níveis do assunto", itens: assunto ? assunto.split("/").map((n, i) => item(n, `nível ${i + 1}`, i === ate ? "atual" : "")) : [] },
          { nome: "Quem assina", itens: ASSINANTES.map(([q, f], i) => item(q, f, i === dequem ? (marcas[i] ? "atual" : "marcado") : marcas[i] ? "pronto" : "")) },
        ], [conta("Mensagens publicadas", assunto ? MENSAGENS.indexOf(assunto) + 1 : entregues ? MENSAGENS.length : 0), conta("Entregas feitas", entregues)]);
        ver(0, "Três pessoas assinaram, cada uma com um filtro. A placa não sabe quem são.", null, -1, []);
        for (const assunto of MENSAGENS) {
          const marcas = [];
          ver(0, `A placa publica em ${assunto}. Quem recebe?`, assunto, -1, marcas, -1);
          ASSINANTES.forEach(([quem, filtro], i) => {
            const [sim, motivo, ate, linha] = comparar(filtro, assunto);
            marcas[i] = sim;
            if (sim) entregues++;
            ver(sim ? linha || 3 : linha, `${PESSOA[quem]} ${sim ? "recebe" : "não recebe"}: ${motivo}.`, assunto, ate, marcas, i);
          });
        }
        ver(3, "Três mensagens, cinco entregas. Para entrar mais um interessado, ninguém mexe na placa.", null, -1, []);
      },
    },
    retida: {
      titulo: "A última fica guardada",
      codigo: ["publica a medida", "pede para reter", "entrega a quem chegou agora", "nunca retenha ordem"],
      rodar(foto) {
        const [retidas, telas] = [[], []];
        let motores = 0;
        const ver = (linha, texto) => foto(linha, texto, [
          { nome: "Retidas no intermediário", itens: retidas.map(([n, d, e]) => item(n, d, e ?? "")) },
          { nome: "O que cada um mostra", itens: telas.map(([n, d, e]) => item(n, d, e ?? "")) },
        ], [conta("O motor foi ligado", `${motores} ${motores === 1 ? "vez" : "vezes"}`)]);
        const calar = () => { for (const l of [...retidas, ...telas]) l[2] = ""; };
        ver(0, "A placa publica 11,2 graus sem pedir para reter. Ninguém estava assinando.");
        telas.push(["Ravi", "vazia", "marcado"]); ver(0, "O Ravi abre a tela depois da medida. Ela fica vazia até a próxima leitura.");
        calar(); retidas.push(["temperatura", "11,3 graus", "atual"]); telas[0] = ["Ravi", "11,3 graus", "atual"]; ver(1, "A placa publica 11,3 e pede para reter. O Ravi recebe, e o intermediário guarda.");
        calar(); telas.push(["contadora", "11,3 graus", "atual"]); ver(2, "A contadora chega agora e recebe na hora a última medida. Isso é bom: é estado.");
        calar(); retidas.push(["ordem", "ligar motor", "marcado"]); motores++; telas.push(["motor", "ligou", "atual"]); ver(3, "Alguém reteve uma ordem: ligar motor. Hoje funcionou, e o motor ligou.");
        calar(); telas[2] = ["motor", "desligado", "atual"]; ver(3, "À noite, alguém desliga o motor pelo botão do painel. A ordem continua guardada.");
        calar(); motores++; retidas[1][2] = "marcado"; telas[2] = ["motor", "ligou sozinho", "atual"]; ver(3, "A rede cai e volta. O motor recebe a ordem antiga e liga de novo. Para limpar, corte a energia, e não só o comando.");
        calar(); ver(1, "Retenha estado, como “a porta está aberta”. Ordem, como “abra a porta”, nunca.");
      },
    },
    repetida: {
      titulo: "Uma caixa, três vezes",
      codigo: ["manda e espera a confirmação", "não veio: manda de novo", "já vi este número?", "ou mande o total"],
      rodar(foto) {
        const chegaram = [];
        let total = "ainda não veio";
        const ver = (linha, texto, novo = false) => foto(linha, texto, [
          { nome: "Mensagens que chegaram", itens: chegaram.map((m, k) => item(m[0], m[1], novo && k === chegaram.length - 1 ? "atual" : "")) },
        ], [conta("Somando cada uma", caixas(chegaram.filter((m) => m[0] === "nº 7").length)), conta("Olhando o número", caixas(chegaram.some((m) => m[0] === "nº 7") ? 1 : 0)), conta("Pelo total", total)]);
        const mais = (linha, texto) => { chegaram.push(["nº 7", "mais uma"]); ver(linha, texto, true); };
        ver(0, "Entrou uma caixa no estoque de queijos. O nível 1 promete: pelo menos uma vez.");
        mais(0, "A mensagem chegou. A conexão caiu antes da confirmação.");
        mais(1, "A conexão voltou. Como a sessão ficou guardada, a placa manda de novo o que não teve confirmação. É a mesma caixa.");
        mais(1, "Caiu outra vez antes da confirmação, e lá vai a terceira. Uma caixa já virou três.");
        ver(2, "Quem olha o número que nós escrevemos na mensagem vê que é sempre a caixa 7.");
        chegaram.push(["total", "41 caixas"]); total = "41 caixas"; ver(3, "Outra saída: mandar o total. “Há 41 caixas” não soma nada.", true);
        chegaram.push(["total", "41 caixas"]); ver(3, "Repetiu? Continuam 41. Quando der, mande o total, e não o acréscimo.", true);
      },
    },
    testamento: {
      titulo: "O testamento da placa",
      codigo: ["deixa o testamento", "publica: ligada", "sinal de vida a cada 60 s", "silêncio de 90 s: publica"],
      rodar(foto) {
        let [estado, tela, depois] = ["nada", "vazia", null];
        const ver = (linha, texto, t, vivo, marca = "") => foto(linha, texto, [
          { nome: "A placa", itens: [item(vivo, `segundo ${t}`, vivo === "sem energia" ? "marcado" : "")] },
          { nome: "Com o intermediário", itens: [item("testamento", "sumiu", marca === "will" ? "atual" : ""), item("estado retido", estado, marca === "estado" ? "atual" : "")] },
          { nome: "As telas", itens: [item("Celeste", tela, marca === "estado" ? "atual" : ""), ...(depois ? [item("Ravi", depois, "atual")] : [])] },
        ], [conta("A tela diz", tela)]);
        ver(0, "Ao se conectar, a placa deixa uma mensagem para o caso de cair sem se despedir.", 0, "ligada", "will");
        estado = tela = "ligada"; ver(1, "Depois, publica o próprio estado, retido: ligada.", 1, "ligada", "estado");
        ver(2, "De tempos em tempos, ela dá sinal de vida. Aqui, combinamos 60 segundos.", 60, "ligada");
        ver(2, "Faltou energia na placa. Ninguém foi avisado, e a tela ainda diz: ligada.", 61, "sem energia");
        ver(2, "Passaram 60 segundos do último sinal. O intermediário ainda espera: a regra é uma vez e meia.", 120, "sem energia");
        estado = tela = "sumiu"; ver(3, "Noventa segundos de silêncio. O intermediário publica o testamento: sumiu.", 150, "sem energia", "estado");
        depois = "sumiu"; ver(3, "O Ravi abre a tela mais tarde e vê: sumiu. É por isso que o testamento também é retido.", 600, "sem energia");
      },
    },
  });
})();

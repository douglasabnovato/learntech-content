// A caderneta da cantina em três estilos. Sem tela. Valores em centavos.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const MOV = [["Ana", 1200], ["Beto", 800], ["Ana", 900], ["Beto", -800], ["Caio", 2500]], LIMITE = 2000;
  const br = (n) => n.toLocaleString("pt-BR").replace("-", "−");
  const fala = ([n, v]) => (v > 0 ? `${n} compra ${br(v)}` : `${n} paga ${br(-v)}`);
  const acima = (s) => Object.keys(s).filter((n) => s[n] > LIMITE).sort().join(" e ") || "ninguém";
  const fila = (k) => ({ nome: "Os movimentos", itens: MOV.map(([n, v], i) => item(`${i + 1}º: ${n}`, br(v), i < k ? "pronto" : i === k ? "atual" : "")) });
  const saldos = (s, quem) => ({ nome: "Os saldos", itens: Object.keys(s).map((n) => item(n, br(s[n]), n === quem ? "atual" : "")) });
  return motor({
    passo: {
      titulo: "Passo a passo",
      codigo: ["comece com saldos vazios", "some cada movimento", "separe quem passou do limite"],
      rodar(foto) {
        const s = {};
        foto(0, "O limite é 2.000. Um dicionário só vai mudar a cada movimento.", [fila(-1), saldos(s)], [conta("Acima do limite", acima(s))]);
        MOV.forEach((m, k) => { s[m[0]] = (s[m[0]] || 0) + m[1]; foto(1, `${fala(m)}. O saldo fica em ${br(s[m[0]])}.`, [fila(k), saldos(s, m[0])], [conta("Acima do limite", acima(s))]); });
        foto(2, "Acabou a lista. Ana e Caio devem mais de 2.000.", [fila(MOV.length), saldos(s)], [conta("Acima do limite", acima(s))]);
      },
    },
    porta: {
      titulo: "A regra na porta",
      codigo: ["a compra é maior que zero?", "o pagamento cabe na dívida?", "a regra passou: mude o saldo", "não passou: recuse"],
      rodar(foto) {
        const PEDIDOS = [["compra", 1200], ["compra", -500], ["paga", 3000], ["paga", 200]], feito = [];
        let saldo = 0;
        const ver = (l, t, k) => foto(l, t, [{ nome: "Pedidos de Ana", itens: PEDIDOS.map(([a, v], i) => item(`${a} ${br(v)}`, feito[i] || "", feito[i] === "recusado" ? "marcado" : i === k ? "atual" : feito[i] ? "pronto" : "")) }], [conta("Saldo de Ana", br(saldo))]);
        ver(0, "Agora só se mexe no saldo por dois pedidos: comprar e pagar.", -1);
        PEDIDOS.forEach(([a, v], k) => {
          const passa = a === "compra" ? v > 0 : v > 0 && v <= saldo;
          ver(a === "compra" ? 0 : 1, a === "compra" ? `Ana pede uma compra de ${br(v)}. O valor é maior que zero?` : `Ana quer pagar ${br(v)}. Ela deve ${br(saldo)}. Cabe?`, k);
          if (passa) saldo += a === "compra" ? v : -v;
          feito[k] = passa ? "aceito" : "recusado";
          ver(passa ? 2 : 3, passa ? `Sim. O saldo passa a ${br(saldo)}.` : `Não. O pedido é recusado, e o saldo continua em ${br(saldo)}.`, k);
        });
      },
    },
    nova: {
      titulo: "Uma caderneta nova",
      codigo: ["comece da caderneta vazia", "copie a anterior com o saldo novo", "leia a última"],
      rodar(foto) {
        const versoes = [{}];
        let copiadas = 0;
        const ver = (l, t, k) => foto(l, t, [fila(k), { nome: "As cadernetas", itens: versoes.map((v, i) => item(`versão ${i}`, Object.keys(v).length === 1 ? "1 pessoa" : `${Object.keys(v).length} pessoas`, i === versoes.length - 1 ? "atual" : "pronto")) }, saldos(versoes.at(-1))], [conta("Saldos copiados", copiadas), conta("Acima do limite", acima(versoes.at(-1)))]);
        ver(0, "Aqui nada muda de valor. Cada movimento cria outra caderneta.", -1);
        MOV.forEach((m, k) => { const v = versoes.at(-1), n = Object.keys(v).length; copiadas += n; versoes.push({ ...v, [m[0]]: (v[m[0]] || 0) + m[1] }); ver(1, `${fala(m)}. ${n === 0 ? "Não havia saldo para copiar." : n === 1 ? "Um saldo foi copiado." : `${["", "", "Dois", "Três"][n]} saldos foram copiados.`} A versão ${k} ficou como estava.`, k); });
        ver(2, "A resposta é a mesma: Ana e Caio. O preço foi copiar; o ganho, nenhuma versão ter mudado.", MOV.length);
      },
    },
  });
})();

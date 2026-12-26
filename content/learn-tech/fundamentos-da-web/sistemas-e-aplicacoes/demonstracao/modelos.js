// As contas que a página e os testes usam. Nada aqui é específico do navegador.
globalThis.Modelos = (() => {
  // Uma máquina de brinquedo: um acumulador e uma memória só, com o programa e os dados juntos.
  function executar(memoria, aoPassar = () => {}) {
    const cpu = { proxima: 0, acumulador: 0 };
    for (let voltas = 0; voltas < 1000; voltas++) {
      const [ordem, alvo] = String(memoria[cpu.proxima]).split(" ");
      const endereco = Number(alvo);
      const onde = cpu.proxima;
      cpu.proxima++;
      if (ordem === "PARAR") {
        aoPassar({ onde, ordem, endereco, cpu, memoria });
        return cpu.acumulador;
      }
      if (ordem === "CARREGAR") cpu.acumulador = Number(memoria[endereco]);
      else if (ordem === "SOMAR") cpu.acumulador += Number(memoria[endereco]);
      else if (ordem === "SUBTRAIR") cpu.acumulador -= Number(memoria[endereco]);
      else if (ordem === "GUARDAR") memoria[endereco] = cpu.acumulador;
      else throw new Error(`"${memoria[onde]}" não é uma instrução`);
      aoPassar({ onde, ordem, endereco, cpu, memoria });
    }
    throw new Error("o programa não parou");
  }

  // Rodízio: cada programa usa a CPU por no máximo `fatia` unidades e volta para o fim da fila.
  function rodizio(programas, fatia, aoPassar = () => {}) {
    const falta = { ...programas };
    const fila = Object.keys(programas);
    const turnos = [];
    while (fila.length) {
      const nome = fila.shift();
      const usou = Math.min(fatia, falta[nome]);
      falta[nome] -= usou;
      if (falta[nome] > 0) fila.push(nome);
      turnos.push({ nome, usou });
      aoPassar({ nome, usou, falta, fila });
    }
    return turnos;
  }

  const PORTAS = { "http:": "80", "https:": "443" };
  function desmontar(texto) {
    const limpo = texto.trim();
    if (!/^https?:\/\//i.test(limpo)) return { erro: "Comece com http:// ou https://" };
    let url;
    try {
      url = new URL(limpo);
    } catch {
      return { erro: "Este endereço não tem um formato válido." };
    }
    const partes = [
      ["Protocolo", url.protocol.slice(0, -1), url.protocol === "https:" ? "A conversa vai cifrada." : "A conversa vai aberta, sem cifra."],
      ["Servidor", url.hostname, "O nome que o DNS troca por um número IP."],
      ["Porta", url.port || PORTAS[url.protocol], url.port ? "Veio escrita no endereço." : "É a padrão do protocolo: não precisa ser escrita."],
      ["Caminho", url.pathname, url.pathname === "/" ? "Só a barra: a página inicial." : "O que se pede ao servidor."],
      ...[...url.searchParams].map(([chave, valor]) => ["Parâmetro", `${chave} = ${valor}`, "Um dado que segue junto com o pedido."]),
    ];
    if (url.hash) partes.push(["Âncora", decodificar(url.hash.slice(1)), "O ponto da página. Fica no navegador, e não vai para o servidor."]);
    return { partes };
  }
  function decodificar(texto) {
    try {
      return decodeURIComponent(texto);
    } catch {
      return texto;
    }
  }

  return { executar, rodizio, desmontar };
})();

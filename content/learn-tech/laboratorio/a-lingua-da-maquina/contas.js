// A soma instrução por instrução, o número cortado em campos, a pilha das chamadas e o ligador. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const hexa = (n) => (n >>> 0).toString(16).padStart(8, "0");
  return motor({
    soma: {
      titulo: "Somar de 3 até 1",
      codigo: ["addi $t0, $zero, 3", "addi $t1, $zero, 0", "volta: add $t1, $t1, $t0", "addi $t0, $t0, -1", "bne $t0, $zero, volta", "sw $t1, 0($zero)"],
      rodar(foto) {
        const r = { t0: "…", t1: "…" };
        let memoria = "…";
        let quantas = 0;
        const ver = (linha, texto, mudou = "") => foto(linha, texto, [{ nome: "Registradores e memória", itens: [item(r.t0, "$t0", mudou === "t0" ? "atual" : ""), item(r.t1, "$t1", mudou === "t1" ? "atual" : ""), item(memoria, "memória 0", mudou === "m" ? "atual" : "")] }], [conta("Instruções executadas", quantas)]);
        const fez = (linha, texto, mudou) => { quantas++; ver(linha, texto, mudou); };
        ver(0, "São 6 linhas. Quantas instruções serão executadas, contando as voltas?");
        r.t0 = 3;
        fez(0, "O $zero vale sempre 0. Somar 3 a ele é um jeito de escrever t0 = 3.", "t0");
        r.t1 = 0;
        fez(1, "Do mesmo jeito, t1 = 0. Aqui vai ficar a soma.", "t1");
        do {
          r.t1 += r.t0;
          fez(2, `Soma o ${r.t0}: t1 passa a ${r.t1}.`, "t1");
          r.t0 -= 1;
          fez(3, `Tira 1 do t0, que passa a ${r.t0}.`, "t0");
          fez(4, r.t0 ? `t0 é ${r.t0}, diferente de 0: volta para a marca.` : "t0 é 0: desta vez não volta, e segue.");
        } while (r.t0 !== 0);
        memoria = r.t1;
        fez(5, "Guarda o 6 na memória. Foram 12 instruções: 2, mais 3 em cada volta, mais 1.", "m");
      },
    },
    campos: {
      titulo: "Cortar 01284820",
      codigo: ["escreva os 32 bits", "corte: 6, 5, 5, 5, 5 e 6", "leia cada campo"],
      rodar(foto) {
        const palavra = 0x01284820;
        const bits = palavra.toString(2).padStart(32, "0");
        const cortes = [[0, 6, "tipo 0"], [6, 11, "$t1"], [11, 16, "$t0"], [16, 21, "$t1"], [21, 26, "não usa"], [26, 32, "somar"]];
        const valor = ([a, b]) => parseInt(bits.slice(a, b), 2);
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: n < 0 ? "Os 32 bits, de 8 em 8" : "Os seis campos", itens: n < 0 ? [0, 8, 16, 24].map((k) => item(bits.slice(k, k + 8))) : cortes.map((c, i) => item(bits.slice(c[0], c[1]), i < n ? `${valor(c)}: ${c[2]}` : "…", i === n - 1 ? "atual" : "")) }], [conta("Em base 16", hexa(palavra)), conta("Instrução", n === 6 ? "add $t1, $t1, $t0" : "…")]);
        ver(0, "Para nós, um número. Para o processador, seis campos colados.", -1);
        ver(1, "O corte é sempre nos mesmos lugares. Não é preciso ler antes para saber onde cortar.", 0);
        ver(2, "Os seis primeiros são 0: uma conta entre registradores. Qual, o último campo dirá.", 1);
        ver(2, "01001 é 9, o número do $t1. É a primeira parcela.", 2);
        ver(2, "01000 é 8, o $t0. É a segunda.", 3);
        ver(2, "De novo o 9: o resultado vai para o $t1.", 4);
        ver(2, "Este campo só serve para deslocar. Aqui, ninguém olha.", 5);
        ver(2, "E 32 quer dizer somar. É a linha do laço: t1 = t1 + t0.", 6);
      },
    },
    pilha: {
      titulo: "A função que chama a si mesma",
      codigo: ["laranjas(n): se n é 0, devolve 0", "guarde a volta e o n na pilha", "chame laranjas(n − 1)", "retire o n da pilha e some n × n"],
      rodar(foto) {
        const pilha = [];
        let maior = 0;
        const ver = (linha, texto, resultado = "…", novo = false) => { maior = Math.max(maior, pilha.length); foto(linha, texto, [{ nome: "Pilha, com o topo à direita", itens: pilha.map((n, i) => item(`n = ${n}`, "e a volta", novo && i === pilha.length - 1 ? "atual" : "")) }], [conta("Resultado até aqui", resultado), conta("Bytes na pilha", pilha.length * 8)]); };
        ver(0, "Pirâmide de 3 camadas: laranjas(3). Quantas vezes a função vai se chamar até parar?");
        const desce = (n) => {
          if (n === 0) { ver(0, "laranjas(0) não chama ninguém: devolve 0. Agora começa a volta.", 0); return 0; }
          pilha.push(n);
          ver(1, `laranjas(${n}) guarda o ${n} e para onde voltar. Sem isso, a próxima chamada apagaria os dois.`, "…", true);
          const de = desce(n - 1);
          pilha.pop();
          ver(3, `Retira o ${n} da pilha: ${n} × ${n} + ${de} = ${n * n + de}.`, n * n + de);
          return n * n + de;
        };
        const total = desce(3);
        ver(undefined, `Resultado ${total}, e a pilha ficou vazia. No ponto mais fundo, eram ${maior * 8} bytes.`, total);
      },
    },
    ligador: {
      titulo: "Os brancos do ligador",
      codigo: ["junte os arquivos, um depois do outro", "ache o endereço de cada nome", "preencha os pedidos: endereço ÷ 4"],
      rodar(foto) {
        const principal = [["addi", 0x20040015], ["jal dobro", 0x0c000000, "dobro"], ["sw", 0xac020000], ["j fim", 0x08000000, "fim"]];
        const biblioteca = [["dobro: add", 0x00841020], ["jr", 0x03e00008], ["fim: addi", 0x20080000]];
        const tudo = [...principal, ...biblioteca];
        const onde = Object.fromEntries(tudo.flatMap(([n], i) => (n.includes(":") ? [[n.split(":")[0], i * 4]] : [])));
        const feitos = [];
        const codigo = ([, numero, pede]) => hexa(feitos.includes(pede) ? numero + onde[pede] / 4 : numero);
        const lista = (l, inicio, atual) => l.map((x, i) => item(codigo(x), inicio === null ? x[0] : `${inicio + i * 4}: ${x[0]}`, atual(x) ? "atual" : x[2] && !feitos.includes(x[2]) ? "marcado" : ""));
        const ver = (linha, texto, juntos, atual = () => false, sabe = false) => foto(linha, texto, juntos ? [{ nome: "Programa junto, com os endereços", itens: lista(tudo, 0, atual) }] : [{ nome: "Arquivo principal", itens: lista(principal, null, atual) }, { nome: "Biblioteca", itens: lista(biblioteca, null, atual) }], [conta("dobro está em", sabe ? onde.dobro : "…"), conta("fim está em", sabe ? onde.fim : "…")]);
        ver(0, "Dois arquivos, traduzidos em separado. Que números ainda têm um branco?", false);
        ver(0, "O jal e o j: quem traduziu este arquivo não sabia onde os nomes iam parar.", false, (x) => Boolean(x[2]));
        ver(0, "O ligador põe um arquivo depois do outro. Cada instrução ocupa 4 bytes.", true);
        ver(1, "Agora os nomes têm lugar: dobro ficou em 16, e fim, em 24.", true, (x) => x[0].includes(":"), true);
        feitos.push("dobro");
        ver(2, "16 ÷ 4 = 4. O jal vira 0c000004.", true, (x) => x[2] === "dobro", true);
        feitos.push("fim");
        ver(2, "24 ÷ 4 = 6. O j vira 08000006. Não falta mais nenhum branco.", true, (x) => x[2] === "fim", true);
      },
    },
  });
})();

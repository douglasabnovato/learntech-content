// Quantos alunos cabem, e até onde vai cada estrago. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LIVRES = 8 * 1024 - 2 * 1024;
  const cabem = (titulo, cada, falas) => ({
    titulo,
    codigo: ["separe a memória do sistema", "some o que cada aluno pede", "ponha alunos enquanto couber"],
    rodar(foto) {
      const n = Math.floor(LIVRES / cada), ver = (linha, texto, q) => foto(linha, texto, [{ nome: "Alunos dentro", itens: Array.from({ length: Math.min(q, 6) }, (_, i) => item(i === 5 && q > 6 ? `mais ${q - 5}` : `aluno ${i + 1}`, "", "pronto")) }], [conta("Cada um pede, em MB", cada), conta("Livres, em MB", LIVRES - q * cada)]);
      ver(0, falas[0], 0); ver(1, falas[1], 1); ver(2, falas[2], Math.floor(n / 2)); ver(2, falas[3], n);
    },
  });
  const estrago = (titulo, vm, falas) => ({
    titulo,
    codigo: ["o aluno 1 estraga o programa", "o aluno 1 estraga o núcleo que usa", "quem mais usa esse núcleo?"],
    rodar(foto) {
      const ver = (linha, texto, caidos, nucleos) => foto(linha, texto, [
        { nome: "Os programas", itens: ["aluno 1", "aluno 2", "secretaria"].map((a) => item(a, caidos.includes(a) ? "parou" : "funciona", caidos.includes(a) ? "marcado" : "")) },
        { nome: "Os núcleos", itens: (vm ? ["do aluno 1", "do aluno 2", "da máquina"] : ["da máquina"]).map((a) => item(a, nucleos.includes(a) ? "parou" : "funciona", nucleos.includes(a) ? "marcado" : "")) },
      ], [conta("Pararam", caidos.length)]);
      ver(0, falas[0], [], []); ver(0, falas[1], ["aluno 1"], []);
      const caido = vm ? "do aluno 1" : "da máquina";
      ver(1, falas[2], ["aluno 1"], [caido]);
      ver(2, falas[3], vm ? ["aluno 1"] : ["aluno 1", "aluno 2", "secretaria"], [caido]);
    },
  });
  return motor({
    vm: cabem("Quantas virtuais cabem?", 1000, ["São 8 GB, e 2 já são do sistema da máquina. Sobram 6.144 MB.", "Cada aluno leva o programa, de 300 MB, e um sistema inteiro, de 700.", "Com três alunos, quase metade já foi.", "Cabem seis. Os 144 MB que sobram não servem a ninguém."]),
    conteiner: cabem("E quantos contêineres?", 300, ["A mesma máquina, com 6.144 MB livres.", "O contêiner usa o núcleo da máquina. Cada aluno só leva o programa.", "Com dez alunos, ainda sobra pouco mais da metade.", "Cabem vinte, contra seis."]),
    muroc: estrago("O estrago no contêiner", false, ["Dois alunos em contêineres e a secretaria, na mesma máquina.", "O aluno 1 estragou o programa dele. Só ele para.", "Agora o defeito foi no núcleo. E o núcleo é um só.", "Todos dependiam dele: parou até a secretaria."]),
    murov: estrago("O estrago na virtual", true, ["Os mesmos três. Cada aluno tem o seu núcleo.", "O aluno 1 estragou o programa dele. Só ele para.", "Agora estragou o núcleo da máquina virtual dele.", "O dos outros é outro. A secretaria nem percebe."]),
  });
})();

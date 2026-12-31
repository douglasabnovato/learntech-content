/* concurso-de-ti.test.ts — os gabaritos do guia Concurso de TI, refeitos a partir dos números do próprio enunciado. */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { describe, it, expect } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/concurso-de-ti");
const ler = (capitulo: string, arquivo: string) => fs.readFileSync(path.join(PASTA, capitulo, arquivo), "utf8").replaceAll("\r", "");
const numeros = (texto: string) => (texto.match(/\d+/g) ?? []).map(Number);

const texto = ler("vinte-questoes-nossas", "resumo.md");
const [perguntas, gabarito] = texto.split(/^## As respostas.*$/m) as [string, string];
function questao(n: number) {
  const bloco = new RegExp(`^\\*\\*${n}\\.\\*\\* (.*)\\n\\n((?:- [a-d]\\) .*\\n){4})`, "m").exec(perguntas)!;
  const opcoes = Object.fromEntries(
    bloco[2]!
      .trim()
      .split("\n")
      .map((l) => [l[2]!, l.slice(5)]),
  );
  const letra = new RegExp(`^\\*\\*${n}\\. ([a-d])\\.\\*\\*`, "m").exec(gabarito)![1]!;
  return { enunciado: bloco[1]!, opcoes, certa: opcoes[letra]! };
}
/* O enunciado e a resposta de um exercício, pelo número. */
function exercicio(capitulo: string, n: number) {
  const trecho = ler(capitulo, "exercicios.md")
    .split(/^### /m)
    .find((t) => t.startsWith(`${n}. `))!;
  const [antes, resposta] = trecho.split("**Resposta:**") as [string, string];
  return { enunciado: /\*\*Enunciado\.\*\* (.*)/.exec(antes)![1]!, resposta };
}
const rede = (ip: string, prefixo: number) => {
  const partes = ip.split(".").map(Number);
  const bloco = 2 ** (32 - prefixo);
  return [...partes.slice(0, 3), Math.floor(partes[3]! / bloco) * bloco].join(".");
};

describe("os gabaritos de Concurso de TI", () => {
  it("as vinte questões têm quatro opções diferentes e uma resposta que existe", () => {
    for (let n = 1; n <= 20; n++) {
      const q = questao(n);
      expect(new Set(Object.values(q.opcoes)).size, `questão ${n}`).toBe(4);
      expect(q.certa, `questão ${n}`).toBeTruthy();
    }
  });

  it("as questões de conta dão o que o gabarito diz", () => {
    const letras = /com ([A-Z, ]+ e [A-Z])/.exec(questao(3).enunciado)![1]!.match(/[A-Z]/g)!.length;
    expect(questao(3).certa).toBe(String(letras * (letras - 1) * (letras - 2)));
    const [equipe, linux, windows, nenhum] = numeros(questao(4).enunciado) as [number, number, number, number];
    expect(questao(4).certa).toBe(String(linux + windows - (equipe - nenhum)));
    const [sobe, desce] = numeros(questao(5).enunciado) as [number, number];
    expect(questao(5).certa).toBe(`${100 - ((100 + sobe) * (100 - desce)) / 100}% menor`);
    expect(questao(9).certa).toBe(
      parseInt(/[01]{8}/.exec(questao(9).enunciado)![0], 2)
        .toString(16)
        .toUpperCase(),
    );
    const grupo = Number(/permissão \d(\d)\d/.exec(questao(10).enunciado)![1]);
    expect(questao(10).certa).toBe({ 4: "só ler", 6: "ler e gravar", 1: "só executar", 0: "nada" }[grupo]);

    const falta: Record<string, number> = { A: 3, B: 2 };
    expect(questao(11).enunciado).toMatch(/A precisa de 3 unidades de tempo, e B, de 2\..*no máximo 2 unidades/);
    const fila = ["A", "B"];
    const fim: Record<string, number> = {};
    for (let agora = 0; fila.length;) {
      const p = fila.shift()!;
      const roda = Math.min(2, falta[p]!);
      agora += roda;
      falta[p]! -= roda;
      if (falta[p]) fila.push(p);
      else fim[p] = agora;
    }
    expect(questao(11).certa).toBe(String(fim.A));

    expect(questao(12).certa).toBe(String(2 ** (32 - Number(/\/(\d+)/.exec(questao(12).enunciado)![1])) - 2));
    const [, ip, prefixo] = /([\d.]+)\/(\d+)/.exec(questao(13).enunciado)!;
    expect(questao(13).certa).toBe(rede(ip!, Number(prefixo)));
    const [de, ate] = numeros(questao(20).enunciado) as [number, number];
    expect(questao(20).certa).toBe(`${de - 1}, ${de}, ${ate} e ${ate + 1}`);
  });

  it("as questões de lógica, de banco e de busca conferem quando rodam", () => {
    const boleanos = [false, true];
    const servidores = boleanos.flatMap((a) => boleanos.flatMap((b) => boleanos.map((c) => [a, b, c])));
    expect(servidores.every((s) => !s.every(Boolean) === s.some((x) => !x))).toBe(true);
    expect(questao(1).certa).toBe("algum servidor não fez a cópia");
    // Dos casos em que a regra vale e o alarme não tocou, em nenhum a cópia falhou.
    const casos = boleanos.flatMap((falhou) => boleanos.map((tocou) => ({ falhou, tocou })));
    expect(casos.filter((c) => (!c.falhou || c.tocou) && !c.tocou).map((c) => c.falhou)).toEqual([false]);
    expect(questao(2).certa).toBe("a cópia não falhou");

    const banco = new DatabaseSync(":memory:");
    banco.exec(`CREATE TABLE setor(id INTEGER, nome TEXT); CREATE TABLE pessoa(id INTEGER, setor INTEGER);
      INSERT INTO setor VALUES (1, 'TI'), (2, 'RH'), (3, 'Obras'); INSERT INTO pessoa VALUES (1, 1), (2, 1), (3, 2);
      CREATE TABLE v(c INTEGER); INSERT INTO v VALUES (10), (NULL), (20);`);
    const porSetor = banco
      .prepare("SELECT s.nome, COUNT(p.id) AS n FROM setor s LEFT JOIN pessoa p ON p.setor = s.id GROUP BY s.id ORDER BY s.id")
      .all();
    expect(porSetor.map((l) => l.n)).toEqual([2, 1, 0]);
    expect(questao(15).certa).toBe("`LEFT JOIN`, a partir de setor, e `COUNT(p.id)`");
    const r = banco.prepare("SELECT COUNT(*) AS linhas, COUNT(c) AS valores, AVG(c) AS media FROM v").get()!;
    expect(questao(16).enunciado).toContain("10, sem valor (`NULL`) e 20");
    expect(questao(16).certa).toBe(`${r.linhas}, ${r.valores} e ${r.media}`);
    banco.close();

    let pior = 0;
    for (let alvo = 0; alvo <= 1000; alvo++) {
      let olhadas = 0;
      for (let i = 0, f = 999; i <= f;) {
        const meio = (i + f) >> 1;
        olhadas++;
        if (meio === alvo) break;
        if (meio < alvo) i = meio + 1;
        else f = meio - 1;
      }
      pior = Math.max(pior, olhadas);
    }
    expect(questao(19).certa).toBe(String(pior));
  });

  it("as questões sem conta guardam a resposta conferida na revisão", () => {
    expect([6, 7, 8, 14, 17, 18].map((n) => questao(n).certa)).toEqual([
      "O relatório refere-se à falha de ontem.",
      "porém",
      "Houve três falhas.",
      "o DNS",
      "a chave pública da Rita",
      "senha e código gerado no celular",
    ]);
  });

  it("os exercícios de conta do capítulo da semana e do das questões conferem", () => {
    const saida = exercicio("a-semana-da-prova", 2);
    expect(saida.enunciado).toMatch(/fecham às 13h\..*leva 50 minutos.*folga de 1 hora/);
    const minutos = 13 * 60 - 50 - 60;
    expect(saida.resposta).toContain(`**até as ${Math.floor(minutos / 60)}h${minutos % 60}`);

    const semana = ler("a-semana-da-prova", "exercicios.md");
    const bloco = (n: number) => semana.split(/^### /m).find((t) => t.startsWith(`${n}. `))!;
    for (const [n, conta] of [
      [4, /(\d+) ÷ (\d+) = (\d+)/],
      [6, /(\d+) ÷ (\d+) = (\d+)/],
    ] as const) {
      const [, a, b, c] = conta.exec(bloco(n))!;
      expect(Number(a) / Number(b), `semana ${n}`).toBe(Number(c));
      expect(bloco(n).split("**Resposta:**")[1], `semana ${n}`).toContain(`**${c} minutos`);
      expect(bloco(n), `semana ${n}`).toContain(`${b} questões`);
    }

    const senhas = exercicio("vinte-questoes-nossas", 3);
    expect(senhas.resposta).toContain("**30 códigos**. Se pudesse repetir, seriam 6 × 6 = 36.");
    const hexa = /\b([0-9A-F]{2})\b(?= )/.exec(exercicio("vinte-questoes-nossas", 5).enunciado)![1]!;
    const valor = parseInt(hexa, 16);
    expect(exercicio("vinte-questoes-nossas", 5).resposta).toContain(
      `**${valor.toString(2).padStart(8, "0")} em binário, e ${valor} em decimal**`,
    );
    const mala = exercicio("vinte-questoes-nossas", 10);
    const [de, ate] = numeros(mala.enunciado) as [number, number];
    expect(mala.resposta).toContain(`**${de - 1}, ${de}, ${ate} e ${ate + 1}**. O ${de - 1} e o ${ate + 1} devem ser recusados.`);
  });

  /* "0,5" do texto vira 0.5, e 0.5 volta a ser "0,5". */
  const valores = (t: string) => (t.match(/\d+(?:,\d+)?/g) ?? []).map((x) => Number(x.replace(",", ".")));
  const comVirgula = (n: number) => String(Number(n.toFixed(6))).replace(".", ",");

  it("a pontuação dos exercícios do edital e do plano confere", () => {
    const peso = exercicio("ler-o-edital", 4);
    const [n1, p1, n2, p2] = valores(peso.enunciado) as [number, number, number, number];
    const total = n1 * p1 + n2 * p2;
    expect(peso.resposta).toContain(`**vale ${total} pontos, e a metade é ${total / 2}**`);
    expect(peso.resposta).toContain(`valem ${n2 * p2} dos ${total}.`);

    const passa = exercicio("ler-o-edital", 5);
    const [minimo, , porMateria, pontos, acertos] = valores(passa.enunciado) as [number, number, number, number, number];
    expect(pontos >= minimo && acertos >= porMateria).toBe(false);
    expect(passa.resposta).toMatch(/\*\*não, porque as duas regras valem juntas\*\*/);
    expect(passa.resposta).toContain(`o mínimo era de ${porMateria} acertos`);

    const correcao = exercicio("ler-o-edital", 6);
    const [questoes, antes, prova, depois] = valores(correcao.enunciado) as [number, number, number, number];
    const nova = prova + questoes * (depois - antes);
    expect(correcao.resposta).toContain(`**a matéria vale ${questoes * depois}, e a prova, ${nova}**`);
    expect(correcao.resposta).toContain(`de ${prova / 2} para ${nova / 2}.`);

    const plano = "montar-o-plano-pelo-peso";
    const duas = exercicio(plano, 1);
    const [a, pa, b, pb] = valores(duas.enunciado) as [number, number, number, number];
    const faltaA = (pa * (100 - a)) / 100;
    const faltaB = (pb * (100 - b)) / 100;
    expect(faltaB).toBeGreaterThan(faltaA);
    expect(duas.resposta).toContain(`**em Sistemas, onde faltam ${faltaB} pontos**`);

    const treino = exercicio(plano, 2);
    const [feitas, certas, vale] = valores(treino.enunciado) as [number, number, number];
    expect(treino.enunciado).toContain("uma delas no chute");
    const semChute = vale * (1 - (certas - 1) / feitas);
    const comChute = vale * (1 - certas / feitas);
    expect(treino.resposta).toContain(`**faltam ${comVirgula(semChute)} pontos, e não ${comVirgula(comChute)}**`);
    expect(treino.resposta).toContain(`${(certas / feitas) * 100}% e esconderia ${comVirgula(semChute - comChute)} pontos`);

    const horas = exercicio(plano, 4);
    const [f1, f2, f3, semana] = valores(horas.enunciado) as [number, number, number, number];
    const cada = [f1, f2, f3].map((f) => (f * semana) / (f1 + f2 + f3));
    expect(horas.resposta).toContain(`${cada.map(comVirgula).join(" + ")} = ${semana}.`);
    expect(horas.resposta).toContain("**4 horas e meia, 2 horas e meia e 1 hora**");
    expect(cada).toEqual([4.5, 2.5, 1]);

    const subiu = exercicio(plano, 7);
    const [pts, foi, chegou] = valores(subiu.enunciado) as [number, number, number];
    expect(subiu.resposta).toContain(`**faltavam ${(pts * (100 - foi)) / 100} e faltam ${(pts * (100 - chegou)) / 100}:`);

    const cumpriu = /cumpre (\d+), (\d+) e (\d+)/.exec(exercicio(plano, 9).enunciado)!.slice(1).map(Number);
    expect(exercicio(plano, 9).resposta).toContain(`**umas ${cumpriu.reduce((x, y) => x + y, 0) / 3} horas`);
  });

  it("as datas, as médias do chute e o atraso conferem", () => {
    const erros = "resolver-questao-e-aprender-com-o-erro";
    const [dia, ...voltas] = valores(exercicio(erros, 4).enunciado) as [number, number, number, number];
    const datas = voltas.map((v) => new Date(Date.UTC(2026, 4, dia + v)));
    expect(datas.every((d) => d.getUTCMonth() === 4)).toBe(true);
    const [d1, d2, d3] = datas.map((d) => d.getUTCDate());
    expect(exercicio(erros, 4).resposta).toContain(`**em ${d1}, ${d2} e ${d3} de maio**`);

    const [acerto, desconto] = valores(exercicio(erros, 7).enunciado) as [number, number];
    expect(exercicio(erros, 7).enunciado).toContain("quatro opções");
    const media = (opcoes: number) => acerto / opcoes - (1 - 1 / opcoes) * desconto;
    expect(media(4)).toBeLessThan(0);
    expect(exercicio(erros, 7).resposta).toContain(`**não: em média, perde ${comVirgula(-media(4))} ponto**`);
    const eliminando = exercicio(erros, 8);
    expect(eliminando.enunciado).toMatch(/quatro opções e erro que tira 0,5, você elimina duas/);
    expect(media(2)).toBeGreaterThan(0);
    expect(eliminando.resposta).toContain(`**muda: em média, ganha ${comVirgula(media(2))} ponto**`);
    expect(exercicio(erros, 9).enunciado).toMatch(/dez questões em branco, com cinco opções/);
    expect(exercicio(erros, 9).resposta).toContain(`em média, ${10 / 5} acertos**`);

    const ritmo = exercicio("a-semana-da-prova", 5);
    const [porQuestao, hora, terminou] = valores(ritmo.enunciado) as [number, number, number];
    const atraso = (hora * 60) / porQuestao - terminou;
    expect(ritmo.resposta).toContain(`**${atraso} questões, ou ${atraso * porQuestao} minutos**`);

    const redes = exercicio("vinte-questoes-nossas", 7);
    const [um, dois] = redes.enunciado.match(/\d+\.\d+\.\d+\.\d+/g)! as [string, string];
    expect([rede(um, 26), rede(dois, 26)]).toEqual(["10.0.0.0", "10.0.0.64"]);
    expect(redes.resposta).toContain("**não: o 60 está na primeira, e o 70, na segunda**");

    const notas = exercicio("vinte-questoes-nossas", 8);
    expect(notas.enunciado).toContain("6, 8, sem valor (`NULL`) e 10");
    const banco = new DatabaseSync(":memory:");
    banco.exec("CREATE TABLE t(nota INTEGER); INSERT INTO t VALUES (6), (8), (NULL), (10);");
    const m = banco.prepare("SELECT AVG(nota) AS pula, AVG(COALESCE(nota, 0)) AS zero FROM t").get()!;
    banco.close();
    expect(notas.resposta).toContain(`**${m.pula} na conta do banco, e ${m.zero} com zero`);
  });
});

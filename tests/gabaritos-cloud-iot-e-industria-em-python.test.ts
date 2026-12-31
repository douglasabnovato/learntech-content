/* gabaritos-cloud-iot-e-industria-em-python.test.ts — as respostas com conta de Cloud, IoT e Indústria 4.0, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, programa, type Caso } from "./gabaritos";

const IOT = "cloud-iot-e-industria-em-python";
const confere = (capitulo: string, casos: Caso[]) => conferir(IOT, capitulo, casos);

describe("Os gabaritos de Cloud, IoT e Indústria 4.0", () => {
  it("a manutenção mais barata, o resistor e as ondas", () => {
    confere("a-fabrica-que-se-ve", [
      [
        3,
        ([quebra, porAno, trocas, troca, sobra1, trocasMedindo, sobra2, sensor]) => {
          const esperar = porAno! * quebra!;
          const calendario = trocas! * troca! + sobra1! * quebra!;
          const medir = trocasMedindo! * troca! + sobra2! * quebra! + sensor!;
          expect(esperar).toBe(Math.min(esperar, calendario, medir));
          return [`**esperar quebrar, por ${br(esperar)} reais**, contra ${br(medir)} medindo e ${br(calendario)} pelo calendário`];
        },
      ],
    ]);
    confere("a-placa-e-o-laco", [
      [
        7,
        ([queda, pino, ohms]) => {
          const ampere = (pino! - queda!) / ohms!;
          return [`**${br(ampere * 1000)} miliamperes, ou ${br(ampere)} ampere**`];
        },
      ],
    ]);
    confere("a-porta-dos-fundos", [
      [
        8,
        (v) => {
          const placas = v.at(-1)!;
          const ate = v.slice(0, -1).map((p) => (p * placas) / 100);
          const novas = ate.map((n, i) => n - (ate[i - 1] ?? 0));
          return [`**${novas[0]} na primeira e ${novas[3]} na última**`, `vão ${novas[1]} e ${novas[2]}`];
        },
      ],
    ]);
  });

  it("conexões, bytes e leituras", () => {
    confere("assinar-um-assunto", [
      [
        3,
        ([falam, escutam]) => {
          const nome: Record<number, string> = { 15: "quinze", 50: "cinquenta" };
          return [`**${nome[falam! + escutam!]} conexões, contra ${nome[falam! * escutam!]}**`];
        },
      ],
    ]);
    confere("cada-conversa-um-protocolo", [
      [
        7,
        ([graus]) => {
          expect(graus! * 10).toBeLessThan(2 ** 15); // cabe em dois bytes, mesmo com sinal
          return [`**guardar ${Math.round(graus! * 10)} e dividir por dez na leitura**`];
        },
      ],
    ]);
    confere("o-estado-combinado", [[3, ([alvo]) => [`**relatar ${alvo} na mesma hora**`]]]);
    confere("sentir-e-agir", [
      [
        3,
        (_, enunciado) => {
          const leituras = enunciado.match(/−?\d+/g)!.map((n) => Number(n.replace("−", "-")));
          const ordem = [...leituras].sort((a, b) => a - b);
          const media = leituras.reduce((a, b) => a + b, 0) / leituras.length;
          return [`**média de ${br(media)} e mediana de ${ordem[(ordem.length - 1) / 2]}**`, `o ${br(ordem[0]!)} deve ser descartado`];
        },
      ],
    ]);
  });

  it("o dobro dos queijos, no modelo do capítulo", () => {
    const { simular } = programa(IOT, "errar-no-computador-primeiro", ["simular"]) as {
      simular: (p: Record<string, number>) => number[];
    };
    confere("errar-no-computador-primeiro", [
      [
        3,
        ([antes, depois]) => {
          // Sem parede, os graus caem em linha reta: o tempo cresce na mesma proporção em que a queda diminui.
          const queda = (queijos: number) => {
            const [inicio, umaHora] = simular({ parede: 0, motor: 1, queijos, inicio: 18, horas: 1 });
            return inicio! - umaHora!;
          };
          return [`**não dobra: fica ${br((queda(antes!) / queda(depois!) - 1) * 100, 0)}% maior**`];
        },
      ],
    ]);
  });
});

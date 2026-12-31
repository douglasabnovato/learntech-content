/* gabaritos-big-data-em-python.test.ts — as respostas com conta de Big Data em Python, refeitas a partir do enunciado. */
import { describe, expect, it } from "vitest";
import { br, conferir, programa, type Caso } from "./gabaritos";

const BIG = "big-data-em-python";
const confere = (capitulo: string, casos: Caso[]) => conferir(BIG, capitulo, casos);
const NOMES = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove"];

describe("Os gabaritos de Big Data em Python", () => {
  it("juntar tabelas e dividir a conta", () => {
    confere("a-tabela-na-mao", [
      [1, ([leituras]) => [`**${br(leituras!)} linhas**`]],
      [2, ([leituras, repetidas, vezes]) => [`**${br(leituras! + repetidas! * (vezes! - 1))} linhas**`]],
    ]);
    confere("dividir-a-conta-entre-muitos", [
      [1, ([maquinas, ...maiores]) => (expect(maiores).toHaveLength(maquinas!), [`**${Math.max(...maiores)}**`])],
      [5, (v) => (expect(v[0]! * v[1]!).toBe(v.at(-1)), ["**um par por bairro em cada máquina**"])],
      [7, ([divide]) => [`**${br(1 / (1 - divide! / 100))} vezes**`]],
    ]);
  });

  it("precisão, cobertura e o melhor corte quando perder custa mais", () => {
    confere("do-dado-ao-aviso", [
      [1, ([avisos, certos, havia]) => [`**precisão de ${(100 * certos!) / avisos!}% e cobertura de ${(100 * certos!) / havia!}%**`]],
      [
        4,
        ([antes, depois]) => {
          type Medida = { falsos: number; perdidos: number };
          const { treino, medir } = programa(BIG, "do-dado-ao-aviso", ["treino", "medir"]) as {
            treino: unknown;
            medir: (grupo: unknown, corte: number) => Medida;
          };
          const melhor = (perder: number) => {
            let [corte, valor] = [0, Infinity];
            for (let c = 1; c <= 15; c += 0.5) {
              const m = medir(treino, c);
              const custo = m.falsos * 20 + m.perdidos * perder;
              if (custo < valor) [corte, valor] = [c, custo];
            }
            return corte;
          };
          expect(melhor(depois!)).toBe(melhor(antes!));
          return ["**desce, ou fica onde está**", `No treino, fica em ${melhor(depois!)}:`];
        },
      ],
    ]);
  });

  it("linhas por dia, disco e preço", () => {
    const { casas, porDia, tamanho } = programa(BIG, "quando-a-planilha-nao-abre", ["casas", "porDia", "tamanho"]);
    const umAno = (casas * porDia * tamanho * 365) / 1e9;
    const parte: Record<string, string> = { "0.25": "um quarto", "0.1": "um décimo" };
    confere("quando-a-planilha-nao-abre", [
      [4, () => [`**${br(casas * 24)} linhas**`, `${parte[24 / porDia]} do que há`]],
      [
        5,
        ([porHora, dias]) => {
          const total = porHora! * 24 * dias!;
          return [`**${br(total)} GB em ${dias} dias**`, `mais que ${NOMES[Math.floor(total / umAno)]} anos`];
        },
      ],
      [6, ([colunas, usa]) => [`**ler só as ${usa === 2 ? "duas" : usa} colunas**`, `${parte[usa! / colunas!]} do trabalho`]],
    ]);
    const { precos } = programa(BIG, "quanto-custa-e-quem-cuida", ["precos"]);
    confere("quanto-custa-e-quem-cuida", [
      [1, ([maquinas, horas, preco]) => [`**${maquinas! * horas! * preco!} reais**`]],
      [3, ([gb]) => [`**${br(gb! * precos.gbMes * 12)} reais por ano**`]],
    ]);
    confere("um-arquivo-em-pedacos", [
      [1, ([mega, bloco]) => [`**${NOMES[Math.ceil(mega! / bloco!)]} blocos**`]],
      [2, ([gb, copias]) => [`**${gb! * copias!} GB**`]],
    ]);
  });

  it("janelas de tempo e fila", () => {
    const hora = (minutos: number) => `${Math.floor(minutos / 60)}h${String(minutos % 60).padStart(2, "0")}`;
    const horas = (texto: string) => [...texto.matchAll(/(\d+)h(\d+)/g)].map((m) => Number(m[1]) * 60 + Number(m[2]));
    confere("um-numero-por-segundo", [
      [
        1,
        (_, enunciado) => {
          const janela = Math.floor(horas(enunciado)[0]! / 10) * 10; // vale a hora em que foi feita
          return [`**na das ${hora(janela)} às ${hora(janela + 10)}**`];
        },
      ],
      [2, ([espera], enunciado) => [`**quando chegar uma leitura das ${hora(horas(enunciado)[1]! + espera!)} ou mais tarde**`]],
      [6, ([chegam, trata]) => [`**${br((chegam! - trata!) * 3600)} mensagens**`]],
      [8, ([fluxo, lote]) => [`veja se dão os ${br(lote! - fluxo!)}`]],
    ]);
  });
});

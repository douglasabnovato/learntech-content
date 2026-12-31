/* gabaritos-por-extenso.test.ts — respostas de ADS com o número escrito por extenso. A conta sai do enunciado ou do programa do capítulo. */
import { describe, expect, it } from "vitest";
import { conferir, exercicio, programa } from "./gabaritos";

const NOMES = ["nenhum", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez"];
const nome = (n: number) => {
  expect(NOMES[n], `${n} por extenso`).toBeDefined();
  return NOMES[n]!;
};
const nomeF = (n: number) => ({ 0: "nenhuma", 1: "uma", 2: "duas" })[n] ?? nome(n);
const lista = (texto: string) => texto.split(/, | e /);

describe("Os gabaritos com número por extenso", () => {
  it("contas e contagens do enunciado", () => {
    conferir("sistemas-de-informacao-e-sociedade", "direitos-antes-do-cadastro", [
      [
        1,
        ([pessoas], enunciado) => {
          const todos = lista(enunciado.match(/pessoas: (.+?)\./)![1]!);
          const sem = lista(enunciado.match(/Só (.+?) estão sem CPF/)![1]!);
          expect(todos).toHaveLength(pessoas!);
          return [`**${nomeF(todos.filter((p) => sem.includes(p)).length)} em ${nome(todos.length)}, a ${sem[0]} e o ${sem[1]}**`];
        },
      ],
    ]);
    conferir("algoritmos-e-complexidade", "a-mesma-resposta-com-menos-contas", [
      [
        3,
        ([dias]) => {
          let perguntas = 1;
          while (dias! + perguntas >= perguntas * dias!) perguntas++; // montar o acumulado e uma conta por pergunta
          return [`**a partir da ${{ 2: "segunda", 3: "terceira" }[perguntas]}** pergunta`];
        },
      ],
    ]);
    conferir("comunicacao-entre-aplicacoes", "quanto-cabe-no-fio", [
      [5, ([db]) => [`**perto de um ${{ 2: "meio", 3: "terço", 4: "quarto", 5: "quinto" }[Math.round(10 ** (db! / 10))]}**`]],
    ]);
    conferir("desenvolvimento-web-ads", "do-clique-a-resposta", [[7, (v) => [`**${nome(v.reduce((s, n) => s + n, 0))} pedidos**`]]]);
    conferir("ler-em-ingles", "um-livro-curto-em-outra-lingua", [
      [2, ([palavras, conhece]) => [`**até ${nome(Math.floor((palavras! * (100 - conhece!)) / 100))}**`]],
    ]);
    conferir("padroes-de-projeto-em-java", "embrulhar-sem-abrir", [
      [
        6,
        (v) => {
          const [fotos, vezes] = [v[0]!, v.at(-1)!];
          const guardadas = new Set<number>();
          for (let i = 0; i < fotos * vezes; i++) guardadas.add(i % fotos);
          return [`**nenhuma busca; e depois, ${nome(guardadas.size)}, uma por foto**`, `seriam ${nome(fotos * vezes)}`];
        },
      ],
    ]);
    conferir("padroes-de-projeto-em-java", "quem-cria-o-brinquedo", [
      [5, ([temas]) => [`**${nome(temas! + 1)} lugares: ${nome(temas!)} fábricas e a`]],
    ]);
    conferir("paradigmas-em-python", "todo-x-e-um-y", [
      [4, ([lado]) => [`**${nome((2 * lado!) ** 2 / lado! ** 2)} vezes, e não duas**`]], // no quadrado, os dois lados dobram
    ]);
    conferir("pensamento-computacional", "achar-o-que-se-repete", [
      [
        7,
        ([de, ate]) => {
          const pior = (quantos: number): number => (quantos < 1 ? 0 : 1 + pior(Math.floor(quantos / 2)));
          return [`**${nome(pior(ate! - de! + 1))} tentativas bastam, no pior caso**`];
        },
      ],
    ]);
  });

  it("cópias, filas e travas", () => {
    const SEMANA = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
    const copias = "as-defesas-do-dia-a-dia";
    const { enunciado } = exercicio("seguranca-da-informacao", copias, 1);
    const inicio = SEMANA.findIndex((d) => enunciado.includes(`completa no ${d}`));
    const fim = SEMANA.findIndex((d) => enunciado.includes(`na ${d} à noite`));
    const pecas = SEMANA.slice(inicio, fim + 1);
    conferir("seguranca-da-informacao", copias, [
      [1, () => [`**${nome(pecas.length)}: ${pecas.slice(0, -1).join(", ")} e ${pecas.at(-1)}**`]],
      [2, () => [`**${nomeF(new Set([inicio, fim]).size)}: a de ${pecas[0]} e a de ${pecas.at(-1)}**`]],
    ]);
    conferir("sistemas-operacionais-ads", "dois-ao-mesmo-tempo", [
      [4, ([vagas, alunos]) => [`**${nome(alunos! - vagas!)}: entram ${nome(vagas!)}, e os outros esperam**`]],
    ]);
    conferir("sistemas-operacionais-ads", "todos-esperando-todos", [
      [
        8,
        ([notebooks, cursos, maximo]) => {
          const trava = notebooks! <= cursos! * (maximo! - 1); // cada um segura o máximo menos um
          return [trava ? `**pode travar: os ${nome(cursos!)} querem mais um, e não há**` : "**não trava**"];
        },
      ],
    ]);
    conferir("estrutura-de-dados-em-python", "entrar-e-sair-pelas-duas-pontas", [
      [
        6,
        (_, texto) => {
          const movimento = texto
            .match(/\d(?:, \d)+/)![0]
            .split(", ")
            .map(Number);
          const fila: number[] = [];
          const tamanhos = movimento.map((m) => {
            while (fila.length && fila.at(-1)! <= m) fila.pop();
            return fila.push(m);
          });
          expect(new Set(tamanhos).size).toBe(1);
          return [`**${nome(tamanhos[0]!)} só: o que acabou de chegar**`];
        },
      ],
    ]);
  });

  it("software seguro: caminhos, pacotes, esteira e mesa", () => {
    const SEGURO = "desenvolvimento-de-software-seguro";
    const {
      PEDE,
      esteira,
      etapas,
      conferir: mesa,
    } = {
      ...programa(SEGURO, "o-codigo-dos-outros", ["PEDE"]),
      ...programa(SEGURO, "a-esteira-que-sabe-dizer-nao", ["esteira", "etapas"]),
      ...programa(SEGURO, "tudo-que-entra-passa-pela-mesa", ["conferir"]),
    };
    const caminhos = (de: string, ate: string): number =>
      de === ate ? 1 : PEDE[de].reduce((s: number, p: string) => s + caminhos(p, ate), 0);
    const abaixo = (p: string): string[] => [p, ...PEDE[p].flatMap(abaixo)];
    conferir(SEGURO, "o-codigo-dos-outros", [
      [1, (_, enunciado) => [`**${nome(caminhos("site-da-radio", enunciado.match(/`(\w+)`/)![1]!))} caminhos**`]],
      [
        2,
        () => {
          const sobram = new Set(PEDE["site-da-radio"].filter((p: string) => p !== "botao-de-som").flatMap(abaixo));
          return [`**${nome(sobram.size)} pacotes**`];
        },
      ],
    ]);
    conferir(SEGURO, "a-esteira-que-sabe-dizer-nao", [
      [
        2,
        () => {
          const fim = [...esteira(etapas.map((e: { nome: string }) => (e.nome === "chaves" ? { ...e, roda: () => true } : e))).values()];
          expect(new Set(fim)).toEqual(new Set(["ok"]));
          return [`**as ${nome(fim.length)} terminam com “ok”**`];
        },
      ],
    ]);
    conferir(SEGURO, "tudo-que-entra-passa-pela-mesa", [
      [
        2,
        () => {
          const { erros } = mesa({ nome: ["Lia"] }, "2026-12-26") as { erros: string[] };
          const campos = erros.map((e) => e.split(":")[0]);
          return [`**recusa, com ${nome(erros.length)} motivos**: ${campos.slice(0, -1).join(", ")} e ${campos.at(-1)}`];
        },
      ],
    ]);
  });

  it("IA para devs: o que o programa do capítulo responde", () => {
    const IA = "inteligencia-artificial-para-devs";
    const { vizinhos } = programa(IA, "aprender-com-exemplos", ["vizinhos"]);
    conferir(IA, "aprender-com-exemplos", [
      [
        5,
        (_, enunciado) => {
          const erros = enunciado.match(/−?\d+(?:,\d+)?/g)!.map((x) => Number(x.replace("−", "-").replace(",", ".")));
          expect(erros).toHaveLength(5);
          return [erros.reduce((s, e) => s + e, 0) === 0 ? "**zero, porque uns compensam os outros**" : "outra soma"];
        },
      ],
      [
        6,
        ([peso, quantos]) => {
          const votos: string[] = vizinhos({ peso, transp: 0 }, quantos, { peso: 100, transp: 2 });
          return [`**${votos[0]}, com ${nome(votos.filter((v) => v === votos[0]).length)} votos, e está errado**`];
        },
      ],
    ]);
    const { passar, borda } = programa(IA, "olhar-por-uma-janelinha", ["passar", "borda"]);
    conferir(IA, "olhar-por-uma-janelinha", [
      [
        6,
        ([valor]) => {
          const parede = Array.from({ length: 8 }, () => Array(8).fill(valor));
          return [
            passar(parede, borda)
              .flat()
              .every((x: number) => x === 0)
              ? "**zero, porque"
              : "outro valor",
          ];
        },
      ],
    ]);
    const { separar } = programa(IA, "texto-e-voz-viram-numeros", ["separar"]);
    const frase = (enunciado: string) => enunciado.match(/“(.+?)”/)![1]!;
    conferir(IA, "texto-e-voz-viram-numeros", [
      [
        1,
        (_, enunciado) => {
          const comPontos = frase(enunciado).match(/\p{L}+|\p{P}/gu)!;
          return [`**${nome(separar(frase(enunciado)).length)} no nosso, e ${nome(comPontos.length)} no outro**`];
        },
      ],
      [
        2,
        (_, enunciado) => {
          const p = separar(frase(enunciado));
          return [`**${nome(p.length)} pedaços: ${p.join(" e ")}**`];
        },
      ],
    ]);
  });

  it("programas de Big Data, IoT e Padrões", () => {
    conferir("big-data-em-python", "so-quando-pedirem", [
      [
        4,
        ([acoes]) => {
          let leituras = 0;
          const { Conjunto } = programa("big-data-em-python", "so-quando-pedirem", ["Conjunto"]);
          const novo = () =>
            new Conjunto(function* () {
              leituras++;
              yield 1;
            });
          const solto = novo();
          for (let i = 0; i < acoes!; i++) solto.contar();
          const sem = leituras;
          leituras = 0;
          const guardado = novo().guardar();
          for (let i = 0; i < acoes!; i++) guardado.contar();
          return [`**${nome(sem)} vezes, uma para cada ação**`, `Guardando, seria ${nomeF(leituras)}.`];
        },
      ],
    ]);
    conferir("cloud-iot-e-industria-em-python", "o-estado-combinado", [
      [
        2,
        (v) => {
          const pedidos = v.at(-1)!;
          const { Sombra } = programa("cloud-iot-e-industria-em-python", "o-estado-combinado", ["Sombra"]);
          const s = new Sombra();
          for (let alvo = 1; alvo <= pedidos; alvo++) s.pedir({ alvo });
          expect(s.falta().alvo).toBe(pedidos);
          const aplica = Object.keys(s.falta()).length;
          return [`**${nome(aplica)} só, o último pedido**`, `Os outros ${nome(pedidos - aplica)}`];
        },
      ],
    ]);
    const PADROES = "padroes-de-projeto-em-java";
    conferir(PADROES, "o-pedido-vira-objeto", [
      [
        2,
        () => {
          const { executar, desfazer, feitos, desfeitos } = programa(PADROES, "o-pedido-vira-objeto", [
            "executar",
            "desfazer",
            "feitos",
            "desfeitos",
          ]);
          feitos.length = desfeitos.length = 0; // o programa do capítulo já mexeu nas duas pilhas
          const acao = (texto: string) => ({ texto, fazer() {}, desfazer() {} });
          executar(acao("A"));
          executar(acao("B"));
          desfazer();
          executar(acao("C"));
          expect(desfeitos).toHaveLength(0);
          return [`**feitos: ${feitos.map((c: { texto: string }) => c.texto).join(" e ")}; desfeitos: nenhuma ação**`];
        },
      ],
    ]);
    conferir(PADROES, "um-de-cada-vez", [
      [
        2,
        () => {
          const { Brinquedo } = programa(PADROES, "um-de-cada-vez", ["Brinquedo"]);
          const b = new Brinquedo("carrinho");
          b.agir("quebrar");
          expect(b.estado).toBe("conserto");
          return [`\`['${b.pode().join("', '")}']\`, com as ${nomeF(b.pode().length)} ações**`];
        },
      ],
    ]);
  });
});

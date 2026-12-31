/* gabaritos-desenvolvimento-web-ads.test.ts — Desenvolvimento Web (ADS): as respostas em JavaScript rodam, e as contas saem do enunciado.
   O PHP das páginas não é executado aqui. */
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { conferir, exercicio, type Caso } from "./gabaritos";

const WEB = "desenvolvimento-web-ads";
const confere = (capitulo: string, casos: Caso[]) => conferir(WEB, capitulo, casos);

describe("Os gabaritos de Desenvolvimento Web (ADS)", () => {
  it("a lista: ordenar, tirar e marcar", () => {
    confere("a-lista-que-responde", [
      [
        1,
        (_, enunciado) => {
          const lista = JSON.parse(enunciado.match(/\[.*?\]/)![0]) as number[];
          return [`**sai ${[...lista].sort().join(", ")}**`, `que dá ${[...lista].sort((a, b) => a - b).join(", ")}`];
        },
      ],
      [
        2,
        ([avisos, tirou]) => {
          const lista = Array.from({ length: avisos! }, (_, i) => i);
          for (let i = 0; i < tirou!; i++) delete lista[i];
          return [`**${lista.length}, e não ${lista.filter(() => true).length}**`];
        },
      ],
    ]);
    const codigo = exercicio(WEB, "a-lista-que-responde", 4).resposta.match(/`(.+?)`/)![1]!;
    const avisos = [
      { id: 1, devolvido: false },
      { id: 2, devolvido: false },
    ];
    expect(JSON.stringify(vm.runInNewContext(codigo, { avisos }))).toBe('[{"id":1,"devolvido":true},{"id":2,"devolvido":false}]');
    expect(avisos[0]!.devolvido).toBe(false); // a antiga fica como estava
    const troca = exercicio(WEB, "a-lista-que-responde", 8).resposta.match(/`(const total.+?)`/)![1]!;
    const total = (chegouNovo: boolean) => vm.runInNewContext(`${troca} total`, { lidos: 4, chegouNovo });
    expect([total(true), total(false)]).toEqual([5, 4]);
  });

  it("colunas que cabem e a busca no endereço", () => {
    confere("a-pagina-do-mural", [
      [
        4,
        ([area, cartao, espaco, , rem]) => {
          const largura = (colunas: number) => (colunas * cartao! + (colunas - 1) * espaco!) * rem!;
          const cabem = [1, 2, 3, 4, 5, 6].filter((n) => largura(n) <= area!).at(-1)!;
          return [`**${{ 2: "duas", 3: "três", 4: "quatro" }[cabem]} colunas**`];
        },
      ],
    ]);
    confere("do-clique-a-resposta", [
      [
        4,
        (_, enunciado) => {
          const busca = enunciado.match(/“(.+?)”/)![1]!;
          const [campo, outro] = [...new URLSearchParams(`q=${busca}`)];
          return [`**só “${campo![1]}”: o “${outro![0]}” viraria outro campo**`, `\`${new URLSearchParams({ q: busca })}\``];
        },
      ],
    ]);
  });
});

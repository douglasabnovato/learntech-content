/* espelhos-a-mao.test.ts — a comparação entre a política e os termos da API e a cópia que o site guarda à mão. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { diferencas, ESPELHOS } from "../scripts/lib/espelhos-a-mao.mjs";

const CONTENT = path.resolve(__dirname, "../content");
type Texto = Parameters<typeof diferencas>[0];
const ler = (fonte: string) => JSON.parse(fs.readFileSync(path.join(CONTENT, fonte), "utf8")) as Texto;

describe("espelhos feitos à mão", () => {
  it("são a política e os termos", () => {
    expect(ESPELHOS.map((e) => e.fonte)).toEqual(["learn-tech/paginas/privacidade.json", "learn-tech/paginas/termos.json"]);
  });

  it.each(ESPELHOS.map((e) => [e.fonte] as const))("%s: igual passa, e cada mudança é acusada", (fonte) => {
    const api = ler(fonte);
    const mudado = (muda: (t: Texto) => void) => {
      const copia = structuredClone(api);
      muda(copia);
      return diferencas(api, copia);
    };
    expect(api.sections.length).toBeGreaterThanOrEqual(5);
    expect(mudado(() => {})).toEqual([]);
    expect(mudado((t) => (t.lastUpdated = "1º de janeiro de 2000"))).toEqual(["a data"]);
    for (const [i, { id }] of api.sections.entries()) {
      expect(mudado((t) => (t.sections[i]!.content[0] += " "))).toEqual([`a seção ${id}`]);
      expect(mudado((t) => (t.sections[i]!.title += "."))).toEqual([`a seção ${id}`]);
      expect(mudado((t) => t.sections.splice(i, 1))).toEqual([`a seção ${id}`]);
    }
    expect(mudado((t) => t.sections.reverse())).toEqual(["a ordem das seções"]);
    expect(mudado((t) => t.sections.push({ id: "nova", title: "Nova", content: [] }))).toEqual(["a seção nova"]);
  });
});

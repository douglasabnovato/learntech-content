/* espelhos-a-mao.mjs — textos legais que o learn-tech guarda à mão, para quando a API não responde. O gerador de cópias não os
   escreve; ele só acusa a diferença, para o site nunca prometer uma coisa e a API, outra. */
import { isDeepStrictEqual } from "node:util";

export const ESPELHOS = [
  { site: "learn-tech", arquivo: "src/constants/privacyData.js", fonte: "learn-tech/paginas/privacidade.json" },
  { site: "learn-tech", arquivo: "src/constants/termsData.js", fonte: "learn-tech/paginas/termos.json" },
];

/* O que difere entre o texto da API e o do site: a data, o id de cada seção mudada, faltando ou sobrando, ou a ordem. */
export function diferencas(api, site) {
  const achadas = [];
  if (api.lastUpdated !== site.lastUpdated) achadas.push("a data");
  const [a, s] = [api.sections, site.sections ?? []].map((lista) => new Map(lista.map((x) => [x.id, x])));
  for (const id of new Set([...a.keys(), ...s.keys()])) if (!isDeepStrictEqual(a.get(id), s.get(id))) achadas.push(`a seção ${id}`);
  if (!achadas.length && !isDeepStrictEqual(api.sections, site.sections)) achadas.push("a ordem das seções");
  return achadas;
}

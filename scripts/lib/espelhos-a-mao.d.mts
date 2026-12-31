interface Texto {
  lastUpdated: string;
  sections: { id: string; title: string; content: string[] }[];
}
export const ESPELHOS: { site: string; arquivo: string; fonte: string }[];
export function diferencas(api: Texto, site: Texto): string[];

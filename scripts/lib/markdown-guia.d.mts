/* markdown-guia.d.mts — tipos do conversor, para os testes em TypeScript. */
export function escapar(s: string): string;
export function slugDe(s: string): string;
export function semIdioma(s: string): string;
export function semMarca(s: string): string;
export function linha(texto: string): string;
export function paraHtml(
  md: string,
  opcoes?: { titulo?: (nivel: number, texto: string) => { tag: string; id: string } | null; respostas?: boolean; modelos?: boolean },
): string;
export function textoDe(html: string): string;

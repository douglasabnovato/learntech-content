/* biblioteca.d.mts — tipos do gerador da Biblioteca, para os testes em TypeScript. */
export interface MetaDoTexto {
  slug: string;
  nome: string;
  resumo: string;
  atualizadoEm?: string;
}
export interface Texto extends MetaDoTexto {
  titulo: string;
  corpo: string;
  titulos: { id: string; texto: string; n: number }[];
  respostas: number;
  minutos: number;
  tema: string;
  atualizadoEm: string;
}
export interface Biblioteca {
  titulo: string;
  resumo: string;
  atualizadoEm: string;
  temas: { nome: string; id: string; textos: Texto[] }[];
  textos: Texto[];
}
export const BASE: string;
export function montarTexto(meta: MetaDoTexto, md: string): Omit<Texto, "tema" | "atualizadoEm">;
export function carregarBiblioteca(content: string): Biblioteca | null;
export function paginasDaBiblioteca(b: Biblioteca | null, menu: { path: string; name: string }[]): { arquivo: string; texto: string }[];
export function resumoDaBiblioteca(b: Biblioteca): {
  titulo: string;
  resumo: string;
  caminho: string;
  total: number;
  temas: { nome: string; caminho: string }[];
};
export function enderecosDaBiblioteca(b: Biblioteca): string[];

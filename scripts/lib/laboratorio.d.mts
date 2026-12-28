/* laboratorio.d.mts — tipos do gerador do Laboratório, para os testes em TypeScript. */
export interface Pagina {
  titulo: string;
  descricao: string;
  estilos: string;
  main: string;
  scripts: string;
  motores: string[];
}
export interface Demonstracao {
  slug: string;
  nome: string;
  resumo: string;
  motor: string;
  /* O capítulo de que a demonstração faz parte, se houver. */
  texto?: { nome: string; caminho: string };
  tema: string;
  pagina: Pagina;
  arquivos: { nome: string; texto: string }[];
  cenas: { nome: string; titulo: string; passos: number }[];
}
export interface Laboratorio {
  titulo: string;
  resumo: string;
  atualizadoEm: string;
  temas: { nome: string; id: string; demonstracoes: Demonstracao[] }[];
  demonstracoes: Demonstracao[];
}
export const BASE: string;
export function scriptsDe(html: string, slug: string, arquivos: string[]): string[];
export function lerPagina(html: string, slug: string, arquivos: string[]): Pagina;
export function carregarLaboratorio(content: string): Laboratorio | null;
export function paginasDoLaboratorio(l: Laboratorio | null, menu: { path: string; name: string }[]): { arquivo: string; texto: string }[];
export function resumoDoLaboratorio(l: Laboratorio): { titulo: string; resumo: string; caminho: string; total: number };
export function enderecosDoLaboratorio(l: Laboratorio): string[];

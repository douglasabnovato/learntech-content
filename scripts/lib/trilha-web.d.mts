/* trilha-web.d.mts — tipos do gerador da trilha "Fundamentos da web", para os testes em TypeScript. */
import type { Guia } from "./guias.mjs";
export interface Demonstracao {
  titulo: string;
  descricao: string;
  estilos: string;
  main: string;
  scripts: string;
}
export interface Aula extends Omit<Guia, "arquivos"> {
  nome: string;
  resumo: string;
  demonstracao: Demonstracao;
  arquivos: { nome: string; texto: string }[];
}
export interface Trilha {
  titulo: string;
  resumo: string;
  atualizadoEm: string;
  minutos: number;
  aulas: Aula[];
  comum: { nome: string; texto: string }[];
}
export const BASE: string;
export function um(html: string, padrao: RegExp, nome: string): string;
export function carregarTrilha(content: string): Trilha | null;
export function lerDemonstracao(html: string, slug: string): Demonstracao;
export function paginasDaTrilha(trilha: Trilha | null, menu: { path: string; name: string }[]): { arquivo: string; texto: string }[];
export function resumoDaTrilha(trilha: Trilha): {
  titulo: string;
  resumo: string;
  tempo: string;
  caminho: string;
  aulas: { nome: string; caminho: string }[];
};
export function enderecosDaTrilha(trilha: Trilha): string[];

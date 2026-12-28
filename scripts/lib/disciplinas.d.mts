/* disciplinas.d.mts — tipos do gerador das disciplinas, para os testes em TypeScript. */
import type { Guia } from "./guias.d.mts";
export interface Programa {
  nome: string;
  texto: string;
}
export interface MetaDoCapitulo {
  slug: string;
  nome: string;
  resumo: string;
  atualizadoEm?: string;
  exemplos?: string[];
  /** De 1 a 3 linhas de Markdown no alto da página do capítulo, para o que não pode esperar a leitura. */
  aviso?: string[];
}
export interface Capitulo extends Omit<Guia, "resumo"> {
  nome: string;
  resumo: string;
  aviso?: string[];
  respostas: number;
  citados: string[];
  /** A parte que cita os programas, onde ficam o aviso e os links. */
  citadosEm?: string;
  programas: Programa[];
}
export interface Disciplina {
  slug: string;
  nome: string;
  resumo: string;
  origem: string;
  capitulos: Capitulo[];
  minutos: number;
  respostas: number;
}
export interface Disciplinas {
  titulo: string;
  resumo: string;
  atualizadoEm: string;
  disciplinas: Disciplina[];
}
export const BASE: string;
export function montarCapitulo(
  meta: MetaDoCapitulo,
  atualizadoEm: string,
  ler: (arquivo: string) => string,
  programas?: Programa[],
): Capitulo;
export function carregarDisciplinas(content: string): Disciplinas | null;
export function paginasDasDisciplinas(l: Disciplinas | null, menu: { path: string; name: string }[]): { arquivo: string; texto: string }[];
export function resumoDasDisciplinas(l: Disciplinas): {
  titulo: string;
  resumo: string;
  caminho: string;
  disciplinas: { nome: string; resumo: string; caminho: string; capitulos: number; exercicios: number }[];
};
export function enderecosDasDisciplinas(l: Disciplinas): string[];

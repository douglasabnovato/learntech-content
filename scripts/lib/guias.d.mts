/* guias.d.mts — tipos do gerador das páginas dos guias, para os testes em TypeScript. */
export interface MetaDoGuia {
  slug: string;
  categoria?: string;
  resumo?: string;
  partes: { arquivo: string; rotulo: string }[];
  atualizadoEm: string;
  niveisSeguidos?: boolean;
}
export interface Guia extends MetaDoGuia {
  titulo: string;
  arquivos: string[];
  minutos: number;
  secoes: { id: string; titulo: string; texto: string }[];
  partes: {
    arquivo: string;
    id: string;
    rotulo: string;
    corpo: string;
    respostas: number;
    titulos: { id: string; texto: string; n: number }[];
  }[];
}
export const URL_GUIAS: string;
export function montarGuia(meta: MetaDoGuia, lerParte: (arquivo: string) => string): Guia;
export function carregarGuias(content: string): Guia[];
export function paginasDosGuias(guias: Guia[], molde: string): { arquivo: string; texto: string }[];

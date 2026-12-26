// O que vale para as cenas de todas as aulas.
import assert from "node:assert/strict";
import "../../../content/learn-tech/fundamentos-da-web/comum/cenas.js";

export function conferirCenas({ nomes, rodar }) {
  assert.ok(nomes.length > 0);
  const titulos = nomes.map((nome) => rodar(nome).titulo);
  assert.equal(new Set(titulos).size, titulos.length, "título repetido");
  for (const nome of nomes) {
    const { titulo, codigo, fotos } = rodar(nome);
    assert.ok(fotos.length >= 3, `${nome}: poucos passos`);
    assert.equal(titulo.startsWith("Erro: "), fotos.some((f) => f.falha), `${nome}: título e falha`);
    fotos.forEach((foto, i) => {
      const onde = `${nome}, passo ${i + 1}`;
      assert.ok(codigo[foto.linha]?.trim(), `${onde}: linha`);
      assert.match(foto.texto, /[.?!]$/, onde);
      if (foto.falha) assert.doesNotMatch(foto.falha, /\.$/, onde);
      if (i === 0) return;
      const { linha, texto, falha, ...resto } = foto;
      const antes = fotos[i - 1];
      assert.ok(foto.texto !== antes.texto, `${onde}: texto repetido`);
      const mexeu = linha !== antes.linha || falha !== antes.falha || JSON.stringify(resto) !== JSON.stringify({ paineis: antes.paineis, saida: antes.saida });
      assert.ok(mexeu, `${onde}: nada muda na página`);
    });
  }
}

// Os valores de um painel no último passo.
export const fim = (laboratorio, nome) => {
  const foto = laboratorio.rodar(nome).fotos.at(-1);
  return { ...Object.fromEntries(foto.paineis.map((p) => [p.nome, Object.fromEntries(p.itens.map((i) => [i.chave, i.valor]))])), saida: foto.saida };
};

export function sorteio(semente) {
  if (!(semente % 2147483647 > 0)) throw new Error("a semente precisa ser maior que zero");
  let x = semente;
  return (ate) => (x = (x * 48271) % 2147483647) % ate;
}

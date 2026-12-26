# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Descobrir qual mudança quebrou o site
A busca binária está dentro do Git. Diga uma versão boa e a atual, ruim. O Git escolhe a do meio, você testa e responde:
```bash
git bisect start
git bisect bad
git bisect good v1.0
git bisect reset
```
Depois de cada teste, escreva `git bisect good` ou `git bisect bad`. Mil versões se resolvem em cerca de dez testes. Termine com o `reset`.

## 2. Conferir um número digitado
O último algarismo de um código de barras EAN-13 confere os outros:
```js
function eanValido(codigo) {
  if (!/^\d{13}$/.test(codigo)) return false;
  const soma = [...codigo].reduce((s, d, i) => s + Number(d) * (i % 2 ? 3 : 1), 0);
  return soma % 10 === 0;
}
```
Um algarismo errado sempre aparece. É a mesma ideia da paridade: percebe, mas não corrige.

## 3. Deixar uma página rápida
Procurar numa lista dentro de um laço é O(n²). Com um `Map`, vira O(n):
```js
function juntar(pedidos, clientes) {
  const porId = new Map(clientes.map((c) => [c.id, c]));
  return pedidos.map((p) => ({ ...p, cliente: porId.get(p.clienteId)?.nome ?? "desconhecido" }));
}
```

# Fontes
| Assunto | Fonte |
|---|---|
| Pensamento computacional | [Center for Computational Thinking](https://www.cs.cmu.edu/~CompThink/) |
| Notação O | [NIST DADS, big-O](https://xlinux.nist.gov/dads/HTML/bigOnotation.html) |
| Busca binária | [NIST DADS, binary search](https://xlinux.nist.gov/dads/HTML/binarySearch.html) |
| Bolha e intercalação | [bubble sort](https://xlinux.nist.gov/dads/HTML/bubblesort.html) e [merge sort](https://xlinux.nist.gov/dads/HTML/mergesort.html) |
| `sort` do JavaScript | [MDN, Array.prototype.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) |
| Algoritmos genéticos | [Wikipedia, Genetic algorithm](https://en.wikipedia.org/wiki/Genetic_algorithm) |
| Hamming | [Wikipedia, Hamming(7,4)](https://en.wikipedia.org/wiki/Hamming(7,4)) e [NIST DADS, Hamming distance](https://xlinux.nist.gov/dads/HTML/HammingDistance.html) |
| Câmera e projeção | [gluLookAt](https://registry.khronos.org/OpenGL-Refpages/gl2.1/xhtml/gluLookAt.xml) e [gluPerspective](https://registry.khronos.org/OpenGL-Refpages/gl2.1/xhtml/gluPerspective.xml) |
| O que ficou antigo no OpenGL | [OpenGL 3.1, apêndice E](https://registry.khronos.org/OpenGL/specs/gl/glspec31.pdf) |
| Perspectiva no CSS | [MDN, perspective()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/perspective) |
| Injeção de SQL | [OWASP, SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) |
| Segurança no dia a dia | [Cartilha do CERT.br](https://cartilha.cert.br/) |
| Senhas | [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html) |
| Tamanho das chaves | [NIST SP 800-131A](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar2.pdf) |
| O fim previsto do RSA | [NIST IR 8547, rascunho](https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8547.ipd.pdf) |
| Quanto custou quebrar 768 bits | [Factorization of a 768-bit RSA modulus](https://eprint.iacr.org/2010/006) |
| Código da Apollo | [Virtual AGC](https://www.ibiblio.org/apollo/) |

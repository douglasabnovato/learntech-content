/* c-simples.test.ts — o ajudante que roda o C das páginas faz as contas como o C, e recusa o que não conhece. */
import { describe, expect, it } from "vitest";
import { rodarC } from "./c-simples";

const conta = (c: string) => rodarC(`int a = 3, b = 5, c = 2;\nprintf("%d", ${c});`);

describe("O C simples dos testes", () => {
  it.each([
    ["a * b / c", 7],
    ["b / c * a", 6],
    ["17 % 7 / c", 1],
    ["100 / 7 / c", 7],
    ["a + b / c", 5],
    ["(a + b) / a", 2],
    ["(a - 10) / c", -3],
    ["(a - 10) % c", -1],
    ["b % a", 2],
  ])("%s dá %i", (c, valor) => expect(conta(c)).toBe(String(valor)));

  it("textos: junta, copia e mede", () => {
    expect(rodarC('char s[20] = "guarda-";\nstrcat(s, "chuva");\nprintf("%s %d", s, (int) strlen(s));')).toBe("guarda-chuva 12");
  });

  it("recusa ficha, número quebrado, leitura e ponteiro", () => {
    for (const c of ["struct x { int a; };", "double x = 1.5;", 'scanf("%d", &x);', "int *p = &x;"]) expect(rodarC(c)).toBeNull();
  });

  it("recusa a divisão que não sabe cortar", () => {
    for (const c of ["b/c", "a*b/c", "b /c", "(a / c) / b"]) expect(conta(c), c).toBeNull();
    expect(rodarC('int x = 5;\nx /= 2;\nprintf("%d", x);')).toBeNull();
    expect(rodarC('int x = 5; // metade: 5/2\nprintf("5/2 e %d", x / 2);')).toBe("5/2 e 2");
  });
});

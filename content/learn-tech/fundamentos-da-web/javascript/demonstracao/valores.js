// Mostra um valor de JavaScript como o console mostraria, em português onde dá.
globalThis.Valores = (() => {
  function mostrar(v, dentro = false, pais = []) {
    if (typeof v === "string") return dentro ? JSON.stringify(v) : v;
    if (Object.is(v, -0)) return "-0";
    if (typeof v === "bigint") return `${v}n`;
    if (typeof v === "function") return `[função ${v.name || "sem nome"}]`;
    if (v === null || typeof v !== "object") return String(v);
    if (v instanceof Error) return `${v.name}: ${v.message}`;
    if (pais.includes(v)) return "[ele mesmo]";
    const abaixo = (x) => mostrar(x, true, [...pais, v]);
    if (Array.isArray(v)) return `[${Array.from(v, abaixo).join(", ")}]`;
    if (v instanceof Promise) return "[promessa]";
    if (v instanceof Date) return Number.isNaN(v.getTime()) ? "data inválida" : v.toISOString();
    if (v instanceof Map) return `Map {${[...v].map(([k, x]) => `${abaixo(k)} => ${abaixo(x)}`).join(", ")}}`;
    if (v instanceof Set) return `Set {${[...v].map(abaixo).join(", ")}}`;
    const itens = Object.entries(v).map(([k, x]) => `${/^[\p{L}_$][\p{L}\p{N}_$]*$/u.test(k) ? k : JSON.stringify(k)}: ${abaixo(x)}`);
    return itens.length ? `{ ${itens.join(", ")} }` : "{}";
  }

  // Os valores da comparação, como se escrevem no código.
  const LISTA = { '"5"': "5", 5: 5, '"0"': "0", 0: 0, '""': "", '" "': " ", '"false"': "false", false: false, true: true, null: null, undefined: undefined, NaN: NaN, "[]": [], "{}": {} };

  function comparar(a, b) {
    // [] === [] é falso: são duas listas. Por isso o segundo lado ganha uma cópia.
    const [x, y] = [LISTA[a], LISTA[b]].map((v) => (v && typeof v === "object" ? structuredClone(v) : v));
    // eslint-disable-next-line eqeqeq -- comparar os dois sinais é o assunto da aula
    return { frouxa: x == y, estrita: x === y };
  }
  return { mostrar, LISTA, comparar };
})();

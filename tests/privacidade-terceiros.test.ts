import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type Secao = { id: string; title: string; content: string[] };
const { sections } = JSON.parse(readFileSync("content/learn-tech/paginas/privacidade.json", "utf8")) as { sections: Secao[] };
const texto = (id: string) => sections.find((s) => s.id === id)!.content.join("\n");

/* Cada serviço de outra empresa, com os sites em que a medição de 31/12/2026 o encontrou (docs/PRIVACIDADE.md). */
const SITES = ["learn-tech", "bootcamps", "career", "tools"];
const SERVICOS: [string, string[]][] = [
  ["a Vercel entrega", ["learn-tech", "bootcamps"]],
  ["GitHub Pages", ["career", "tools"]],
  ["A Cloudflare entrega", ["quatro sites"]],
  ["Google Fonts", ["career", "tools"]],
  ["Vercel Speed Insights", ["bootcamps"]],
  ["YouTube", ["quatro sites"]],
  ["o Google entrega o ícone", ["career", "tools"]],
  ["unpkg", ["career"]],
  ["Pixabay", ["learn-tech", "bootcamps"]],
  ["a Luma entrega", ["bootcamps"]],
];

describe("política de privacidade: serviços de outras empresas", () => {
  it.each(SERVICOS)("a seção 8 cita %s e os sites em que aparece", (nome, sites) => {
    const trecho = texto("servicos-de-terceiros")
      .split(/[.;\n]|, e (?=o GitHub)/)
      .find((f) => f.includes(nome));
    expect(trecho, nome).toBeDefined();
    const citados = [...SITES, "quatro sites"].filter((s) => trecho!.includes(s));
    expect(citados, "nem site a menos, nem a mais").toEqual(sites);
  });

  it("as frases que dizem o que não acontece, e os prazos, são as que foram lidas ou medidas", () => {
    const [cookies, servicos] = [texto("cookies"), texto("servicos-de-terceiros")];
    for (const frase of [
      "Algumas imagens do learn-tech e do bootcamps vêm dos servidores do Pixabay e da Luma.",
      "um cookie técnico chamado __cf_bm, que serve para separar pessoas de robôs e vence depois de 30 minutos sem uso.",
      "é a de velocidade das páginas, no bootcamps",
    ])
      expect(cookies).toContain(frase);
    for (const frase of [
      "só para limitar envios repetidos, e não o grava no banco de dados.",
      "A Cloudflare guarda, por até 7 dias, um registro técnico desse envio",
      "pode ter o seu IP e o navegador usado, mas não o nome, o e-mail nem a mensagem.",
      "não grava cookies e que não usa esses dados para montar perfis nem para propaganda direcionada.",
      "não ficam ligados à sua identidade nem ao seu IP",
      "abre no modo de privacidade aprimorada do YouTube",
      "o YouTube guarda dados dele no seu navegador.",
    ])
      expect(servicos).toContain(frase);
  });

  it("a exclusão diz o que apaga e o que só vence com o tempo", () => {
    /* D1 Time Travel, lido na documentação da Cloudflare em 31/12/2026: 7 dias no plano gratuito, 30 no pago. */
    expect(texto("direitos")).toContain(
      "A exclusão apaga os acessos registrados com esse e-mail nos quatro sites e as mensagens enviadas com ele. Os registros técnicos da seção 8 vencem sozinhos, em até 7 dias. O histórico que a Cloudflare guarda para restaurar o banco também vence sozinho, em até 30 dias.",
    );
  });

  it("a frase do registro da Cloudflare vale enquanto a configuração da API guardar as chamadas", () => {
    const config = readFileSync("wrangler.jsonc", "utf8");
    expect(config).toMatch(/"observability": \{ "enabled": true \}/);
    expect(config).not.toMatch(/invocation_logs/);
  });

  it("não diz que ninguém recebe o IP nem que nada vai a terceiros", () => {
    const tudo = sections.flatMap((s) => s.content).join("\n");
    expect(tudo).not.toMatch(/Não coletamos IP/);
    expect(tudo).not.toMatch(/não são compartilhados com terceiros/);
    expect(texto("dados-coletados")).toMatch(/No nosso banco de dados não guardamos IP/);
    expect(texto("servicos-de-terceiros")).toMatch(/recebe o endereço IP/);
  });

  it("os títulos seguem a ordem e toda seção citada é a dos serviços", () => {
    sections.forEach((s, i) => expect(s.title.startsWith(`${i + 1}. `), s.title).toBe(true));
    const numero = sections.findIndex((s) => s.id === "servicos-de-terceiros") + 1;
    const citadas = sections.flatMap((s) => s.content.flatMap((p) => [...p.matchAll(/seção (\d+)/g)].map((m) => Number(m[1]))));
    expect(citadas.length).toBeGreaterThanOrEqual(3);
    for (const n of citadas) expect(n).toBe(numero);
  });
});

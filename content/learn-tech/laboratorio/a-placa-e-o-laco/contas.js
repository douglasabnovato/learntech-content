// A espera que deixa a placa surda e o cão de guarda. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ABRE = 1300;
  const FECHA = 1700;
  const ms = (t) => (t === null ? "não viu" : `${t.toLocaleString("pt-BR").replace(/^(\d)(\d{3})$/, "$1.$2")} ms`);
  const luz = (titulo, codigo, instantes, fim) => ({
    titulo,
    codigo,
    rodar(foto) {
      let [acesa, trocas, viu] = [false, 0, null];
      const ver = (linha, texto, t, placa, mudou = "") => foto(linha, texto, [
        { nome: "A luz", itens: [item(acesa ? "acesa" : "apagada", `${trocas} ${trocas === 1 ? "troca" : "trocas"}`, mudou === "luz" ? "atual" : "")] },
        { nome: "A porta", itens: [item(t >= ABRE && t < FECHA ? "aberta" : "fechada", ms(t), mudou === "porta" ? "atual" : "")] },
        { nome: "A placa", itens: [item(placa[0], placa[1], placa[2] ?? "")] },
      ], [conta("Trocas da luz", trocas), conta("Viu a porta em", ms(viu))]);
      ver(0, "A porta vai abrir em 1.300 milissegundos e fechar em 1.700. Será que a placa vê?", 0, ["ligada", "no começo"]);
      for (const passo of instantes) {
        if (passo.troca) { acesa = !acesa; trocas++; }
        if (passo.ve) viu = passo.t;
        ver(passo.linha, passo.texto, passo.t, passo.placa, passo.mudou);
      }
      ver(fim.linha, fim.texto, fim.t, fim.placa);
    },
  });
  const surda = ["esperando", "não lê nada", "marcado"];
  const volta = ["dando voltas", "lê a porta"];
  const cao = (titulo, sozinho) => ({
    titulo,
    codigo: sozinho ? ["relógio à parte: estou vivo", "o cão conta o silêncio", "passou do limite: reinicia"] : ["o laço avisa: estou vivo", "o cão conta o silêncio", "passou do limite: reinicia"],
    rodar(foto) {
      let [voltas, silencio, reinicios] = [19, 0, 0];
      const ver = (linha, texto, t, laco, estado = "") => foto(linha, texto, [
        { nome: "O laço principal", itens: [item(laco, `segundo ${t}`, estado)] },
        { nome: "Segundos de silêncio, até 5", itens: Array.from({ length: silencio }, (_, k) => item(`${k + 1}`, "sem aviso", k === silencio - 1 ? "atual" : "marcado")) },
      ], [conta("Voltas do laço", voltas), conta("Reinícios", reinicios)]);
      ver(0, "Dezenove segundos, dezenove voltas. No segundo 20, o programa vai travar.", 19, "rodando");
      if (sozinho) {
        ver(0, "O laço travou. Mas o aviso sai de outro relógio, que continua dizendo: estou vivo.", 20, "travado", "marcado");
        ver(1, "Cinco segundos depois, o cão não ouviu silêncio nenhum.", 25, "travado", "marcado");
        ver(1, "Um minuto, e a placa segue travada. O aviso tem de sair do laço que faz o trabalho.", 60, "travado", "marcado");
        return;
      }
      for (let t = 20; t <= 23; t++) { silencio++; ver(1, t === 20 ? "O laço travou, e o aviso não veio. O cão começa a contar." : `${["Dois", "Três", "Quatro"][silencio - 2]} segundos sem aviso.`, t, "travado", "marcado"); }
      silencio = 0; reinicios++;
      ver(2, "Cinco segundos sem aviso: o cão reinicia a placa, sem ninguém subir na escada.", 24, "reiniciando", "atual");
      voltas++;
      ver(0, "O laço voltou a dar voltas. O defeito continua lá: conte os reinícios e mande esse número.", 25, "rodando", "atual");
      voltas = 55;
      ver(0, "Em um minuto, 55 voltas. Sem o cão de guarda, seriam 19.", 60, "rodando");
    },
  });
  return motor({
    espera: luz("Com espera", ["olha a porta", "troca a luz", "espera um segundo inteiro"], [
      { t: 0, linha: 1, troca: true, mudou: "luz", placa: volta, texto: "Olhou a porta: fechada. Trocou a luz." },
      { t: 1000, linha: 1, troca: true, mudou: "luz", placa: volta, texto: "Esperou um segundo, olhou a porta, fechada, e trocou a luz de novo." },
      { t: 1300, linha: 2, mudou: "porta", placa: surda, texto: "A porta abriu. A placa está no meio da espera e não lê nada." },
      { t: 1700, linha: 2, mudou: "porta", placa: surda, texto: "A porta fechou. A espera ainda não terminou." },
      { t: 2000, linha: 1, troca: true, mudou: "luz", placa: volta, texto: "A espera acabou. A placa olha a porta: fechada. Para ela, nada aconteceu." },
    ], { t: 2000, linha: 2, placa: surda, texto: "A luz piscou direito, e a porta passou despercebida. O defeito está na espera." }),
    pergunta: luz("Já passou um segundo?", ["olha a porta", "já passou um segundo?", "se passou, troca a luz"], [
      { t: 0, linha: 2, troca: true, mudou: "luz", placa: volta, texto: "Olhou a porta e trocou a luz. Em vez de esperar, dá outra volta." },
      { t: 1, linha: 1, placa: volta, texto: "Já passou um segundo? Ainda não. Então olha a porta outra vez, e outra." },
      { t: 1000, linha: 2, troca: true, mudou: "luz", placa: volta, texto: "Agora passou: troca a luz e segue dando voltas." },
      { t: 1300, linha: 0, ve: true, mudou: "porta", placa: volta, texto: "A porta abriu, e a placa viu no mesmo milissegundo." },
      { t: 1700, linha: 0, mudou: "porta", placa: volta, texto: "A porta fechou. A placa viu isso também." },
      { t: 2000, linha: 2, troca: true, mudou: "luz", placa: volta, texto: "Passou mais um segundo: troca a luz." },
    ], { t: 2000, linha: 0, placa: volta, texto: "As mesmas três trocas de luz, e desta vez a porta foi vista." }),
    cao: cao("O cão de guarda", false),
    engano: cao("O aviso no lugar errado", true),
  });
})();

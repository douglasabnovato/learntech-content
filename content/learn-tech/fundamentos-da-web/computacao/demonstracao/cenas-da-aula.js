// As cenas da aula: Computação. As contas vêm de algoritmos.js.
globalThis.Laboratorio = Cenas((() => {
  const roteiro = (titulo, codigo, passos) => ({
    titulo,
    codigo,
    rodar(m, foto) {
      for (const [linha, paineis, dito, falha] of passos) {
        m.paineis = paineis;
        foto(linha, dito, falha ? { falha } : {});
      }
    },
  });

  return {
    pilares: roteiro("Do problema ao programa", ["Problema: quanto vou gastar no mercado?", "1. Decompor: achar cada preço, multiplicar, somar", "2. Achar o padrão: todo item é preço vezes quantidade", "3. Abstrair: marca e cor não mudam a conta", "4. Escrever o algoritmo", "total = 0; para cada item: total = total + preço * quantidade"], [
      [0, { Problema: { tamanho: "grande e vago" } }, "Ninguém programa isto direto. Primeiro, pense."],
      [1, { Problema: { partes: "achar, multiplicar, somar" } }, "Quebre em partes que você sabe resolver."],
      [2, { Problema: { partes: "achar, multiplicar, somar" }, Padrão: { "cada item": "preço vezes quantidade" } }, "Pão e leite são a mesma conta. Uma regra serve para todos."],
      [3, { Item: { preço: "importa", quantidade: "importa", marca: "não importa" } }, "Fique só com o que muda a resposta."],
      [5, { Algoritmo: { entra: "lista de itens", sai: "total" } }, "Agora são passos claros, que terminam. Qualquer linguagem consegue escrever."],
    ]),
    troca: {
      titulo: "Trocar dois valores",
      codigo: ["a := 3; b := 8;", "aux := a;", "a := b;", "b := aux;"],
      rodar(m, foto) {
        const v = (m.paineis.Variáveis = { a: 3, b: 8 });
        foto(0, "Queremos trocar os dois. Se escrevermos a := b direto, o 3 se perde.");
        v.aux = v.a;
        foto(1, "Guarde uma cópia do 3.", { olha: ["Variáveis.a"] });
        v.a = v.b;
        foto(2, "Agora a pode receber o 8.", { olha: ["Variáveis.b"] });
        v.b = v.aux;
        foto(3, "E b recebe o 3 guardado. Esta troca está dentro de toda ordenação.", { olha: ["Variáveis.aux"] });
      },
    },
    maior: {
      titulo: "O maior e o menor",
      codigo: ["maior := valor; menor := valor;", "while valor <> 0 do begin", "  if valor > maior then maior := valor", "  else if valor < menor then menor := valor;", "  readln(valor);", "end;"],
      rodar(m, foto) {
        const v = (m.paineis.Variáveis = { valor: 5, maior: 5, menor: 5 });
        foto(0, "O primeiro número é, por enquanto, o maior e o menor.");
        for (const n of [9, 2]) {
          v.valor = n;
          foto(4, `Chegou o ${n}.`);
          const qual = n > v.maior ? "maior" : "menor";
          v[qual] = n;
          foto(qual === "maior" ? 2 : 3, `${n} passa a ser o ${qual}.`, { olha: ["Variáveis.valor"] });
        }
        v.valor = 0;
        foto(1, "O zero avisa que acabou. Ele não entra na conta.");
      },
    },
    triangulo: roteiro("Erro: a pergunta na ordem errada", ["if (a = b) or (b = c) or (a = c) then writeln('ISÓSCELES')", "else if (a = b) and (b = c) then writeln('EQUILÁTERO')", "else writeln('QUALQUER');"], [
      [0, { Lados: { a: 3, b: 3, c: 3 } }, "Um triângulo com três lados iguais. A primeira pergunta: há dois lados iguais?"],
      [0, { Lados: { a: 3, b: 3, c: 3 }, Saída: { texto: "ISÓSCELES" } }, "Sim, há. O programa responde e para. A segunda pergunta nunca é feita.", "o caso mais específico precisa vir primeiro"],
      [1, { Lados: { a: 3, b: 3, c: 3 }, Saída: { texto: "EQUILÁTERO" } }, "Com esta pergunta no começo, a resposta fica certa."],
    ]),
    bolha: {
      titulo: "Ordenar pela bolha",
      codigo: ["for j := 1 to fim - 1 do", "  if vet[j] > vet[j+1] then", "    trocar vet[j] com vet[j+1];", "fim := última posição trocada;"],
      rodar(m, foto) {
        const v = [7, 3, 9, 1];
        const mostrar = () => (m.paineis.Vetor = Object.fromEntries(v.map((x, i) => [`vet ${i + 1}`, x])));
        mostrar();
        m.paineis.Conta = { trocas: 0 };
        foto(0, "Quatro números fora de ordem. Vamos comparar os vizinhos.");
        for (let fim = v.length; fim > 1; ) {
          let ultima = 0;
          for (let j = 0; j < fim - 1; j++) {
            const [a, b] = [v[j], v[j + 1]];
            if (a > b) {
              [v[j], v[j + 1]] = [b, a];
              ultima = j + 1;
              mostrar();
              m.paineis.Conta.trocas++;
              foto(2, `${a} é maior que ${b}: trocam.`);
            } else foto(1, `${a} e ${b} já estão em ordem.`, { olha: [`Vetor.vet ${j + 1}`, `Vetor.vet ${j + 2}`] });
          }
          fim = ultima;
          foto(3, fim > 1 ? `Depois da posição ${fim}, está tudo no lugar. A próxima volta é mais curta.` : "Pronto. O maior de cada volta sobe até o fim, como uma bolha.");
        }
      },
    },
    binaria: {
      titulo: "Procurar pela metade",
      codigo: ["meio := (comeco + fim) div 2;", "if k < A[meio] then fim := meio - 1", "else comeco := meio + 1;", "até A[meio] = k"],
      rodar(m, foto) {
        const lista = Array.from({ length: 128 }, (_, i) => i + 4);
        const { passos, comparacoes } = Algoritmos.binaria(lista, 50);
        m.paineis.Procura = { k: 50, "posições que restam": 128 };
        foto(0, "Procuramos o 50 numa lista de 128 números, já em ordem.");
        passos.forEach(([de, meio, ate], i) => {
          m.paineis.Meio = { posição: meio + 1, valor: lista[meio] };
          const achou = lista[meio] === 50;
          m.paineis.Procura["posições que restam"] = achou ? 1 : passos[i + 1][2] - passos[i + 1][0] + 1;
          foto(achou ? 3 : lista[meio] > 50 ? 1 : 2, achou ? `Achou em ${comparacoes} comparações. Uma a uma, seriam ${Algoritmos.sequencial(lista, 50).comparacoes}.` : `O do meio é ${lista[meio]}. O 50 só pode estar ${lista[meio] > 50 ? "antes" : "depois"}, e metade some.`);
        });
      },
    },
    custo: roteiro("Um laço dentro do outro", ["para i de 1 até n", "  para j de 1 até n", "    um passo"], [
      [0, { Passos: { "n = 10": 10 } }, "Um laço só: dobrar n dobra o trabalho. Chamamos de O(n)."],
      [2, { Passos: { "n = 10": 100 } }, "Com outro laço dentro, são 10 vezes 10. É O(n²)."],
      [2, { Passos: { "n = 10": 100, "n = 20": 400 } }, "Dobrar n multiplica por quatro."],
      [2, { Passos: { "n = 10": 100, "n = 20": 400, "n = 1000": 1000000 } }, "Com mil itens, um milhão de passos. O computador mais rápido só adia o problema."],
    ]),
    matriz: {
      titulo: "Somar uma matriz",
      codigo: ["for i := 1 to 2 do", "  for j := 1 to 3 do", "    linha[i] := linha[i] + mat[i,j];", "  total := total + linha[i];"],
      rodar(m, foto) {
        const mat = [[1, 2, 3], [2, 4, 6]];
        m.paineis["Matriz (i vezes j)"] = { "linha 1": "1  2  3", "linha 2": "2  4  6" };
        const soma = (m.paineis.Somas = { total: 0 });
        foto(0, "i escolhe a linha, e j anda pelas colunas.");
        mat.forEach((l, i) => {
          soma[`linha ${i + 1}`] = 0;
          for (const [j, x] of l.entries()) {
            soma[`linha ${i + 1}`] += x;
            foto(2, `Linha ${i + 1}, coluna ${j + 1}: soma ${x}.`);
          }
          soma.total += soma[`linha ${i + 1}`];
          foto(3, `A linha ${i + 1} deu ${soma[`linha ${i + 1}`]}. Entra no total.`);
        });
      },
    },
    indice: roteiro("Erro: o índice trocado", ["for i := 1 to 10 do", "  for j := 1 to 20 do", "    if r[i] = s[i] then ecomum := true;", "    if r[i] = s[j] then ecomum := true;"], [
      [0, { r: { "posição 1": 5 }, s: { "posição 1": 9, "posição 2": 5 } }, "O 5 de r está em s? Sim, na posição 2."],
      [2, { r: { "posição 1": 5 }, s: { "posição 1": 9, "posição 2": 5 }, ecomum: { valor: false } }, "O laço de j anda, mas a comparação usa i: compara 5 com 9, vinte vezes.", "j não aparece dentro do próprio laço"],
      [3, { r: { "posição 1": 5 }, s: { "posição 1": 9, "posição 2": 5 }, ecomum: { valor: true } }, "Com j, cada posição de s é olhada uma vez."],
    ]),
    hamming: {
      titulo: "Consertar um bit estragado",
      codigo: ["posições:  1  2  3  4  5  6  7", "           p  p  d  p  d  d  d", "p1 confere 1 3 5 7", "p2 confere 2 3 6 7", "p4 confere 4 5 6 7"],
      rodar(m, foto) {
        const enviados = Algoritmos.proteger([1, 0, 1, 1]);
        m.paineis.Mensagem = { dados: "1 0 1 1" };
        foto(1, "Quatro bits de dados vão nas posições 3, 5, 6 e 7.");
        m.paineis.Mensagem.enviada = enviados.join(" ");
        foto(2, "Os três bits p deixam cada grupo com um número par de uns.");
        const chegou = enviados.map((b, i) => (i === 5 ? 1 - b : b));
        m.paineis.Mensagem.chegou = chegou.join(" ");
        foto(0, "No caminho, o bit 6 virou. Quem recebe não sabe disso.");
        const c = (m.paineis.Conferência = {});
        for (const [linha, p] of [[2, 1], [3, 2], [4, 4]]) {
          const ruim = Boolean(6 & p);
          c[`p${p}`] = ruim ? "ímpar" : "par";
          foto(linha, ruim ? `O grupo de p${p} está ímpar: o erro está nele.` : `O grupo de p${p} está par: nenhum erro ali.`);
        }
        const { posicao, bits } = Algoritmos.corrigir(chegou);
        c.erro = `2 + 4 = ${posicao}`;
        foto(0, "Some os grupos com problema. O resultado é a posição do erro.");
        m.paineis.Mensagem.corrigida = bits.join(" ");
        foto(0, "Vire o bit 6 de volta. A mensagem voltou inteira, sem pedir de novo.");
      },
    },
    genetico: roteiro("Uma solução que evolui", ["população := soluções sorteadas", "avaliar cada uma", "escolher os pais entre as melhores", "cruzar: começo de um, fim do outro", "mutação: às vezes, virar um bit", "repetir"], [
      [0, { A: { genes: "1 1 0 0" }, B: { genes: "0 0 1 1" } }, "Quatro itens podem ir na mochila. Cada bit diz se o item vai."],
      [1, { A: { genes: "1 1 0 0", nota: 7 }, B: { genes: "0 0 1 1", nota: 6 } }, "A nota é o valor levado. Se passar do peso, a nota é zero."],
      [3, { A: { genes: "1 1 0 0", nota: 7 }, B: { genes: "0 0 1 1", nota: 6 }, Filho: { genes: "1 0 1 1" } }, "O filho leva o primeiro bit de A e o resto de B."],
      [4, { Filho: { genes: "1 0 0 1" } }, "Uma mutação vira o terceiro bit. É o que traz novidade."],
      [5, { Filho: { genes: "1 0 0 1", nota: 9 } }, "O filho é melhor que os pais e fica. Repetindo, a solução melhora. Mas não há garantia de achar a melhor de todas."],
    ]),
    perspectiva: roteiro("Por que o longe fica menor", ["x na tela = x / distância até a câmera"], [
      [0, { Poste: { altura: 2 }, Câmera: { z: 4 } }, "A câmera está em z = 4 e olha para o centro."],
      [0, { Perto: { z: 0, distância: 4, "na tela": "2 / 4 = 0,5" } }, "Um poste no centro aparece com altura 0,5."],
      [0, { Perto: { z: 0, distância: 4, "na tela": "2 / 4 = 0,5" }, Longe: { z: -4, distância: 8, "na tela": "2 / 8 = 0,25" } }, "O mesmo poste, no dobro da distância, aparece com metade do tamanho. Todo jogo 3D faz esta divisão."],
    ]),
    injecao: roteiro("Erro: o dado que virou comando", ["\"SELECT id FROM autores WHERE nome = '\" + nome + \"'\"", "consulta(\"SELECT id FROM autores WHERE nome = ?\", [nome])"], [
      [0, { Campo: { nome: "José" }, Banco: { recebe: "... WHERE nome = 'José'" } }, "O programa cola o que a pessoa digitou dentro do comando. Com José, funciona."],
      [0, { Campo: { nome: "Joana D'Arc" }, Banco: { recebe: "... WHERE nome = 'Joana D'Arc'" } }, "O apóstrofo do nome fecha o texto antes da hora. O resto vira comando.", "quem digita passa a escrever parte do comando"],
      [1, { Campo: { nome: "Joana D'Arc" }, Banco: { comando: "... WHERE nome = ?", dado: "Joana D'Arc" } }, "Com um parâmetro, comando e dado viajam separados. O banco nunca confunde os dois."],
    ]),
  };
})());

// As cenas da aula: SQL. Todo resultado sai do banco em memória de sql.js.
globalThis.RoteirosSql = {}; // o que cada cena roda, para o teste repetir no SQLite
globalThis.Laboratorio = Cenas((() => {
  const texto = (v) => (v === null ? "NULL" : String(v));
  const linhas = (ls) => (ls.length ? Object.fromEntries(ls.map((l, k) => [`linha ${k + 1}`, l.map(texto).join(" | ")])) : { linhas: "nenhuma" });
  const DOIS = `CREATE TABLE leitores (id INTEGER PRIMARY KEY, nome TEXT, cidade TEXT);
CREATE TABLE emprestimos (id INTEGER PRIMARY KEY, leitor_id INTEGER, livro TEXT);
INSERT INTO leitores VALUES (1, 'Bia', 'Recife'), (2, 'Caio', 'Olinda'), (3, 'Duda', NULL);
INSERT INTO emprestimos VALUES (1, 1, 'Contos'), (2, 1, 'Cartas'), (3, 2, 'Contos');`;

  // passos: [linha, texto, { sql, falha, titulo }]. Sem sql, roda a própria linha do código.
  const daSql = (nome, titulo, { preparo = "", ver = [], codigo, passos }) => {
    RoteirosSql[nome] = { preparo, comandos: passos.map(([l, , o = {}]) => ({ sql: o.sql ?? codigo[l], falha: Boolean(o.falha) })) };
    return {
      titulo,
      codigo,
      rodar(m, foto) {
        const banco = Sql.novo();
        banco.rodar(preparo);
        for (const [linha, dito, { sql = codigo[linha], falha, titulo: painel = "Resultado" } = {}] of passos) {
          const r = banco.rodar(sql).at(-1);
          if (Boolean(r.erro) !== Boolean(falha)) throw new Error(`${nome}: ${r.erro ?? "faltou o erro"}`);
          m.paineis = {};
          if (r.linhas) m.paineis[painel] = { colunas: r.colunas.join(" | "), ...linhas(r.linhas) };
          else m.paineis.Resposta = { banco: r.erro ?? r.aviso ?? `linhas mudadas: ${r.mudou}` };
          for (const t of banco.tabelas()) if (ver.includes(t.nome)) m.paineis[t.nome] = { colunas: t.colunas.join(" | "), ...linhas(t.linhas) };
          foto(linha, dito, falha ? { falha } : {});
        }
      },
    };
  };

  return {
    tabela: daSql("tabela", "Uma tabela, do zero", {
      ver: ["livros"],
      codigo: ["CREATE TABLE livros (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL, ano INTEGER);", "INSERT INTO livros (id, titulo, ano) VALUES (1, 'Contos', 1998);", "INSERT INTO livros (titulo) VALUES ('Cartas');"],
      passos: [
        [0, "Primeiro o molde: as colunas, o tipo de cada uma e as regras. Ainda não há linhas."],
        [1, "Cada linha é um livro. Textos vão entre aspas simples."],
        [2, "Sem dizer o ano, fica NULL. O id saiu sozinho: no SQLite, é o que INTEGER PRIMARY KEY faz."],
      ],
    }),
    chave: daSql("chave", "Erro: a chave repetida", {
      preparo: "CREATE TABLE leitores (cpf TEXT PRIMARY KEY, nome TEXT NOT NULL);",
      ver: ["leitores"],
      codigo: ["INSERT INTO leitores VALUES ('111', 'Bia');", "INSERT INTO leitores VALUES ('111', 'Caio');", "INSERT INTO leitores VALUES ('222', 'Bia');"],
      passos: [
        [0, "O cpf é a chave primária: ele identifica a linha."],
        [1, "O mesmo cpf de novo. O banco recusa, e a tabela fica como estava.", { falha: "a chave primária não se repete" }],
        [2, "O nome pode repetir. É por isso que nome não serve de chave."],
      ],
    }),
    estrangeira: daSql("estrangeira", "Erro: apontar para quem não existe", {
      preparo: "CREATE TABLE cursos (id INTEGER PRIMARY KEY, nome TEXT); CREATE TABLE turmas (id INTEGER PRIMARY KEY, curso_id INTEGER, FOREIGN KEY (curso_id) REFERENCES cursos (id)); INSERT INTO cursos VALUES (1, 'Música');",
      ver: ["cursos", "turmas"],
      codigo: ["INSERT INTO turmas VALUES (10, 1);", "INSERT INTO turmas VALUES (11, 7);", "DELETE FROM cursos WHERE id = 1;", "DELETE FROM turmas WHERE curso_id = 1;"],
      passos: [
        [0, "curso_id é uma chave estrangeira: o valor precisa existir em cursos."],
        [1, "O curso 7 não existe. Sem essa regra, a turma ficaria perdida.", { falha: "a chave estrangeira aponta para o nada" }],
        [2, "Ela protege também o outro lado: o curso tem uma turma, e não pode sumir.", { falha: "ainda há uma turma neste curso" }],
        [3, "Apagando a turma antes, o curso fica livre."],
      ],
    }),
    consultar: daSql("consultar", "Escolher colunas e linhas", {
      preparo: DOIS,
      codigo: ["SELECT * FROM leitores;", "SELECT nome FROM leitores;", "SELECT nome FROM leitores WHERE cidade = 'Recife';", "SELECT nome FROM leitores WHERE nome LIKE '%a';", "SELECT nome FROM leitores ORDER BY nome DESC LIMIT 2;"],
      passos: [
        [0, "O asterisco traz todas as colunas. É bom para olhar. Num programa, escreva as que você usa."],
        [1, "O SELECT escolhe as colunas."],
        [2, "O WHERE escolhe as linhas."],
        [3, "No LIKE, % vale por qualquer trecho, até vazio. Aqui: o que termina em a."],
        [4, "ORDER BY ordena, e LIMIT corta. Sem ORDER BY, a ordem não é garantida."],
      ],
    }),
    nulo: daSql("nulo", "NULL não é igual a nada", {
      preparo: DOIS,
      codigo: ["SELECT nome, cidade FROM leitores;", "SELECT nome FROM leitores WHERE cidade = NULL;", "SELECT nome FROM leitores WHERE cidade IS NULL;", "SELECT nome FROM leitores WHERE cidade <> 'Recife';", "SELECT nome, COALESCE(cidade, 'não informada') AS cidade FROM leitores;"],
      passos: [
        [0, "NULL quer dizer: não sabemos."],
        [1, "Nenhuma linha. Comparar com o que não se sabe não dá verdadeiro nem falso: dá NULL."],
        [2, "A pergunta certa é IS NULL."],
        [3, "Duda não aparece. O banco não sabe se a cidade é outra, e o WHERE só deixa passar o que é verdadeiro."],
        [4, "COALESCE devolve o primeiro valor que não é NULL."],
      ],
    }),
    juncao: daSql("juncao", "Juntar duas tabelas", {
      preparo: DOIS,
      codigo: ["SELECT id, nome FROM leitores;", "SELECT leitor_id, livro FROM emprestimos;", "SELECT l.nome, e.livro FROM leitores l JOIN emprestimos e ON e.leitor_id = l.id;", "SELECT l.nome, e.livro FROM leitores l LEFT JOIN emprestimos e ON e.leitor_id = l.id;", "SELECT l.nome FROM leitores l LEFT JOIN emprestimos e ON e.leitor_id = l.id WHERE e.id IS NULL;"],
      passos: [
        [0, "De um lado, quem lê.", { titulo: "Leitores" }],
        [1, "Do outro, o que saiu. leitor_id diz de quem é.", { titulo: "Empréstimos" }],
        [2, "JOIN forma os pares que passam no ON. Bia aparece duas vezes, e Duda, nenhuma."],
        [3, "LEFT JOIN mantém todos da esquerda. Quem não tem par vem com NULL."],
        [4, "Daí sai uma pergunta útil: quem nunca pegou um livro?"],
      ],
    }),
    muitos: daSql("muitos", "Muitos para muitos", {
      preparo: "CREATE TABLE livros (id INTEGER PRIMARY KEY, titulo TEXT); CREATE TABLE autores (id INTEGER PRIMARY KEY, nome TEXT); CREATE TABLE livro_autor (livro_id INTEGER, autor_id INTEGER, PRIMARY KEY (livro_id, autor_id)); INSERT INTO livros VALUES (1, 'Contos'), (2, 'Sal'); INSERT INTO autores VALUES (1, 'Nair'), (2, 'Otto');",
      ver: ["livro_autor"],
      codigo: ["SELECT titulo FROM livros;", "SELECT nome FROM autores;", "INSERT INTO livro_autor VALUES (1, 1), (2, 1), (2, 2);", "SELECT l.titulo, a.nome FROM livros l JOIN livro_autor la ON la.livro_id = l.id JOIN autores a ON a.id = la.autor_id ORDER BY l.titulo, a.nome;"],
      passos: [
        [0, "Um livro pode ter várias pessoas na autoria."],
        [1, "E cada pessoa pode ter vários livros. Uma coluna só não dá conta."],
        [2, "A saída é uma terceira tabela: cada linha é um par. A chave são as duas colunas juntas."],
        [3, "Para ler, passamos por ela com dois JOINs."],
      ],
    }),
    contar: daSql("contar", "Resumir várias linhas em uma", {
      preparo: DOIS,
      codigo: ["SELECT id, cidade FROM leitores;", "SELECT COUNT(*) FROM leitores;", "SELECT COUNT(cidade) FROM leitores;", "SELECT COUNT(DISTINCT livro) FROM emprestimos;", "SELECT SUM(id), AVG(id) FROM leitores WHERE id > 99;"],
      passos: [
        [0, "Três leitores. Um está sem cidade."],
        [1, "COUNT(*) conta as linhas."],
        [2, "COUNT(coluna) conta só as que têm valor."],
        [3, "Com DISTINCT, repetidos contam uma vez."],
        [4, "Sem nenhuma linha, SUM e AVG dão NULL, não zero."],
      ],
    }),
    agrupar: daSql("agrupar", "A ordem em que o banco pensa", {
      preparo: DOIS,
      codigo: ["SELECT l.nome, COUNT(*) AS total", "FROM leitores l JOIN emprestimos e ON e.leitor_id = l.id", "WHERE e.livro <> 'Sal'", "GROUP BY l.id, l.nome", "HAVING COUNT(*) > 1", "ORDER BY total DESC;"],
      passos: [
        [1, "A escrita começa no SELECT, mas o banco começa no FROM: junta as tabelas.", { sql: "SELECT l.nome, e.livro FROM leitores l JOIN emprestimos e ON e.leitor_id = l.id", titulo: "Até aqui" }],
        [2, "Depois filtra as linhas, uma a uma. Aqui, todas passam.", { sql: "SELECT l.nome, e.livro FROM leitores l JOIN emprestimos e ON e.leitor_id = l.id WHERE e.livro <> 'Sal'", titulo: "Até aqui" }],
        [3, "Então forma os grupos: um por leitor.", { sql: "SELECT l.nome, COUNT(*) AS total FROM leitores l JOIN emprestimos e ON e.leitor_id = l.id WHERE e.livro <> 'Sal' GROUP BY l.id, l.nome", titulo: "Até aqui" }],
        [4, "HAVING filtra os grupos prontos. O WHERE não poderia: na hora dele, ainda não há contagem.", { sql: "SELECT l.nome, COUNT(*) AS total FROM leitores l JOIN emprestimos e ON e.leitor_id = l.id WHERE e.livro <> 'Sal' GROUP BY l.id, l.nome HAVING COUNT(*) > 1", titulo: "Até aqui" }],
        [5, "Só agora vêm as colunas do SELECT e, por último, a ordem.", { sql: "SELECT l.nome, COUNT(*) AS total FROM leitores l JOIN emprestimos e ON e.leitor_id = l.id WHERE e.livro <> 'Sal' GROUP BY l.id, l.nome HAVING COUNT(*) > 1 ORDER BY total DESC" }],
      ],
    }),
    semwhere: daSql("semwhere", "O UPDATE sem WHERE", {
      preparo: "CREATE TABLE produtos (nome TEXT, preco INTEGER); INSERT INTO produtos VALUES ('Caneta', 3), ('Caderno', 20);",
      ver: ["produtos"],
      codigo: ["BEGIN;", "UPDATE produtos SET preco = 4;", "ROLLBACK;", "UPDATE produtos SET preco = 4 WHERE nome = 'Caneta';"],
      passos: [
        [0, "Abrimos uma transação: um rascunho das mudanças."],
        [1, "Era só a caneta, mas sem WHERE mudou tudo. O número de linhas mudadas denuncia."],
        [2, "Como estava em rascunho, ROLLBACK desfaz. COMMIT teria confirmado."],
        [3, "Com WHERE, muda só a caneta. Antes de um UPDATE ou DELETE, rode um SELECT com o mesmo WHERE."],
      ],
    }),
    tudoounada: daSql("tudoounada", "Erro: metade da transferência", {
      preparo: "CREATE TABLE contas (dono TEXT PRIMARY KEY, saldo INTEGER CHECK (saldo >= 0)); INSERT INTO contas VALUES ('Bia', 50), ('Caio', 10);",
      ver: ["contas"],
      codigo: ["BEGIN;", "UPDATE contas SET saldo = saldo + 80 WHERE dono = 'Caio';", "UPDATE contas SET saldo = saldo - 80 WHERE dono = 'Bia';", "ROLLBACK;"],
      passos: [
        [0, "Passar 80 de Bia para Caio são duas mudanças. Elas só valem juntas."],
        [1, "Caio recebeu."],
        [2, "Bia não tem saldo. O CHECK recusa, e agora há dinheiro que ninguém pagou.", { falha: "o saldo ficaria negativo" }],
        [3, "ROLLBACK volta ao começo: ou acontece tudo, ou nada."],
      ],
    }),
    injecao: daSql("injecao", "Quando o texto da pessoa vira comando", {
      preparo: "CREATE TABLE contas (nome TEXT, senha TEXT); INSERT INTO contas VALUES ('bia', 'x1'), ('caio', 'x2');",
      codigo: ["const sql = `SELECT nome FROM contas WHERE nome = '${nome}'`;", 'nome = "bia"', "nome = \"' OR 1 = 1 --\"", 'banco.prepare("SELECT nome FROM contas WHERE nome = ?").all(nome);'],
      passos: [
        [0, "O programa cola na consulta o que a pessoa digitou. Com um nome vazio, nada vem.", { sql: "SELECT nome FROM contas WHERE nome = ''" }],
        [1, "Com um nome comum, parece funcionar.", { sql: "SELECT nome FROM contas WHERE nome = 'bia'" }],
        [2, "Esta entrada fecha as aspas e acrescenta um OR sempre verdadeiro. Vieram todas as contas.", { sql: "SELECT nome FROM contas WHERE nome = '' OR 1 = 1 --'" }],
        [3, "Com o ?, o valor vai separado do comando. O banco procura alguém com aquele nome estranho, e não acha.", { sql: "SELECT nome FROM contas WHERE nome = ''' OR 1 = 1 --'" }],
      ],
    }),
  };
})());

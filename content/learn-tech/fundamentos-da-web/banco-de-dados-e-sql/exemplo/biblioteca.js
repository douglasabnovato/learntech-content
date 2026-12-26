// O banco da aula: uma biblioteca pequena, com pessoas e livros inventados.
// O mesmo texto roda na página, no SQLite do Node e nos testes.
globalThis.BIBLIOTECA = `CREATE TABLE autores (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE
);
CREATE TABLE livros (
  id INTEGER PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  ano INTEGER CHECK (ano > 1450),
  copias INTEGER NOT NULL DEFAULT 1 CHECK (copias >= 0)
);
CREATE TABLE livro_autor (
  livro_id INTEGER,
  autor_id INTEGER,
  PRIMARY KEY (livro_id, autor_id),
  FOREIGN KEY (livro_id) REFERENCES livros (id) ON DELETE CASCADE,
  FOREIGN KEY (autor_id) REFERENCES autores (id) ON DELETE RESTRICT
);
CREATE TABLE leitores (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  cidade VARCHAR(100)
);
CREATE TABLE emprestimos (
  id INTEGER PRIMARY KEY,
  livro_id INTEGER NOT NULL,
  leitor_id INTEGER NOT NULL,
  saida DATE NOT NULL,
  volta DATE,
  FOREIGN KEY (livro_id) REFERENCES livros (id) ON DELETE RESTRICT,
  FOREIGN KEY (leitor_id) REFERENCES leitores (id) ON DELETE RESTRICT
);
INSERT INTO autores (id, nome) VALUES (1, 'Nair Prado'), (2, 'Otto Lins'), (3, 'Ruth Vale');
INSERT INTO livros (id, titulo, ano, copias) VALUES (1, 'Contos do mar', 1998, 2), (2, 'Cartas de Minas', 2005, 1), (3, 'O jardim de sal', 2005, 3), (4, 'Sem data', NULL, 1);
INSERT INTO livro_autor (livro_id, autor_id) VALUES (1, 1), (2, 2), (3, 1), (3, 2);
INSERT INTO leitores (id, nome, cidade) VALUES (1, 'Bia', 'Recife'), (2, 'Caio', 'Olinda'), (3, 'Duda', NULL);
INSERT INTO emprestimos (id, livro_id, leitor_id, saida, volta) VALUES (1, 1, 1, '2026-10-02', '2026-10-12'), (2, 3, 1, '2026-10-20', NULL), (3, 3, 2, '2026-11-03', '2026-11-20'), (4, 2, 1, '2026-11-25', NULL);
`;

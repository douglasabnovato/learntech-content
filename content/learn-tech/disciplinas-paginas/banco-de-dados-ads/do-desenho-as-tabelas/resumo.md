# Do desenho às tabelas

O desenho mostra o que existe. As tabelas dizem onde cada fato fica. A passagem de um para o outro segue poucas regras, e os casos difíceis têm mais de uma resposta certa.

## A ideia central: onde mora a ligação?

| No desenho | Nas tabelas |
|---|---|
| entidade | uma tabela, com chave primária |
| entidade fraca | uma tabela, com a chave da dona dentro da própria chave |
| 1 para N | chave estrangeira na tabela do lado N |
| N para N | uma tabela nova, com as duas chaves e os dados da relação |
| relação entre três | uma tabela nova, com as três chaves |
| 1 para 1 | a chave de um lado no outro, com `UNIQUE` |
| atributo com vários valores | uma tabela nova |
| especialização | três caminhos, comparados abaixo |

O mínimo também vira regra: (1, 1) é `NOT NULL`; (0, 1) aceita vazio.

## Exemplo completo: a biblioteca de ferramentas
As entidades e a relação do capítulo 2:

```sql
CREATE TABLE morador (id INTEGER PRIMARY KEY, nome VARCHAR(80) NOT NULL);
CREATE TABLE ferramenta (id INTEGER PRIMARY KEY, nome VARCHAR(80) NOT NULL UNIQUE);
CREATE TABLE exemplar (
  ferramenta_id INTEGER NOT NULL REFERENCES ferramenta (id),
  numero INTEGER NOT NULL,
  PRIMARY KEY (ferramenta_id, numero)
);
CREATE TABLE emprestimo (
  id INTEGER PRIMARY KEY,
  morador_id INTEGER NOT NULL REFERENCES morador (id),
  ferramenta_id INTEGER NOT NULL,
  numero INTEGER NOT NULL,
  saiu DATE NOT NULL,
  voltou DATE,
  FOREIGN KEY (ferramenta_id, numero) REFERENCES exemplar (ferramenta_id, numero),
  CHECK (voltou IS NULL OR voltou >= saiu)
);
INSERT INTO morador VALUES (1, 'Ana'), (2, 'Beto');
INSERT INTO ferramenta VALUES (1, 'furadeira'), (2, 'serrote');
INSERT INTO exemplar VALUES (1, 1), (1, 2), (2, 1);
INSERT INTO emprestimo VALUES (1, 1, 1, 1, '2026-05-02', '2026-05-04'), (2, 2, 1, 1, '2026-05-09', NULL);
```

O exemplar 1 da furadeira saiu duas vezes, e a história das duas ficou guardada. O que está fora agora?

```sql
SELECT f.nome, e.numero, m.nome
FROM emprestimo e
JOIN ferramenta f ON f.id = e.ferramenta_id
JOIN morador m ON m.id = e.morador_id
WHERE e.voltou IS NULL;
```
```tela
furadeira | 1 | Beto
```

O banco recusa um exemplar que não existe, mesmo que a ferramenta exista:

```sql
INSERT INTO emprestimo VALUES (3, 1, 2, 9, '2026-05-10', NULL);
```
```tela
ERRO: FOREIGN KEY constraint failed
```

No SQLite, essa recusa depende de `PRAGMA foreign_keys = ON;`, uma vez a cada conexão. No PostgreSQL, ela já vale.

**Os três caminhos da especialização.** Algumas ferramentas são elétricas e têm voltagem.

| Caminho | Como fica | Bom quando | Preço |
|---|---|---|---|
| uma tabela só | `ferramenta` com `voltagem` vazia nas outras | há poucos dados extras | colunas vazias, e a regra precisa de `CHECK` |
| uma por tipo, mais a geral | `ferramenta` e `ferramenta_eletrica`, com a mesma chave | cada tipo tem vários dados | uma junção a mais |
| só as especializadas | `eletrica` e `manual`, sem a geral | quase nunca se consulta tudo junto | quem se liga a "qualquer ferramenta" não sabe para onde apontar |

O segundo, no nosso caso:

```sql
CREATE TABLE ferramenta_eletrica (
  ferramenta_id INTEGER PRIMARY KEY REFERENCES ferramenta (id),
  voltagem INTEGER NOT NULL CHECK (voltagem IN (127, 220))
);
INSERT INTO ferramenta_eletrica VALUES (1, 127);
SELECT f.nome, e.voltagem
FROM ferramenta f LEFT JOIN ferramenta_eletrica e ON e.ferramenta_id = f.id
ORDER BY f.id;
```
```tela
furadeira | 127
serrote | NULL
```

## Passo a passo
1. Crie uma tabela por entidade forte, com a chave.
2. Depois as fracas, com a chave da dona.
3. Ponha as chaves estrangeiras dos 1 para N.
4. Crie as tabelas dos N para N, com os dados da relação.
5. Decida as especializações pela tabela acima.
6. Passe os mínimos para `NOT NULL` e as regras para `CHECK` e `UNIQUE`.
7. Teste **tentando quebrar**: um dado que não existe, um repetido, um vazio.

## Para fazer hoje
- [ ] Peguei uma tabela minha e tentei gravar nela um dado que não deveria caber.

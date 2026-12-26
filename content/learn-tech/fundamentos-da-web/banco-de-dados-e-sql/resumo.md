# Banco de dados e SQL

## A aula em cinco linhas
- Um banco relacional guarda os dados em **tabelas**, ligadas por **chaves**.
- Desenhe primeiro as coisas e as ligações. Só depois crie as tabelas.
- `SELECT` lê, `INSERT` cria, `UPDATE` muda, `DELETE` apaga. Os dois últimos pedem um `WHERE`.
- `JOIN` junta tabelas. `GROUP BY` resume várias linhas em uma.
- O que a pessoa digita nunca é colado no comando: vai como **parâmetro**.

# Por que um banco
Com os dados em planilhas e arquivos soltos, aparecem cópias que não batem, regras que ninguém confere e duas pessoas gravando por cima uma da outra.

O **SGBD** é o programa que cuida disso: MySQL, PostgreSQL, SQLite, SQL Server, Oracle. Ele guarda, confere regras, controla quem acessa, atende várias pessoas ao mesmo tempo e ajuda nas cópias de segurança.

| Palavra | Quer dizer |
|---|---|
| esquema | o molde: tabelas, colunas e regras |
| instância | os dados que estão lá agora |

**SQL** é a linguagem. Você diz **o que** quer, e o banco escolhe como buscar.

| Grupo | Comandos | Mexe em |
|---|---|---|
| DDL, definição | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` | molde |
| DML, manipulação | `SELECT`, `INSERT`, `UPDATE`, `DELETE` | dados |

`TRUNCATE` esvazia a tabela inteira. Costuma ser posto na DDL.

# Desenhar antes

## Entidades, atributos e ligações
O **modelo entidade-relacionamento** foi proposto por Peter Chen em 1976. No desenho clássico:

| Peça | Desenho | Na biblioteca |
|---|---|---|
| entidade | retângulo | leitor, livro |
| relacionamento | losango | pega emprestado |
| atributo | elipse | nome, título |
| atributo-chave | elipse, com o nome sublinhado | id |

Uma ligação também pode ter atributos: a data de saída é do empréstimo, não do livro nem do leitor.

| Tipo de atributo | Exemplo | O que fazer |
|---|---|---|
| composto | endereço | separar em rua, número, CEP |
| com vários valores | telefones | criar outra tabela |
| calculado | idade | guardar o nascimento e calcular |

Uma entidade pode se ligar a ela mesma: uma pessoa é gerente de outra pessoa.

## Quantos de cada lado
A **cardinalidade** diz o mínimo e o máximo. `(0, N)` quer dizer de nenhum a muitos. Mínimo 0 é opcional, e mínimo 1 é obrigatório.

| Ligação | Exemplo | Como fica nas tabelas |
|---|---|---|
| 1 para 1 | disciplina e ementa | chave estrangeira `UNIQUE` em um dos lados |
| 1 para muitos | leitor e empréstimos | chave estrangeira do lado dos muitos |
| muitos para muitos | livros e autores | uma **terceira tabela**, com as duas chaves |

# Tabelas

## As palavras do modelo relacional
Veio de Edgar F. Codd, em 1970.

| Na teoria | No dia a dia |
|---|---|
| relação | tabela |
| tupla | linha |
| atributo | coluna |
| domínio | os valores aceitos na coluna |

As linhas não têm ordem. Se precisar de uma, peça.

## Chaves
| Chave | O que é |
|---|---|
| superchave | qualquer conjunto de colunas que identifica a linha |
| candidata | uma superchave sem nenhuma coluna sobrando |
| **primária** | a candidata escolhida |
| composta | a que tem duas ou mais colunas |
| **estrangeira** | a que aponta para a chave de outra tabela |

Nome não é chave: repete. CPF identifica, mas é dado pessoal, e não convém espalhá-lo por outras tabelas. Por isso é comum usar um `id` numérico.

## Criar
```sql
CREATE TABLE emprestimos (
  id INTEGER PRIMARY KEY,
  livro_id INTEGER NOT NULL,
  leitor_id INTEGER NOT NULL,
  saida DATE NOT NULL,
  volta DATE,
  FOREIGN KEY (livro_id) REFERENCES livros (id) ON DELETE RESTRICT,
  FOREIGN KEY (leitor_id) REFERENCES leitores (id) ON DELETE RESTRICT
);
```

| Regra | Garante |
|---|---|
| `NOT NULL` | sempre tem valor |
| `UNIQUE` | não repete |
| `DEFAULT 0` | valor de quem não disse |
| `CHECK (nota >= 0)` | uma condição |
| `PRIMARY KEY` | identifica a linha |
| `FOREIGN KEY` | aponta para algo que existe |

Ao apagar a linha apontada, `RESTRICT` impede, `CASCADE` apaga junto e `SET NULL` esvazia a ligação.

| Guardar | Tipo |
|---|---|
| número inteiro | `INTEGER` |
| dinheiro | `DECIMAL(10, 2)`, nunca `FLOAT`. No SQLite, que não tem decimal exato, guarde os centavos num `INTEGER` |
| texto curto | `VARCHAR(100)` |
| texto longo | `TEXT` |
| data; data e hora | `DATE`; `DATETIME` ou `TIMESTAMP` |

Os tipos e os limites mudam de um banco para outro.

## Mudar e remover
```sql
ALTER TABLE livros ADD COLUMN editora VARCHAR(100);
DROP TABLE rascunhos;
```
`DROP TABLE` leva os dados junto. Se outra tabela aponta para ela, o banco costuma recusar.

# Dados

## Criar, mudar, apagar
```sql
INSERT INTO leitores (nome, cidade) VALUES ('Eli', 'Natal');
UPDATE leitores SET cidade = 'Olinda' WHERE id = 1;
DELETE FROM leitores WHERE id = 3;
```
**Sem `WHERE`, o comando vale para a tabela inteira.** Antes, rode um `SELECT` com o mesmo `WHERE` e confira as linhas.

## Consultar
```sql
SELECT titulo, ano
FROM livros
WHERE ano BETWEEN 2000 AND 2010
ORDER BY ano DESC, titulo
LIMIT 10;
```

| Condição | Passa quando |
|---|---|
| `ano <> 2005` | é diferente |
| `ano IN (1998, 2005)` | é um dos valores |
| `ano BETWEEN 2000 AND 2010` | está entre os dois, com as pontas |
| `titulo LIKE 'C%'` | começa com C. O `_` vale por uma letra só |
| `volta IS NULL` | não tem valor |

Junte com `AND`, `OR` e `NOT`. O `AND` vale antes do `OR`: na dúvida, ponha parênteses.

`DISTINCT` tira as linhas repetidas do resultado.

## NULL
Quer dizer "não sabemos". Não é zero nem texto vazio. Comparar com `NULL` não dá verdadeiro nem falso, e por isso `= NULL` nunca acha nada. Use `IS NULL`.

Cuidado: `NOT IN` com um `NULL` na lista não devolve linha nenhuma.

## Juntar tabelas
```sql
SELECT p.nome, e.saida
FROM leitores AS p
JOIN emprestimos AS e ON e.leitor_id = p.id;
```

| Tipo | Traz |
|---|---|
| `JOIN` ou `INNER JOIN` | só os pares |
| `LEFT JOIN` | todos da esquerda |
| `RIGHT JOIN` | todos da direita |
| `FULL JOIN` | todos dos dois lados |

Quem fica sem par vem com `NULL`. Esquecer a condição liga cada linha com todas as outras.

A forma antiga, `FROM a, b WHERE a.id = b.a_id`, dá o mesmo que `JOIN`. Prefira `JOIN`: ele separa o que liga do que filtra.

`UNION` põe um resultado embaixo do outro e tira os repetidos. `UNION ALL` mantém todos. As colunas precisam combinar.

## Resumir
| Função | Dá |
|---|---|
| `COUNT(*)` | quantas linhas |
| `COUNT(coluna)` | quantas têm valor nela |
| `SUM`, `AVG`, `MIN`, `MAX` | soma, média, menor, maior |

```sql
SELECT p.nome, COUNT(e.id) AS total
FROM leitores p
LEFT JOIN emprestimos e ON e.leitor_id = p.id
GROUP BY p.id, p.nome
HAVING COUNT(e.id) < 2
ORDER BY total DESC;
```
O banco pensa nesta ordem: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. Por isso `WHERE` filtra **linhas**, e `HAVING` filtra **grupos**.

# Segurança e velocidade

## Transações
Mudanças que só valem juntas ficam entre `BEGIN` e `COMMIT`. Se algo falhar, `ROLLBACK` desfaz tudo.

| ACID | Promessa |
|---|---|
| atomicidade | ou tudo, ou nada |
| consistência | as regras continuam valendo |
| isolamento | quem trabalha ao mesmo tempo não se atrapalha |
| durabilidade | o que foi confirmado não se perde |

## Injeção de SQL
```js
banco.exec(`SELECT * FROM contas WHERE nome = '${nome}'`);          // errado
banco.prepare("SELECT * FROM contas WHERE nome = ?").all(nome);     // certo
```
Na primeira linha, a pessoa pode digitar um pedaço de comando. Na segunda, o que ela digita é só um valor.

Dê também ao programa um usuário do banco com poucas permissões, nunca o administrador.

## Índices
Um índice é como o do fim de um livro: acha sem folhear tudo. A chave primária já tem um. Crie outros nas colunas muito usadas em `WHERE` e `JOIN`. Cada índice deixa as gravações um pouco mais lentas.
```sql
CREATE INDEX emprestimos_leitor ON emprestimos (leitor_id);
```

# Nem todo banco é de tabelas
**NoSQL** reúne os outros modelos. Costuma ser lido como "não só SQL": os dois convivem.

| Modelo | Como guarda | Exemplo | Bom para |
|---|---|---|---|
| chave e valor | uma etiqueta e um valor | Redis | sessões, dados temporários |
| documento | um objeto inteiro | MongoDB | registros com formatos diferentes |
| colunas | linhas com colunas próprias | Cassandra | volume enorme em muitas máquinas |
| grafo | nós e ligações | Neo4j | redes e recomendações |

Comece pelo relacional, a não ser que tenha um motivo claro. Regras, ligações e transações são o que a maioria dos sistemas precisa.

Crescer **na vertical** é usar uma máquina maior. **Na horizontal**, mais máquinas.

# Os bancos são um pouco diferentes
A demonstração e o exemplo seguem o **SQLite**. Muitos cursos usam o **MySQL**.

| Assunto | SQLite | MySQL |
|---|---|---|
| numerar sozinho | `INTEGER PRIMARY KEY` | `AUTO_INCREMENT` |
| `7 / 2` | 3 | 3,5 |
| `'a' = 'A'` | falso | verdadeiro, na configuração comum |
| `FULL JOIN` | sim, nas versões novas | não: junte um `LEFT JOIN` e um `RIGHT JOIN` com `UNION ALL`, e no segundo fique só com as linhas sem par, como no [exercício 11](#exercicios-11-full-join-sem-full-join) |
| onde fica | num arquivo, dentro do programa | num servidor |
| conferir chave estrangeira | precisa ligar; o módulo do Node já liga | sim |

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| `LONGTEXT` na lista dos tipos para arquivos | ali é `LONGBLOB` |
| `VARCHAR` até 65.353 bytes | 65.535, somando todas as colunas da linha |
| `DECIMAL` com 28 ou 29 dígitos | no MySQL, até 65 |
| `COUNT(coluna)` conta os registros | conta só os que têm valor. Para todos, `COUNT(*)` |
| "bancos de dados gráficos" | bancos de dados de **grafos** |
| no 1 para 1, pôr a chave nos dois lados | funciona, mas as duas podem discordar. Escolha um lado |
| `HAVING AVG(t.nota)`, com a tabela apelidada de `av` | `AVG(av.nota)`: o apelido `t` não existe na consulta |
| senha do administrador com `mysql_native_password` | saiu do MySQL 9. O padrão é `caching_sha2_password` |
| MongoDB "mestre-escravo" | o nome usado é primário e secundários |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Onde fica a chave estrangeira entre leitor e empréstimos?
2. Por que `WHERE COUNT(*) > 1` dá erro?
3. `WHERE cidade <> 'Recife'` traz quem está sem cidade?

<details>
<summary>Respostas</summary>

1. Em empréstimos, que é o lado dos muitos.
2. O `WHERE` roda antes de existirem grupos. Use `HAVING`.
3. Não. O banco não sabe a cidade, e a comparação dá `NULL`.

</details>

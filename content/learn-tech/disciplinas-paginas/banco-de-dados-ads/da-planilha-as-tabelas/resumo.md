# Da planilha confusa às tabelas

**O que é.** O caminho de um banco de dados pequeno, do começo ao fim: entender, separar em tabelas, perguntar e gravar sem deixar nada pela metade.
**Para quem.** Quem já usa planilha e quer entender por que um sistema guarda os mesmos dados em várias tabelas.
**O que foi lido para esta página.** Partes de cinco temas da disciplina: modelagem conceitual, modelagem lógica, transações, consultas em uma tabela e consultas com várias tabelas. O exemplo e os exercícios são nossos.

## A ideia central: cada fato mora num lugar só
Se o preço da corrente está escrito em trinta linhas, um dia ele vai estar certo em vinte e nove. Projetar um banco é achar o lugar único de cada fato.

| Etapa | Pergunta | O que sai |
|---|---|---|
| requisitos | O que as pessoas anotam e consultam? | frases simples |
| conceitual | Que coisas existem e como se ligam? | diagrama de entidades e relacionamentos |
| lógica | Que tabela guarda cada fato? | tabelas, chaves e normalização |
| física | Que tipo, que regra, em qual sistema? | o `CREATE TABLE` |

## Exemplo completo: a oficina de bicicletas
A oficina usa uma planilha assim:

| conserto | dia | cliente | bairro | peça | preço | qtd |
|---|---|---|---|---|---|---|
| 1 | 02/03 | Ana | Centro | câmara | 25,00 | 1 |
| 1 | 02/03 | Ana | Centro | pastilha | 18,00 | 2 |
| 2 | 20/03 | Ana | Centro | corrente | 60,00 | 1 |
| 3 | 21/03 | Beto | Vila Nova | câmara | 25,00 | 2 |

**Entender.** Um cliente faz vários consertos, e cada conserto é de um cliente (1 para N). Um conserto usa várias peças, e uma peça serve a vários consertos (N para N).

**Separar.** O 1 para N vira uma chave estrangeira no lado N. O N para N vira uma tabela própria.

```sql
CREATE TABLE cliente (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(80) NOT NULL,
  bairro VARCHAR(80)
);
CREATE TABLE peca (
  id INTEGER PRIMARY KEY,
  nome VARCHAR(80) NOT NULL UNIQUE,
  preco INTEGER NOT NULL CHECK (preco > 0),
  estoque INTEGER NOT NULL CHECK (estoque >= 0)
);
CREATE TABLE conserto (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES cliente (id),
  dia DATE NOT NULL
);
CREATE TABLE conserto_peca (
  conserto_id INTEGER NOT NULL REFERENCES conserto (id),
  peca_id INTEGER NOT NULL REFERENCES peca (id),
  quantidade INTEGER NOT NULL CHECK (quantidade > 0),
  preco_cobrado INTEGER NOT NULL,
  PRIMARY KEY (conserto_id, peca_id)
);
```

Os preços estão em centavos, para a soma ser exata. Caio se cadastrou, mas ainda não trouxe a bicicleta:

```sql
INSERT INTO cliente VALUES (1, 'Ana', 'Centro'), (2, 'Beto', 'Vila Nova'), (3, 'Caio', NULL);
INSERT INTO peca VALUES (1, 'câmara', 2500, 4), (2, 'pastilha', 1800, 6), (3, 'corrente', 6000, 1);
INSERT INTO conserto VALUES (1, 1, '2026-03-02'), (2, 1, '2026-03-20'), (3, 2, '2026-03-21');
INSERT INTO conserto_peca VALUES (1, 1, 1, 2500), (1, 2, 2, 1800), (2, 3, 1, 6000), (3, 1, 2, 2500);
```

**Perguntar.** Quanto cada cliente já gastou, incluindo quem não gastou nada?

```sql
SELECT c.nome, COALESCE(SUM(i.quantidade * i.preco_cobrado), 0) AS total
FROM cliente c
LEFT JOIN conserto s ON s.cliente_id = c.id
LEFT JOIN conserto_peca i ON i.conserto_id = s.id
GROUP BY c.id, c.nome
ORDER BY total DESC;
```

Resposta: Ana 12.100, Beto 5.000 e Caio 0, em centavos. O `LEFT JOIN` mantém o Caio. O `COALESCE` troca o vazio por zero.

**Gravar sem deixar pela metade.** Usar a última corrente mexe em três tabelas. Ou tudo vale, ou nada vale:

```sql
BEGIN;
INSERT INTO conserto VALUES (4, 2, '2026-04-01');
INSERT INTO conserto_peca VALUES (4, 3, 1, 6000);
UPDATE peca SET estoque = estoque - 1 WHERE id = 3;
COMMIT;
```

Se algo falhar no meio, `ROLLBACK` desfaz desde o `BEGIN`.

## Passo a passo
1. Escreva em frases o que se anota e as cinco perguntas que o banco precisa responder.
2. Sublinhe os substantivos: são candidatos a tabela. Diga como se ligam: 1 para N ou N para N.
3. Dê uma chave a cada tabela. Ponha a chave estrangeira no lado N e crie uma tabela para cada N para N.
4. Passe o pente das formas normais: uma célula, um valor (1ª); nada que dependa só de parte da chave (2ª); nada que dependa de coluna que não é chave (3ª).
5. Escreva as regras no banco: `NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES`.
6. Ponha dez linhas de teste e responda às cinco perguntas. Se uma não sai, volte ao passo 2.

## O que muda de um sistema para outro
A disciplina usa o PostgreSQL. Testamos tudo no SQLite, com comandos escritos para servir aos dois. Três diferenças: no SQLite, `DATE` é só um nome e aceita qualquer texto; também nele, a chave estrangeira só é conferida [depois de `PRAGMA foreign_keys = ON;`](https://www.sqlite.org/foreignkeys.html), que alguns programas já ligam sozinhos; e, no PostgreSQL, depois de um erro, a transação recusa tudo, menos `ROLLBACK` e `COMMIT`, e os dois desfazem ([documentação](https://www.postgresql.org/docs/current/tutorial-transactions.html)).

O próximo capítulo é [Do pedido ao diagrama](/disciplinas/banco-de-dados-ads/do-pedido-ao-diagrama). Os comandos um a um, com um banco para testar no navegador, estão em [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql). Quantas linhas esperar de uma junção é o assunto de [Juntar pela chave inteira](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira).

**Referência.** Conteúdo criado a partir do estudo da disciplina de Banco de Dados do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2024.

**Para ler mais.** O material indica Ramez Elmasri e Shamkant Navathe, *Sistemas de Banco de Dados*, 7ª ed., Pearson, 2019. O livro não foi lido para esta página. A [documentação do PostgreSQL](https://www.postgresql.org/docs/) é aberta.

## Para fazer hoje
- [ ] Peguei uma planilha minha e marquei cada informação que aparece em mais de uma linha.

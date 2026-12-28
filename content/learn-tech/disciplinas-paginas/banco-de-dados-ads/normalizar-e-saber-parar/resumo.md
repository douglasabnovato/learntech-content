# Normalizar, e saber parar

Normalizar é tirar de uma tabela os fatos que não são dela. O nome assusta; a pergunta é simples: **esta coluna fala da chave, da chave inteira, e só da chave?**

## A ideia central: quem determina quem
`A → B` quer dizer: sabendo A, só há um B possível. Isso é uma **dependência funcional**. Sabendo o código da oficina, só há um título.

| Forma | Exige | O defeito que tira |
|---|---|---|
| 1ª | um valor por célula, sem listas nem colunas repetidas | "violão, canto" numa célula |
| 2ª | nada que dependa só de **parte** da chave composta | o título da oficina repetido em cada inscrição |
| 3ª | nada que dependa de uma coluna que **não é chave** | o endereço do local repetido em cada oficina |

Uma tabela com chave de uma coluna só, já na 1ª forma e sem nenhuma outra chave composta, está na 2ª: não existe "parte" da chave.

## Exemplo completo: as inscrições do festival
Chegou esta planilha. A chave é (pessoa, oficina):

```sql
CREATE TABLE planilha (
  pessoa VARCHAR(20), email VARCHAR(40), oficina VARCHAR(10), titulo VARCHAR(40),
  local VARCHAR(20), endereco VARCHAR(40), chegada VARCHAR(5)
);
INSERT INTO planilha VALUES
  ('p1', 'ana@example.org',  'o1', 'Violão', 'Casa Azul', 'Rua A, 10', '09:05'),
  ('p1', 'ana@example.org',  'o2', 'Canto',  'Praça',     'Rua B, 2',  '14:00'),
  ('p2', 'beto@example.org', 'o1', 'Violão', 'Casa Azul', 'Rua A, 10', '09:00'),
  ('p3', 'caio@example.org', 'o3', 'Dança',  'Casa Azul', 'Rua A, 11', '10:00');
```

**Procurar o defeito com uma consulta.** Se `local → endereco`, cada local tem um endereço só. Algum tem mais?

```sql
SELECT local, COUNT(DISTINCT endereco) FROM planilha GROUP BY local HAVING COUNT(DISTINCT endereco) > 1;
```
```tela
Casa Azul | 2
```

A planilha já se contradiz. O banco não sabe qual é o certo: é preciso perguntar a alguém. O certo é o número 10.

**Listar quem determina quem.**
- pessoa → email
- oficina → título, local
- local → endereço
- (pessoa, oficina) → chegada

**Separar.** Cada seta vira uma tabela, com a chave à esquerda:

```sql
CREATE TABLE pessoa (id VARCHAR(20) PRIMARY KEY, email VARCHAR(40) NOT NULL UNIQUE);
CREATE TABLE local (nome VARCHAR(20) PRIMARY KEY, endereco VARCHAR(40) NOT NULL);
CREATE TABLE oficina (id VARCHAR(10) PRIMARY KEY, titulo VARCHAR(40) NOT NULL, local VARCHAR(20) NOT NULL REFERENCES local (nome));
CREATE TABLE inscricao (
  pessoa_id VARCHAR(20) REFERENCES pessoa (id),
  oficina_id VARCHAR(10) REFERENCES oficina (id),
  chegada VARCHAR(5),
  PRIMARY KEY (pessoa_id, oficina_id)
);
INSERT INTO pessoa SELECT DISTINCT pessoa, email FROM planilha;
INSERT INTO local VALUES ('Casa Azul', 'Rua A, 10'), ('Praça', 'Rua B, 2');
INSERT INTO oficina SELECT DISTINCT oficina, titulo, local FROM planilha;
INSERT INTO inscricao SELECT pessoa, oficina, chegada FROM planilha;
```

**Conferir que nada se perdeu.** Juntando de volta, deve sair a planilha, com o endereço corrigido:

```sql
SELECT i.pessoa_id, o.titulo, l.endereco, i.chegada
FROM inscricao i
JOIN oficina o ON o.id = i.oficina_id
JOIN local l ON l.nome = o.local
ORDER BY i.pessoa_id, o.id;
```
```tela
p1 | Violão | Rua A, 10 | 09:05
p1 | Canto | Rua B, 2 | 14:00
p2 | Violão | Rua A, 10 | 09:00
p3 | Dança | Rua A, 10 | 10:00
```

Agora a Casa Azul muda de endereço em **uma** linha.

## Saber parar: repetir de propósito
Às vezes vale guardar um dado calculado, para não refazer a conta a cada visita. É uma troca: leitura mais rápida, com o risco de os dois discordarem. Só faça com três coisas:
1. uma medida que mostre a lentidão;
2. um único lugar do código que atualiza o dado repetido;
3. uma consulta que **confere** se os dois batem.

## Passo a passo
1. Escreva a chave da tabela.
2. Para cada outra coluna, pergunte: sabendo o quê eu sei isto?
3. A resposta é uma parte da chave? Tire para outra tabela (2ª).
4. A resposta é outra coluna? Tire também (3ª).
5. Confira nos dados com `COUNT(DISTINCT ...)`. Os dados só **desmentem** uma regra; quem confirma é a pessoa que conhece o assunto.
6. Junte de volta e compare com o original.

## Para fazer hoje
- [ ] Rodei um `COUNT(DISTINCT ...)` para ver se um dado repetido já se contradiz.

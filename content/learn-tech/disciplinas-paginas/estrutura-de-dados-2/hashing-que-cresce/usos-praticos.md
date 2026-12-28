# Hashing que cresce: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O índice hash do PostgreSQL
O PostgreSQL é um banco de dados. Um dos índices dele é uma tabela hash guardada em arquivo, e ela cresce **um balde de cada vez**. Quando entra um balde novo, exatamente um balde antigo se divide.

É o desenho deste capítulo:

| No capítulo | No PostgreSQL |
|---|---|
| limite de carga | divide quando há mais chaves que o planejado por balde |
| balde da vez | o número do balde antigo sai do número do novo, com uma máscara de bits |
| extras | páginas extras, ligadas ao balde |

A documentação avisa que o número de baldes **não diminui**. Para encolher, é preciso refazer o índice. A `TabelaLinear` daqui também não diminui.

O nome "hashing linear" não aparece nas páginas que lemos. A comparação é nossa, a partir do código.

**Fontes:** [Hash Indexes](https://www.postgresql.org/docs/current/hash-index.html), na documentação, o [README](https://github.com/postgres/postgres/blob/master/src/backend/access/hash/README) do código e a função `_hash_expandtable`, em [hashpage.c](https://github.com/postgres/postgres/blob/master/src/backend/access/hash/hashpage.c)

## 2. Pastas com muitos arquivos, no GFS2
O GFS2 é um sistema de arquivos do Linux. Uma pasta pequena guarda a lista de nomes junto dos próprios dados dela. Quando a lista cresce, a pasta passa a usar **hashing extensível**:
- o diretório é um vetor de ponteiros para blocos;
- várias entradas podem apontar para o mesmo bloco;
- os **primeiros bits** do hash do nome dizem a entrada;
- quando um bloco enche, o vetor pode dobrar.

O vetor tem um tamanho máximo. Depois dele, os blocos cheios ganham uma lista de extras. É a saída para o caso em que os bits não bastam para separar.

**Fonte:** [dir.c](https://github.com/torvalds/linux/blob/master/fs/gfs2/dir.c), no código do Linux: o comentário do começo e, para os primeiros bits, a função `gfs2_dirent_search`

## 3. O Redis cresce aos poucos
O Redis guarda dados na memória e atende muitos programas ao mesmo tempo. Se ele parasse para copiar milhões de chaves, todos esperariam.

Ele escolheu outra saída: por um tempo, ficam **duas tabelas**, a antiga e a nova.
- Cada passo leva as chaves de uma posição da tabela antiga para a nova.
- Esses passos acontecem junto com as buscas e as mudanças comuns.
- A busca olha a tabela antiga e, se não achar, a nova.
- Chave nova entra direto na tabela nova.

O trabalho é o mesmo de crescer de uma vez, mas repartido. O preço é ter duas tabelas na memória enquanto a mudança não termina.

**Fonte:** o código do Redis 7.2, [dict.c](https://github.com/redis/redis/blob/7.2/src/dict.c)

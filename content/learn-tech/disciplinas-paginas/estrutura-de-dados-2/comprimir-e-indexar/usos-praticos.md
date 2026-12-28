# Comprimir e indexar: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O gzip usa o LZ77 e o Huffman juntos
O DEFLATE é o formato de compressão que o `gzip` usa. A norma dele diz como as duas ideias se combinam: primeiro, os trechos repetidos viram pares de tamanho e distância; depois, o Huffman comprime as letras e os pares.

Alguns limites, para comparar com o código do capítulo:

| \ | No DEFLATE | No código daqui |
|---|---|---|
| Voltar até | 32.768 bytes | 4.095 letras |
| Copiar | de 3 a 258 bytes | de 0 a 255 letras |

A cópia que passa do fim também vale lá: a norma dá o exemplo de copiar 5 voltando 2. E, quando comprimir não ajuda, existe um tipo de bloco **sem compressão**.

**Fonte:** [RFC 1951](https://www.rfc-editor.org/rfc/rfc1951.txt), a norma do DEFLATE

## 2. A tabela de Huffman pode ir só com os tamanhos
O capítulo avisa que a tabela precisa ir junto. O DEFLATE faz isso com pouco espaço: guarda só **quantos bits** tem o código de cada letra.

Isso basta porque há uma regra. Os códigos curtos vêm antes dos longos. Os de mesmo tamanho são números seguidos, na ordem das letras. Para `ARARAQUARA`, os tamanhos são A 1, Q 3, R 2 e U 3, e a regra dá:

| Letra | A | R | Q | U |
|---|---|---|---|---|
| Código | 0 | 10 | 110 | 111 |

Os códigos não são os mesmos da nossa árvore, mas os tamanhos são. O total continua em 17 bits.

**Fonte:** [RFC 1951](https://www.rfc-editor.org/rfc/rfc1951.txt), seção 3.2.2. O exemplo é nosso

## 3. A busca de texto do SQLite
O SQLite é um banco de dados que cabe num arquivo. O módulo FTS5 dele procura palavras em muitos textos, com um índice que guarda, para cada palavra, a linha, a coluna e a posição:
```sql
CREATE VIRTUAL TABLE notas USING fts5(texto);
SELECT * FROM notas WHERE notas MATCH 'gato AND queijo';
SELECT * FROM notas WHERE notas MATCH '"rato viu"';
```

Dá para guardar menos com a opção `detail`. Num teste da documentação, o índice completo tem 743 MiB. Só com a linha e a coluna, 340. Só com a linha, 134. O preço é o que o capítulo mostra: **sem as posições, não há busca por frase**.

**Fonte:** [SQLite, FTS5](https://www.sqlite.org/fts5.html)

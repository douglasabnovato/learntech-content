# Exemplo
A biblioteca da demonstração, no SQLite. Baixe os dois arquivos para a mesma pasta:
- [biblioteca.js](/fundamentos-da-web/banco-de-dados-e-sql/exemplo/biblioteca.js): as tabelas e os dados, os mesmos da demonstração;
- [principal.mjs](/fundamentos-da-web/banco-de-dados-e-sql/exemplo/principal.mjs): abre o banco, procura e empresta.

Com o Node 22, no Git Bash, dentro da pasta:
```bash
node principal.mjs
```
O Node avisa que o SQLite dele é experimental. O exemplo não grava nada no disco.

## O banco da demonstração
Ele foi escrito para a aula e entende uma parte do SQL. Segue o SQLite, e é mais rigoroso em três pontos:
- recusa coluna fora do `GROUP BY`;
- recusa comparar número com texto e guardar um tipo no lugar do outro;
- não aceita no `WHERE` um apelido dado no `SELECT`.

A divisão dá a fração, como no MySQL. Ele não faz índices, `VIEW` nem funções de data.

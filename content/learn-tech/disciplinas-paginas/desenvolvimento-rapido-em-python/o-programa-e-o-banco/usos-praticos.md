# O programa e o banco: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O mesmo texto em muitos sites
O registro da CWE sobre injeção de SQL lembra um caso de 2008: um mesmo texto de ataque funcionou contra muitos programas diferentes e atingiu um grande número de servidores. Ninguém precisou estudar cada site.

**O que fazer:** não conte com “meu programa é pequeno, ninguém vai olhar”. Procure hoje os comandos montados com texto e troque por marcadores.

**Fonte:** [CWE-89, injeção de SQL](https://cwe.mitre.org/data/definitions/89.html)
## 2. O banco como arquivo do programa
O SQLite sugere usar o banco no lugar de um formato inventado para salvar o trabalho. Uma vantagem: o programa carrega só o que a primeira tela precisa, em vez de ler o arquivo todo.

**O que fazer:** se o seu programa salva tudo num arquivo e demora a abrir, experimente um `.db` com as mesmas informações.

**Fonte:** [SQLite como formato de arquivo](https://www.sqlite.org/appfileformat.html)
## 3. A chave do salão de festas
**Exemplo nosso:** o condomínio anotava as reservas num caderno. Dois vizinhos marcaram o mesmo sábado, em páginas diferentes. Numa tabela com “um dia, uma reserva”, a segunda nem entraria.

**O que fazer:** escolha uma regra que hoje depende de alguém lembrar. Veja se o banco pode garanti-la com um `UNIQUE`.

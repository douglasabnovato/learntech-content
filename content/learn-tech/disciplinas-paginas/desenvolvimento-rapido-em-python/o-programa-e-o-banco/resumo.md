# O programa e o banco

O caderno em arquivo cresceu, e Dona Célia quer marcar a devolução. Mudar uma linha no meio de um arquivo é trabalhoso; para um banco, é a tarefa do dia. O desenho das tabelas e o SQL estão em Banco de Dados. Aqui, a conversa entre o Python e o banco.

## A ideia central: quatro momentos

| Momento | No `sqlite3` |
|---|---|
| conectar | `banco = sqlite3.connect('caderno.db')` |
| pedir | `banco.execute(comando, valores)` |
| receber | `.fetchone()`, `.fetchall()` ou um `for` |
| confirmar ou desistir | `with banco:` |

O `sqlite3` vem com o Python, e o banco é um arquivo só. Outros bancos usam bibliotecas próprias, que seguem o mesmo jeito de usar, combinado na [PEP 249](https://peps.python.org/pep-0249/). Muda a conexão e, às vezes, o sinal que marca o valor.

**A regra que não se quebra:** o valor nunca é colado dentro do comando. Vai separado, no lugar de um `?`.

## Exemplo completo: emprestar, procurar, devolver
```python
import sqlite3

banco = sqlite3.connect(':memory:')
banco.execute('PRAGMA foreign_keys = ON')
with banco:
    banco.execute('CREATE TABLE livro (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL UNIQUE)')
    banco.execute('''CREATE TABLE emprestimo (
        id INTEGER PRIMARY KEY,
        livro_id INTEGER NOT NULL REFERENCES livro (id),
        pessoa TEXT NOT NULL,
        saiu TEXT NOT NULL,
        voltou TEXT)''')
    banco.execute('''CREATE UNIQUE INDEX um_por_vez
        ON emprestimo (livro_id) WHERE voltou IS NULL''')
    banco.executemany('INSERT INTO livro (titulo) VALUES (?)', [('Iracema',), ('Helena',)])
print(banco.execute('SELECT COUNT(*) FROM livro').fetchone())
```
```tela
(2,)
```

Usamos `':memory:'`, um banco que some ao fechar, para testar à vontade. No programa, vai o nome do arquivo. O índice `um_por_vez` garante uma regra do balcão: um livro não sai duas vezes sem voltar.

```python
def emprestar(banco, titulo, pessoa, dia):
    livro = banco.execute('SELECT id FROM livro WHERE titulo = ?', (titulo,)).fetchone()
    if livro is None:
        raise ValueError(f'Não achei o livro "{titulo}".')
    try:
        with banco:
            banco.execute('INSERT INTO emprestimo (livro_id, pessoa, saiu) VALUES (?, ?, ?)',
                          (livro[0], pessoa, dia))
    except sqlite3.IntegrityError:
        raise ValueError(f'"{titulo}" já está emprestado.') from None

def com_quem_esta(banco, titulo):
    linha = banco.execute('''SELECT e.pessoa FROM emprestimo e JOIN livro l ON l.id = e.livro_id
        WHERE l.titulo = ? AND e.voltou IS NULL''', (titulo,)).fetchone()
    return linha[0] if linha else None

def devolver(banco, titulo, dia):
    with banco:
        mudou = banco.execute('''UPDATE emprestimo SET voltou = ?
            WHERE voltou IS NULL AND livro_id = (SELECT id FROM livro WHERE titulo = ?)''', (dia, titulo))
    return mudou.rowcount == 1

emprestar(banco, 'Iracema', 'Beto', '2026-05-10')
print(com_quem_esta(banco, 'Iracema'))
try:
    emprestar(banco, 'Iracema', 'Ana', '2026-05-11')
except ValueError as erro:
    print(erro)
print(devolver(banco, 'Iracema', '2026-05-12'), devolver(banco, 'Iracema', '2026-05-12'))
print(com_quem_esta(banco, 'Iracema'))
```
```tela
Beto
"Iracema" já está emprestado.
True False
None
```

A pergunta de dez minutos agora tem resposta na hora. O `IntegrityError` é do banco; "já está emprestado" é da pessoa. **Traduzir o erro** é trabalho de quem programa.

**Confirmar não é fechar.** O `with banco:` confirma, ou desfaz se houver erro. A conexão continua aberta, e quem fecha é você:

```python
outro = sqlite3.connect(':memory:')
with outro:
    outro.execute('CREATE TABLE aviso (texto TEXT)')
print(outro.execute('SELECT COUNT(*) FROM aviso').fetchone())
outro.close()
try:
    outro.execute('SELECT 1')
except sqlite3.ProgrammingError as erro:
    print(erro)
```
```tela
(0,)
Cannot operate on a closed database.
```

Depois do `with`, a consulta ainda funcionou. Só o `close` encerrou.

## Passo a passo
1. Desenhe as tabelas no papel, com as regras.
2. Crie o banco em memória e teste as funções nele.
3. Escreva uma função para cada tarefa do balcão, com o nome da tarefa.
4. Use `?` em todos os valores.
5. Ponha cada mudança num `with banco:`.
6. Traduza os erros esperados.
7. Só então ligue a tela.

## Para fazer hoje
- [ ] Procurei no meu código um comando SQL montado com texto e troquei por `?`.

# O cadastro inteiro

Temos arquivo, texto limpo, banco e janela. Falta juntar sem fazer um nó. O segredo é a tela **não saber** do banco, e as regras não saberem da tela.

## A ideia central: três camadas

| Camada | Sabe | Não sabe |
|---|---|---|
| tela | onde fica o botão, que mensagem mostrar | SQL |
| regras | prazo, atraso, "um por vez" | se é janela ou site |
| dados | tabelas e comandos | o que é um botão |

Cada uma conversa só com a vizinha. Se a tela mudar, as regras ficam.

## Exemplo completo: o caderno
**As regras e os dados.** Uma classe com as tarefas do balcão. O dia de hoje **entra como parâmetro**, para o teste não depender do calendário:

```python
import sqlite3
from datetime import date, timedelta

PRAZO = timedelta(days=14)

class Caderno:
    def __init__(self, caminho=':memory:'):
        self.banco = sqlite3.connect(caminho)
        with self.banco:
            self.banco.execute('''CREATE TABLE IF NOT EXISTS emprestimo (
                id INTEGER PRIMARY KEY, livro TEXT NOT NULL, pessoa TEXT NOT NULL,
                saiu TEXT NOT NULL, voltou TEXT)''')
            self.banco.execute('''CREATE UNIQUE INDEX IF NOT EXISTS um_por_vez
                ON emprestimo (livro) WHERE voltou IS NULL''')

    def emprestar(self, livro, pessoa, hoje):
        livro, pessoa = ' '.join(livro.split()), ' '.join(pessoa.split())
        if not livro or not pessoa:
            raise ValueError('Preencha o livro e a pessoa.')
        try:
            with self.banco:
                self.banco.execute('INSERT INTO emprestimo (livro, pessoa, saiu) VALUES (?, ?, ?)',
                                   (livro, pessoa, hoje.isoformat()))
        except sqlite3.IntegrityError:
            raise ValueError(f'"{livro}" já está emprestado.') from None
        return hoje + PRAZO

    def devolver(self, numero, hoje):
        with self.banco:
            feito = self.banco.execute('UPDATE emprestimo SET voltou = ? WHERE id = ? AND voltou IS NULL',
                                       (hoje.isoformat(), numero))
        return feito.rowcount == 1

    def fora(self, hoje, busca=''):
        linhas = self.banco.execute('SELECT id, livro, pessoa, saiu FROM emprestimo WHERE voltou IS NULL ORDER BY saiu, id')
        for numero, livro, pessoa, saiu in linhas:
            if busca.casefold() in livro.casefold():
                atraso = (hoje - (date.fromisoformat(saiu) + PRAZO)).days
                yield numero, livro, pessoa, max(0, atraso)
```

**O teste, sem janela nenhuma:**

```python
c = Caderno()
print(c.emprestar(' Iracema ', 'Beto', date(2026, 5, 1)))
c.emprestar('Helena', 'Ana', date(2026, 5, 10))
print(list(c.fora(date(2026, 5, 18))))
print(list(c.fora(date(2026, 5, 18), 'HEL')))
print(c.devolver(1, date(2026, 5, 18)), c.devolver(1, date(2026, 5, 18)))
print([livro for _, livro, _, _ in c.fora(date(2026, 5, 18))])
```
```tela
2026-05-15
[(1, 'Iracema', 'Beto', 3), (2, 'Helena', 'Ana', 0)]
[(2, 'Helena', 'Ana', 0)]
True False
['Helena']
```

**A tela.** Fina: pega o que a pessoa digitou, chama o caderno e mostra. Como no [capítulo 5](/disciplinas/desenvolvimento-rapido-em-python/uma-janela-que-espera), a janela não foi executada por nós.

```py
import tkinter as tk
from datetime import date
from tkinter import ttk

class Tela:
    def __init__(self, janela, caderno):
        self.caderno = caderno
        self.livro, self.pessoa = tk.StringVar(), tk.StringVar()
        self.aviso = tk.StringVar()
        janela.title('Caderno de empréstimos')
        for linha, (nome, valor) in enumerate([('Livro', self.livro), ('Pessoa', self.pessoa)]):
            ttk.Label(janela, text=nome).grid(row=linha, column=0, padx=8, pady=4)
            ttk.Entry(janela, textvariable=valor, width=30).grid(row=linha, column=1, sticky='ew')
        ttk.Button(janela, text='Emprestar', command=self.emprestar).grid(row=0, column=2, padx=8)
        ttk.Button(janela, text='Devolver', command=self.devolver).grid(row=1, column=2, padx=8)
        ttk.Label(janela, textvariable=self.aviso).grid(row=2, column=0, columnspan=3, pady=4)
        self.lista = ttk.Treeview(janela, columns=('livro', 'pessoa', 'situacao'), show='headings')
        for coluna, titulo in [('livro', 'Livro'), ('pessoa', 'Pessoa'), ('situacao', 'Situação')]:
            self.lista.heading(coluna, text=titulo)
        self.lista.grid(row=3, column=0, columnspan=3, sticky='nsew')
        janela.columnconfigure(1, weight=1)
        janela.rowconfigure(3, weight=1)
        self.atualizar()

    def emprestar(self):
        try:
            vence = self.caderno.emprestar(self.livro.get(), self.pessoa.get(), date.today())
        except ValueError as erro:
            self.aviso.set(str(erro))
            return
        self.aviso.set(f'Emprestado. Volta até {vence:%d/%m/%Y}.')
        self.livro.set('')
        self.pessoa.set('')
        self.atualizar()

    def devolver(self):
        escolhido = self.lista.selection()
        if not escolhido:
            self.aviso.set('Escolha um livro na lista.')
            return
        self.caderno.devolver(int(escolhido[0]), date.today())
        self.aviso.set('Devolvido.')
        self.atualizar()

    def atualizar(self):
        self.lista.delete(*self.lista.get_children())
        for numero, livro, pessoa, atraso in self.caderno.fora(date.today()):
            situacao = f'{atraso} dia(s) de atraso' if atraso else 'no prazo'
            self.lista.insert('', 'end', iid=str(numero), values=(livro, pessoa, situacao))

if __name__ == '__main__':
    janela = tk.Tk()
    caderno = Caderno('caderno.db')
    Tela(janela, caderno)
    janela.mainloop()
    caderno.banco.close()
```

Quando dá erro, os campos **não** são limpos: a pessoa corrige só o que falta. A situação sai escrita, e não só pintada.

## Passo a passo
1. Liste as tarefas do balcão, com verbos: emprestar, devolver, procurar.
2. Escreva uma função para cada uma, sem tela.
3. Teste o caso comum, o vazio e o repetido.
4. Monte a tela só com chamadas a essas funções.
5. Depois de cada mudança, atualize a lista.
6. Use por um dia com dados de mentira. Depois, com os de verdade e com cópia de segurança.

## Para fazer hoje
- [ ] Tirei uma regra de dentro de um botão e a testei sozinha.

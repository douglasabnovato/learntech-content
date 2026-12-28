# Uma janela

Dona Célia não vai digitar comandos. Ela precisa de um campo, um botão e uma resposta grande. Vamos usar o `tkinter`, a ferramenta de janelas que acompanha o Python.

> **O que foi testado.** O código das janelas não foi executado por nós: ele precisa de um computador com tela. A escrita foi conferida pelo Python, e o comportamento descrito vem da [documentação](https://docs.python.org/3/library/tkinter.html).

## A ideia central: o programa espera
Num programa de linha de comando, o código manda: pergunta, responde, acaba. Numa janela, **quem manda é a pessoa**. O programa monta a tela e entra num laço que espera: um clique, uma tecla, um fechar.

| Peça | Serve para |
|---|---|
| `Tk` | a janela |
| `ttk.Label` | um texto |
| `ttk.Entry` | um campo |
| `ttk.Button` | um botão, com a função que ele chama |
| `ttk.Treeview` | uma lista com colunas |
| `StringVar` | um valor ligado ao campo: muda um, muda o outro |
| `grid` | pôr cada peça numa linha e numa coluna |
| `mainloop` | começar a esperar |

## Exemplo completo: com quem está?
Primeiro, o desenho no papel:

```
Livro: [______________] [Procurar]
Está com Beto.
```

Depois, a janela:

```py
import tkinter as tk
from tkinter import ttk

def abrir(com_quem_esta):
    janela = tk.Tk()
    janela.title('Caderno de empréstimos')
    livro = tk.StringVar()
    resposta = tk.StringVar(value='Digite o nome do livro.')

    def procurar(evento=None):
        pessoa = com_quem_esta(livro.get().strip())
        resposta.set(f'Está com {pessoa}.' if pessoa else 'Não está emprestado.')

    ttk.Label(janela, text='Livro:').grid(row=0, column=0, padx=8, pady=8)
    campo = ttk.Entry(janela, textvariable=livro, width=30)
    campo.grid(row=0, column=1, sticky='ew')
    ttk.Button(janela, text='Procurar', command=procurar).grid(row=0, column=2, padx=8)
    ttk.Label(janela, textvariable=resposta).grid(row=1, column=0, columnspan=3, pady=8)

    janela.columnconfigure(1, weight=1)
    campo.bind('<Return>', procurar)
    campo.focus()
    janela.mainloop()

if __name__ == '__main__':
    abrir({'Iracema': 'Beto'}.get)
```

Repare em quatro escolhas:
- `command=procurar`, **sem parênteses**. Com eles, a função rodaria na hora de montar, e não no clique.
- A tecla *Enter* faz o mesmo que o botão, e o cursor já nasce no campo. Quem atende não larga o teclado.
- A janela **recebe** a função de busca. Hoje é um dicionário de teste; amanhã, o banco. A tela não muda.
- `weight=1` deixa a coluna do campo crescer com a janela.

## Outras peças

| Peça | Use quando |
|---|---|
| `ttk.Checkbutton` | sim ou não |
| `ttk.Radiobutton` | uma escolha entre poucas, todas à vista |
| `ttk.Combobox` | uma escolha numa lista maior |
| `ttk.Scale` | um valor aproximado, como o volume |
| `tk.Text` | um texto de várias linhas |
| `tkinter.messagebox` | um aviso que precisa parar tudo |

O campo livre é o último recurso: o que a pessoa escolhe não vem torto.

## Cuidado com o material
O texto da disciplina manda instalar com `pip install tkinter`. Não é por aí: o `tkinter` é um módulo do próprio Python. Ele é opcional; se faltar na sua instalação, a documentação manda procurar quem a distribuiu. Teste com o comando abaixo, que abre uma janela pequena.

```
python -m tkinter
```

O material também apresenta outras ferramentas, como Kivy, PyQt e wxPython. Elas são instaladas à parte e têm cada uma a sua licença. Confira a página oficial antes de escolher.

## Passo a passo
1. Desenhe no papel e escreva o que acontece em cada clique.
2. Faça as funções da tarefa, sem tela, e teste.
3. Monte as peças com `grid`, uma linha por vez.
4. Ligue os botões às funções.
5. Use só o teclado: *Tab*, *Enter*, *Esc*.
6. Aumente a letra e a janela. Algo some?
7. Chame alguém para usar sem ajuda.

## Para fazer hoje
- [ ] Desenhei uma tela no papel e escrevi o que acontece em cada clique.

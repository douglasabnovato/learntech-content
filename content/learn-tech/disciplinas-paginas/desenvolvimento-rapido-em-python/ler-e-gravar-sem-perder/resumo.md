# Ler e gravar sem perder

A volta 1 do caderno cabe num arquivo. O programa fecha, o computador desliga, e a informação continua lá. Se ninguém a estragar no caminho.

## A ideia central: abrir, usar, fechar

| Modo | Faz | Cuidado |
|---|---|---|
| `'r'` | lê | dá erro se o arquivo não existe |
| `'w'` | escreve do zero | **apaga o que havia**, já ao abrir |
| `'a'` | acrescenta no fim | não corrige o que está no meio |
| `'x'` | cria | dá erro se já existe: protege |

Duas regras valem sempre: use `with`, que fecha o arquivo mesmo quando algo dá errado, e diga a codificação, `encoding='utf-8'`.

## Exemplo completo: o caderno num arquivo
Um título pode ter vírgula. Por isso usamos o módulo `csv`, que cuida das aspas:

```python
import csv

def gravar(caminho, emprestimos):
    with open(caminho, 'w', encoding='utf-8', newline='') as arquivo:
        csv.writer(arquivo).writerows(emprestimos)

def ler(caminho):
    with open(caminho, encoding='utf-8', newline='') as arquivo:
        return [tuple(linha) for linha in csv.reader(arquivo)]

gravar('caderno.csv', [
    ('Iracema', 'Beto', '2026-05-10'),
    ('Sagarana, 1ª parte', 'Ana', '2026-05-02'),
])
print(ler('caderno.csv'))
print(open('caderno.csv', encoding='utf-8').read().splitlines()[1])
```
```tela
[('Iracema', 'Beto', '2026-05-10'), ('Sagarana, 1ª parte', 'Ana', '2026-05-02')]
"Sagarana, 1ª parte",Ana,2026-05-02
```

As aspas entraram sozinhas. O `newline=''` é um pedido da [documentação do `csv`](https://docs.python.org/3/library/csv.html): sem ele, podem aparecer linhas em branco.

**No primeiro dia não há arquivo.** Isso não é defeito; é o começo:

```python
def ler_ou_comecar(caminho):
    try:
        return ler(caminho)
    except FileNotFoundError:
        return []

print(ler_ou_comecar('nao-existe.csv'))
```
```tela
[]
```

Só o erro esperado é tratado. Um arquivo sem permissão continua avisando, e é bom que avise: tratá-lo como vazio levaria a gravar por cima.

**Gravar sem estragar o antigo.** Com `'w'`, o arquivo fica vazio **antes** de receber os dados novos. Se a energia cair nesse instante, perde-se tudo. O conserto: gravar ao lado e trocar no fim.

```python
import os

def gravar_seguro(caminho, emprestimos):
    provisorio = caminho + '.novo'
    with open(provisorio, 'w', encoding='utf-8', newline='') as arquivo:
        csv.writer(arquivo).writerows(emprestimos)
        arquivo.flush()
        os.fsync(arquivo.fileno())
    os.replace(provisorio, caminho)

try:
    gravar_seguro('caderno.csv', [('Helena', 'Caio', '2026-05-12'), 7])
except csv.Error as erro:
    print('não gravou:', erro)
print(len(ler('caderno.csv')), os.path.exists('caderno.csv.novo'))
```
```tela
não gravou: iterable expected, not int
2 True
```

A gravação falhou no meio, e o caderno antigo continua com as duas linhas. A troca é o último passo.

Três detalhes sustentam a promessa:
- **`flush` e `os.fsync`, nesta ordem.** O texto passa pela memória do Python e pela do sistema antes de chegar ao disco. Os dois juntos pedem que ele chegue lá **antes** da troca. Sem isso, a troca poderia valer e o conteúdo não.
- **O `.novo` pode sobrar,** como o `True` mostra. Ele está incompleto: nunca leia dele. A próxima gravação escreve por cima.
- **No Windows, a planilha aberta impede a troca.** Se o caderno estiver aberto no Excel, o `os.replace` dá `PermissionError`. O antigo fica inteiro, e o novo fica no `.novo`. Avise com palavras:

```py
try:
    gravar_seguro('caderno.csv', emprestimos)
except PermissionError:
    print('Não consegui gravar. Feche a planilha do caderno e tente de novo.')
```

## Além do texto: bytes e pastas
Uma foto ou um PDF não é texto. Abra com `'rb'` para ler e `'wb'` para gravar, **sem** `encoding`: vêm os bytes, como estão. É também o jeito certo de copiar qualquer arquivo.

O `pathlib` cuida de pastas e caminhos em qualquer sistema:

```python
from pathlib import Path

pasta = Path('copias')
pasta.mkdir(exist_ok=True)
copia = pasta / 'caderno-2026-05-12.csv'
copia.write_bytes(Path('caderno.csv').read_bytes())
for nome in sorted(p.name for p in pasta.glob('*.csv')):
    print(nome, (pasta / nome).read_bytes() == Path('caderno.csv').read_bytes())
```
```tela
caderno-2026-05-12.csv True
```

A cópia tem a data no nome e foi comparada com o original. Uma cópia que ninguém conferiu é só uma esperança.

## Passo a passo
1. Decida o formato antes: que colunas, em que ordem, e como se escreve a data.
2. Leia com `with` e `encoding`.
3. Trate só o erro que você espera.
4. Grave ao lado, com `flush` e `os.fsync`, e troque com `os.replace`.
5. Leia de volta e compare a quantidade.
6. Guarde uma cópia com a data no nome, em outro lugar.

## Para fazer hoje
- [ ] Gravei uma lista minha em CSV, li de volta e comparei a quantidade.

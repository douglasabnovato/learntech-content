# Quem descobre avisa

Arquivo que não existe, número digitado com letra, rede fora do ar. O erro faz parte do programa. A questão é **quem** sabe o que fazer com ele.

## A ideia central: quem descobre avisa, quem sabe resolve

| Palavra | O que faz | Quando usar |
|---|---|---|
| `raise` | avisa que não dá para continuar | na função que descobriu o problema |
| `try` | marca o trecho que pode falhar | o menor trecho possível |
| `except Tipo` | trata um problema conhecido | onde existe algo útil a fazer |
| `else` | roda se nada falhou | o resto do caminho feliz |
| `finally` | roda sempre | fechar, soltar, desligar |

Um erro não tratado sobe de função em função até alguém tratar. Se ninguém trata, o programa para e mostra o caminho. Isso é bom: um erro visível é mais barato que um dado errado gravado.

## Exemplo completo: importar uma lista cheia de problemas
Chegou uma lista de produtos, um por linha: nome, ponto e vírgula, preço em centavos. Algumas linhas estão erradas. Queremos aproveitar as boas e **dizer** o que houve com as outras.

```python
class LinhaInvalida(Exception):
    pass

def ler_linha(linha):
    partes = linha.split(';')
    if len(partes) != 2:
        raise LinhaInvalida('esperava nome;preço')
    nome, preco = partes[0].strip(), partes[1].strip()
    if not nome:
        raise LinhaInvalida('falta o nome')
    try:
        centavos = int(preco)
    except ValueError as erro:
        raise LinhaInvalida(f'preço não é número: {preco!r}') from erro
    if centavos <= 0:
        raise LinhaInvalida('o preço precisa ser maior que zero')
    return nome, centavos

def importar(linhas):
    bons, ruins = [], []
    for numero, linha in enumerate(linhas, start=1):
        try:
            bons.append(ler_linha(linha))
        except LinhaInvalida as erro:
            ruins.append(f'linha {numero}: {erro}')
    return bons, ruins

bons, ruins = importar(['banana;450', 'maçã', ';300', 'uva;dez', 'pera;-5', 'manga; 700'])
print(bons)
print('\n'.join(ruins))
```
```tela
[('banana', 450), ('manga', 700)]
linha 2: esperava nome;preço
linha 3: falta o nome
linha 4: preço não é número: 'dez'
linha 5: o preço precisa ser maior que zero
```

`ler_linha` descobre e avisa. `importar` sabe o que fazer: anotar e seguir. Um defeito nosso, como um nome escrito errado, **não** é `LinhaInvalida`, e continua aparecendo. O `from erro` guarda a causa, para quem for investigar.

## Módulos: cada assunto no seu arquivo
Um arquivo `.py` é um módulo. Ao importar, o Python **executa** o arquivo inteiro, uma vez. Por isso o que só vale quando ele é o programa principal fica assim:

```python
def principal():
    print('rodando como programa')

if __name__ == '__main__':
    principal()
```
```tela
rodando como programa
```

Quem escreve `import` nesse arquivo ganha a função, sem disparar o programa.

## Passo a passo
1. Rode o caso ruim sem `try` e leia a última linha do erro: ela traz o tipo e o motivo.
2. Pergunte: aqui existe algo útil a fazer? Se não, deixe subir.
3. Ponha no `try` só a linha que falha.
4. Trate o tipo exato. Nunca deixe o `except` vazio com `pass`.
5. Escreva a mensagem para quem vai consertar: o que era esperado, o que veio e onde.
6. Teste o caminho do erro, como o do acerto.

## Para fazer hoje
- [ ] Troquei um `except:` sem tipo pelo erro exato que eu esperava.

# Texto que veio torto

Dona Célia digita "  iracema ", "IRACEMA" e "Iracema". Para ela, é o mesmo livro. Para o programa, são três. Este capítulo limpa o que chega e recusa, com educação, o que não dá para entender.

## A ideia central: limpar, conferir, guardar

| Etapa | Pergunta | Exemplo |
|---|---|---|
| limpar | o que é só enfeite? | espaços sobrando |
| conferir | faz sentido? | 31 de fevereiro |
| guardar | qual é a forma única? | data em ano-mês-dia |
| mostrar | como a pessoa lê? | 10/05/2026 |

Guarde numa forma só e mostre de outra. Misturar as duas é a origem de boa parte dos defeitos com datas.

O texto em Python **não muda**: cada método devolve um texto novo. `nome.strip()` sozinho, sem guardar o resultado, não faz nada.

## Exemplo completo: receber um empréstimo digitado
```python
import unicodedata
from datetime import date, datetime

def limpar(texto):
    return ' '.join(texto.split())

def chave(texto):
    sem_acento = unicodedata.normalize('NFD', limpar(texto).casefold())
    return ''.join(c for c in sem_acento if not unicodedata.combining(c))

def ler_data(texto):
    return datetime.strptime(limpar(texto), '%d/%m/%Y').date()

print(repr(limpar('  Vidas   secas ')))
print(chave('Memórias Póstumas') == chave(' MEMORIAS  postumas'))
print(ler_data(' 10/05/2026 ').isoformat())
```
```tela
'Vidas secas'
True
2026-05-10
```

- `split()` sem nada corta em qualquer espaço, e `' '.join` junta com um só.
- A **chave** serve para comparar. O que se mostra é o texto limpo, com os acentos.
- `strptime` confere a data de verdade:

```python
def receber(livro, pessoa, dia):
    problemas = []
    if not limpar(livro):
        problemas.append('Escreva o nome do livro.')
    if not limpar(pessoa):
        problemas.append('Escreva o nome da pessoa.')
    try:
        data = ler_data(dia)
    except ValueError:
        problemas.append(f'Não entendi a data "{dia}". Use dia/mês/ano, como 10/05/2026.')
    if problemas:
        raise ValueError(' '.join(problemas))
    return limpar(livro), limpar(pessoa), data

print(receber(' Iracema ', 'Beto', '10/05/2026'))
try:
    receber('', 'Beto', '31/02/2026')
except ValueError as erro:
    print(erro)
```
```tela
('Iracema', 'Beto', datetime.date(2026, 5, 10))
Escreva o nome do livro. Não entendi a data "31/02/2026". Use dia/mês/ano, como 10/05/2026.
```

Os dois problemas saem **juntos**. Avisar um por vez faz a pessoa tentar três vezes.

## Passo a passo
1. Junte dez exemplos de verdade, com os erros que as pessoas cometem.
2. Tire só o que é enfeite. Na dúvida, não tire.
3. Converta para o tipo certo: data vira `date`, quantidade vira `int`.
4. Reúna todos os problemas e mostre de uma vez, dizendo **como** corrigir.
5. Guarde numa forma única.
6. Rode os dez exemplos de novo a cada mudança.

## Para fazer hoje
- [ ] Juntei dez exemplos tortos de um dado e testei a minha limpeza com todos.

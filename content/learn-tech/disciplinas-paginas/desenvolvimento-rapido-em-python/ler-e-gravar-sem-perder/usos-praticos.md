# Ler e gravar sem perder: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O limite que ninguém viu
Em 2020, quase 16 mil casos de covid-19 ficaram fora da contagem na Inglaterra. Segundo a BBC, os dados iam para um formato antigo do Excel, que aceita cerca de 65 mil linhas, e cada teste ocupava várias. O conserto rápido foi dividir em lotes menores.

**O que fazer:** ao passar dados de um lugar a outro, conte as linhas que saíram e as que chegaram. Se não baterem, pare.

**Fonte:** [BBC, os casos que ficaram fora da contagem](https://www.bbc.com/news/technology-54423988)
## 2. Trocar de uma vez só
A documentação do Python diz o que esperar do `os.replace`: se dá certo, a troca é uma operação só, sem meio do caminho. E avisa que pode falhar se os dois arquivos estiverem em discos diferentes.

**O que fazer:** grave o arquivo provisório na mesma pasta do definitivo, e não na pasta temporária do sistema.

**Fonte:** [Python, `os.replace`](https://docs.python.org/3/library/os.html#os.replace)
## 3. A lista da festa
**Exemplo nosso:** a Rita corrigia a lista de convidados sempre no mesmo arquivo. Um dia, salvou a lista vazia por cima. Agora, cada versão tem a data no nome, e a de ontem continua lá.

**O que fazer:** antes de um programa seu mexer num arquivo, faça-o guardar uma cópia com a data no nome.

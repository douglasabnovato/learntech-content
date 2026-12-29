# Onde o arquivo mora: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O banco que se desfaz sozinho
Antes de mudar o arquivo do banco, o SQLite copia para um diário o conteúdo antigo das partes que vai alterar. Se a luz acaba no meio, ele usa o diário para voltar ao que era.

**O que fazer:** achou um arquivo terminado em `-journal` ou `-wal` ao lado do banco? Não o apague, não o renomeie nem o separe do banco: ele pode ter o que falta nos dados. Ao copiar o banco, use a ferramenta de cópia dele.

**Fontes:** [SQLite, como a gravação é tudo ou nada (em inglês)](https://www.sqlite.org/atomiccommit.html) e [SQLite, o arquivo `-wal` (em inglês)](https://www.sqlite.org/wal.html)
## 2. Mandar gravar agora
O comando `sync`, do Linux, manda para o disco o que ainda está só na memória. Se ele recebe o nome de um arquivo, cuida só dele.

**O que fazer:** num script que grava em pen drive, chame o `sync` depois do `cp` e desmonte antes de avisar que terminou. Só diga “pode tirar” no fim.

**Fonte:** [sync(1), manual do Linux (em inglês)](https://man7.org/linux/man-pages/man1/sync.1.html)
## 3. A foto que era só um nome
**Exemplo nosso, inventado:** as fotos da festa foram copiadas para um pen drive, tirado assim que a barra sumiu. Em casa, os nomes estavam lá, e metade das fotos não abria.

**O que fazer:** use “ejetar” antes de tirar o pen drive. Conecte de novo e compare todas com as do telefone. Só apague as do telefone quando houver outra cópia, em outro lugar: pen drive também se perde.

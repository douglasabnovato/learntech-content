# A Joana D'Arc quebrou o sistema: exercícios resolvidos

Teste estas consultas só em bancos seus. Testar em sistemas de outros, sem autorização, pode ser crime.

## O que o banco recebe

### 1. O que chega?
**Enunciado.** Escreva o fim da consulta colada, a partir do `where`, para o nome `O'Brien`.

**Resolução.** `where nome = 'O'Brien'`. O texto acaba em `O`.

### 2. Sem apóstrofo
**Enunciado.** O código é `"where id = " + id`, e a pessoa digita `1 OR 1=1`. O que volta?

**Resolução.** Todas as linhas. Não havia aspas para fechar.

### 3. Qual está certa?
**Enunciado.** `prepare("where nome = '" + nome + "'")` ou `prepare("where nome = ?")`

**Resolução.** A segunda. Usar `prepare` não protege se o texto já chega colado.

### 4. Busca por pedaço
**Enunciado.** Como procurar nomes que contêm `an`, com `?`?

**Resolução.** `where nome like ?`, com o valor `%an%`. Os sinais de porcentagem vão no **valor**.

## Guardar a senha

### 5. Base64
**Enunciado.** `c2VuaGExMjM=` está num banco. O que é?

**Resolução.** `senha123`. Base64 se desfaz numa linha.

### 6. Duas iguais
**Enunciado.** Ana e Bruno usam a mesma senha. O que se vê no banco com SHA-1? E com sal?

**Resolução.** Com SHA-1, o mesmo resumo: descobrir uma é descobrir as duas. Com sal, resumos diferentes.

## O que o sistema conta

### 7. Esqueci a senha
**Enunciado.** Você esqueceu a senha, e o sistema a manda por e-mail. O que isso revela?

**Resolução.** Que ela está guardada de um jeito que dá para ler. O certo é mandar um link com prazo para criar outra.

### 8. A mensagem
**Enunciado.** "Usuário não existe" e "senha errada" são boas mensagens de login?

**Resolução.** Elas contam a um estranho quem tem conta ali. "Nome ou senha não conferem" serve para os dois casos.

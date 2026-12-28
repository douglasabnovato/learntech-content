# Soluções com nome próprio: exercícios resolvidos

Antes de responder com um padrão, pergunte: o que varia aqui?

## Que padrão?

### 1. O frete
**Enunciado.** O frete muda por transportadora, e entram duas por ano. Que padrão ajuda?

**Resolução.** Estratégia: uma regra por transportadora, na tabela.

### 2. Uma regra há cinco anos
**Enunciado.** Só existe uma regra de desconto, há cinco anos. Que padrão usar?

**Resolução.** Nenhum padrão é preciso. Uma função simples basta.

## Os cuidados

### 3. O tipo que não existe
**Enunciado.** Alguém chama `cobrar(5, 'visitante')`, e o tipo não existe. O que deve acontecer?

**Resolução.** Um erro claro. Cobrar zero esconderia o defeito por meses.

### 4. O ouvinte que fica
**Enunciado.** Uma página adiciona um ouvinte cada vez que abre e nunca o tira. O que acontece?

**Resolução.** O mesmo aviso é tratado várias vezes, e a memória cresce. Por isso `ouvir` devolve uma função para **sair**.

### 5. A ordem importa
**Enunciado.** A ordem dos ouvintes importa: o histórico tem de vir antes do e-mail. Observador serve?

**Resolução.** Não bem. Se a ordem importa, há dependência. Escreva os passos em sequência, à vista.

## Tarde demais ou cedo demais

### 6. Oitenta arquivos
**Enunciado.** O banco de dados mudou de fornecedor, e 80 arquivos o chamam direto. O que faltou?

**Resolução.** Um adaptador. Agora, crie-o, leve os arquivos aos poucos e só então troque.

### 7. O adaptador que decide
**Enunciado.** O adaptador ganhou regras de negócio. Qual é o problema disso?

**Resolução.** Ele deveria só traduzir. A regra vai sumir quando o serviço for trocado.

### 8. Quatro padrões para um cadastro
**Enunciado.** Alguém propõe quatro padrões para uma tela de cadastro. O que perguntar?

**Resolução.** "O que varia aqui?" Se a resposta for "nada, por enquanto", comece direto.

# Onde termina a mensagem?: exercícios resolvidos

Conte bytes, e não letras. E pergunte sempre: e se chegar pela metade?

## Bytes e pedaços

### 1. Os bytes de "ação"
**Enunciado.** Quantos bytes vão para a rede com a mensagem "ação", com o tamanho na frente?

**Resolução.** "ç" e "ã" usam dois cada: 6 de texto e 4 de tamanho: **10**.

### 2. Um por vez
**Enunciado.** O servidor TCP aceita, conversa 10 segundos e só então volta a aceitar. Chegam três pessoas juntas. Quanto espera a terceira?

**Resolução.** **20 segundos** para ser atendida. Falta uma tarefa por conversa.

### 3. Vinte bytes
**Enunciado.** Chegam 20 bytes, e a primeira mensagem ocupa 12 com o tamanho. E depois?

**Resolução.** Entrega a primeira, e fica com 8. Se a segunda couber neles, entrega também.

## Repetir e separar

### 4. Debitar três vezes
**Enunciado.** Por UDP, "debite 10 reais", com três tentativas. O que pode dar errado?

**Resolução.** Debitar três vezes, se só as respostas se perderem. Ponha um número no pedido, e faça o servidor ignorar o repetido.

### 5. A quebra de linha
**Enunciado.** Uma mensagem por linha. O texto pode ter quebra de linha. O que fazer?

**Resolução.** Escrever a quebra de outro jeito. Em JSON, ela vira `\n` dentro do texto: uma linha por objeto funciona bem.

### 6. Duas abas
**Enunciado.** Duas abas do mesmo navegador no mesmo site. O que diferencia as conexões?

**Resolução.** A porta de saída, do seu lado, é diferente em cada uma.

## Fim e vazio

### 7. Faltou um pedaço
**Enunciado.** A conexão fechou sem erro no meio da mensagem. Como saber que faltou?

**Resolução.** Pelo tamanho anunciado. Sem ele, você gravaria meio arquivo como se fosse inteiro.

### 8. Tamanho zero
**Enunciado.** Chega uma mensagem com tamanho zero. Isso é um erro?

**Resolução.** Pode ser válida, e o leitor daqui a aceita. Serve de "ainda estou aqui". Decida e escreva.

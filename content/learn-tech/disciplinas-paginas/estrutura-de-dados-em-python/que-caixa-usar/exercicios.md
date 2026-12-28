# Que caixa usar?: exercícios resolvidos

Escolha pela pergunta que o programa faz mais vezes.

## Escolher pela pergunta

### 1. Corretor e navegador
**Enunciado.** Que caixa você usaria num corretor, que só pergunta “esta palavra existe?”? E no botão “voltar” do navegador?

**Resolução.** Um quer saber se está ou não está. O outro volta sempre à última página.

**Resposta:** **`set` no corretor; uma lista usada como pilha no botão**, com `append` e `pop`.

### 2. O pronto-socorro
**Enunciado.** Um pronto-socorro atende por gravidade e, no empate, por chegada. Que caixa, e o que guardar nela?

**Resolução.** Quem sai é sempre “o menor”. Então, 1 deve ser o mais grave.

**Resposta:** **`heapq`, com a tupla (gravidade, chegada, nome)**.

### 3. Vinte contatos
**Enunciado.** Um aplicativo mostra os vinte contatos mais recentes, sem repetir. Que caixa ajuda?

**Resolução.** Contato repetido precisa ir para o fim, e o mais antigo sai quando passa de vinte.

**Resposta:** **`OrderedDict`**: `move_to_end` leva o repetido para o fim, e `popitem(last=False)` tira o mais antigo.

## Entender o heapq

### 4. Está em ordem?
**Enunciado.** `h = [1, 5, 2, 9, 6]` serve ao `heapq`? Está em ordem?

**Resolução.** Compare cada item com os dois que dependem dele: o 1 com 5 e 2, o 5 com 9 e 6.

**Resposta:** **serve, e não está em ordem**. Só o menor tem lugar certo: a posição 0.

### 5. O maior
**Enunciado.** O `heappop` tira o menor. Você precisa tirar sempre o maior, num Python anterior ao 3.14. Como fazer?

**Resolução.** Se o sinal muda, o maior vira o menor.

**Resposta:** **guarde os números com o sinal trocado, e troque de novo ao tirar**. Do 3.14 em diante, há `heappush_max` e `heappop_max`.

### 6. Os dez maiores
**Enunciado.** Uma tela ordena 80 mil pedidos só para mostrar os dez maiores. O que usar?

**Resolução.** Não é preciso pôr todos em ordem.

**Resposta:** **`heapq.nlargest(10, pedidos, key=…)`**, com o campo do valor em `key`.

## Uma caixa ou duas?

### 7. Um dicionário só
**Enunciado.** No guarda-volumes, por que não usar só um dicionário, de armário para etiqueta?

**Resolução.** As duas perguntas mais repetidas são “qual é o menor livre?” e “onde está esta etiqueta?”.

**Resposta:** **porque as duas procurariam armário por armário, e no pior caso olhariam todos**. Com duas caixas, cada pergunta tem a sua.

### 8. A conta que não fecha
**Enunciado.** O programa tirou um armário dos livres, depois viu que a etiqueta já estava em uso e deu erro. O que houve com o armário?

**Resolução.** Ele saiu de uma caixa e não entrou na outra.

**Resposta:** **sumiu: não está livre nem ocupado**. Confira tudo antes de mexer em qualquer caixa.

### 9. Trinta armários
**Enunciado.** O programa tem 30 armários e roda numa loja só. Três caixas são exagero?

**Resolução.** Olhar 30 itens não se nota.

**Resposta:** **pelo tempo, são**. Uma lista resolveria. Só valem se quem mantém o programa também as achar mais claras.

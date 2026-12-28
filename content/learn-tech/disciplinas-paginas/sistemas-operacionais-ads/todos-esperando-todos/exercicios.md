# Todos esperando todos: exercícios resolvidos

O cenário são as coisas que a associação empresta: chave, projetor, som, mesa e notebooks.

## É impasse ou só espera?

### 1. Ana já vai devolver
**Enunciado.** Ana está com a chave e não quer mais nada. Beto espera pela chave. Isso é um impasse?

**Resolução.** Para haver impasse, é preciso um círculo de espera. Ana não espera ninguém.

**Resposta:** **não: é só espera; Ana devolve, e Beto segue**.

### 2. Um em comum
**Enunciado.** Ana pega A e depois B. Beto pega B e depois C. Ninguém mais usa C. Pode haver impasse entre eles?

**Resolução.** Beto pode segurar B enquanto pega C, que está sempre livre para ele. Ele termina e solta B.

**Resposta:** **não: Beto nunca espera por algo que está com Ana, e o círculo não fecha**.

### 3. No corredor
**Enunciado.** Duas pessoas se encontram no corredor e desviam para o mesmo lado, várias vezes seguidas. Que nome tem isso, e como sair?

**Resolução.** Ninguém está parado: os dois cedem, ao mesmo tempo, sempre.

**Resposta:** **cortesia sem fim (*livelock*); cada um espera um tempo sorteado antes de tentar de novo**.

## Quebrar uma condição

### 4. O que o prazo quebra
**Enunciado.** Combinou-se que quem espera mais de um minuto devolve o que tem na mão. Qual das quatro condições isso quebra?

**Resolução.** As condições são: uso exclusivo, segura e espera, ninguém toma e espera em círculo.

**Resposta:** **“ninguém toma”: vencido o prazo, a pessoa abre mão do que tinha**.

### 5. Juntar duas fichas
**Enunciado.** Uma pessoa junta a ficha 12 com a 30. Outra, no mesmo instante, junta a 30 com a 12. Cada junção tranca as duas fichas. Que regra evita o impasse?

**Resolução.** Se cada uma tranca primeiro a que digitou primeiro, as ordens ficam trocadas.

**Resposta:** **trancar sempre primeiro a ficha de número menor, em qualquer ordem que se digite**.

### 6. Tudo ou nada na festa
**Enunciado.** Estão livres só a mesa e a extensão. Som pede extensão e mesa. Milho pede mesa e panela. Quem é atendido, se a regra é tudo ou nada?

**Resolução.** Para Som, as duas estão livres. Para Milho, falta a panela, e então ele não segura nem a mesa.

**Resposta:** **o Som; o Milho não leva nada**.

## Contar e consertar

### 7. Cinco notebooks
**Enunciado.** Há 5 notebooks para dois cursos, e cada curso precisa de no máximo 3. Eles pegam um por vez. Pode travar?

**Resolução.** O pior caso é cada curso com 2, querendo o terceiro. Isso usa 4.

**Resposta:** **não: sobra 1, que deixa um dos cursos terminar e devolver**.

### 8. Quatro notebooks
**Enunciado.** E se fossem 4 notebooks, com os mesmos dois cursos e o mesmo máximo de 3 para cada um?

**Resolução.** No pior caso, cada curso está com 2 e não sobra nenhum.

**Resposta:** **pode travar: os dois querem mais um, e não há**.

### 9. Banco ocupado
**Enunciado.** O aplicativo fez a primeira de duas gravações, e o banco respondeu “ocupado” na segunda. O que fazer com a primeira?

**Resolução.** Ficar com ela na mão é segurar enquanto espera, uma das quatro condições.

**Resposta:** **desfazer a primeira, esperar um pouco e repetir as duas**.

# Só quando pedirem: exercícios resolvidos

O que só entra no plano, o que faz o trabalho começar e o que roda de novo.

## Plano e ação

### 1. Quais são ações?
**Enunciado.** Entre `filter()`, `count()` da tabela inteira, `select()` e `write.parquet()`, quais são ações?

**Resolução.** Pergunte de cada uma: ela devolve outro conjunto, ou pede um resultado? `filter()` e `select()` devolvem outro conjunto. A contagem pede um número, e a gravação, um arquivo.

**Resposta:** **`count()` e `write.parquet()`**. As outras duas só entram no plano.

### 2. Um segundo, e nada gravado
**Enunciado.** O programa terminou em um segundo, sem erro, e não gravou nada. O que provavelmente faltou?

**Resolução.** Ler, filtrar e juntar só anotam. Sem alguém pedindo um resultado, o plano fica no papel.

**Resposta:** **faltou a ação de gravar**. Contar também faria o plano rodar, mas não deixaria arquivo nenhum.

### 3. O erro longe da causa
**Enunciado.** Um erro na regra do filtro só apareceu no `show()`, dez linhas depois. Por quê?

**Resolução.** A regra só rodou quando a ação passou pelos dados. Já um nome de coluna errado costuma aparecer na hora, porque o Spark confere as colunas ao montar o plano.

**Resposta:** **porque a regra só rodou no `show()`**. Procure a causa nas linhas de cima.

## Guardar ou ler de novo

### 4. Quatro ações, uma leitura
**Enunciado.** Um programa faz quatro ações sobre o mesmo conjunto, sem guardar. Quantas vezes o arquivo é lido no Spark de brinquedo do capítulo?

**Resolução.** Lá, cada ação executa o plano desde a leitura. O Spark de verdade reaproveita algumas coisas sozinho, e não convém contar com isso.

**Resposta:** **quatro vezes, uma para cada ação**. Guardando, seria uma.

### 5. Guardar tudo
**Enunciado.** Se guardar evita ler de novo, vale a pena guardar todos os conjuntos na memória?

**Resolução.** Guardar ocupa memória. O que é usado uma vez só não volta a ser pedido e pode expulsar o que seria.

**Resposta:** **não vale**. Guarde o que for usado mais de uma vez, e solte ao terminar.

## Menos viagem

### 6. Filtrar antes ou depois
**Enunciado.** A madrugada, da meia-noite às quatro, é o que interessa. É melhor filtrar antes ou depois de juntar com o cadastro?

**Resolução.** São 4 horas de 24, um sexto das leituras. Filtrando antes, só esse sexto viaja.

**Resposta:** **antes**. O Spark muitas vezes faz essa troca por você, e escrever assim deixa a intenção clara.

### 7. O cadastro pequeno
**Enunciado.** O cadastro tem 80 mil linhas, e as leituras, bilhões. Como juntar os dois sem que as leituras viajem?

**Resolução.** Uma das tabelas tem de ir até a outra. Mande a pequena: uma cópia inteira do cadastro para cada máquina.

**Resposta:** **mandando o cadastro a todas as máquinas**. É a junção por difusão, ou *broadcast join*.

### 8. Trazer um bilhão de linhas
**Enunciado.** Qual é o risco de chamar `collect()` num conjunto de um bilhão de linhas?

**Resolução.** Ele traz tudo para a memória do computador que comanda. Se cada linha tiver 60 caracteres, são 60 GB.

**Resposta:** **falta de memória em quem comanda**. Peça as primeiras linhas, ou grave em arquivo.

### 9. Duzentas mil linhas
**Enunciado.** São 200 mil linhas, e tudo cabe na memória de um computador. Vale usar o Spark?

**Resolução.** Preparar e coordenar várias máquinas tem um custo fixo. Com pouco dado, esse custo passa o da conta.

**Resposta:** **não precisa**. Uma biblioteca de tabelas resolve, como em [A tabela na mão](/disciplinas/big-data-em-python/a-tabela-na-mao).

# Medir a qualidade: exercícios resolvidos

Primeiro a pergunta, depois o número. E sempre uma segunda medida, para o número não enganar.

## Escolher a medida

### 1. Fácil para quem chega
**Enunciado.** O objetivo é “a agenda ser fácil para quem chega”. Que pergunta e que medida você usaria?

**Resolução.** Do objetivo sai a pergunta; da pergunta, a medida mais barata que responde.

**Resposta:** **uma voluntária nova marca um conserto sozinha?** Medida: quantas de cada cinco conseguem em até 1 minuto, sem ajuda.

### 2. O prêmio
**Enunciado.** Seu Nilo quer premiar quem fecha mais consertos no mês. Qual é o risco?

**Resolução.** Com o prêmio, compensa pegar os fáceis e correr. Os mal feitos voltam.

**Resposta:** **melhorar o número sem melhorar o trabalho**. Junte “quantos voltaram em 30 dias”, e não use a medida como prêmio.

### 3. Uma semana de gráficos
**Enunciado.** Vale a pena gastar uma semana montando gráficos antes de medir qualquer coisa?

**Resolução.** O que importa é se o número muda alguma decisão.

**Resposta:** **raramente: comece com uma folha na parede**. Se ela mudar uma decisão, aí se pensa no gráfico.

## Ler o número

### 4. De dez para dois
**Enunciado.** Os defeitos caíram de 10 para 2 neste mês. Dá para comemorar?

**Resolução.** Talvez ninguém tenha testado, ou quase ninguém tenha usado.

**Resposta:** **pergunte antes quanto se testou e quanto se usou**. Zero defeito num sistema parado não diz nada.

### 5. Três em cem, seis em mil
**Enunciado.** A equipe A tem 3 defeitos em 100 linhas de programa. A equipe B tem 6 em 1.000. Quem está pior?

**Resolução.** Por mil linhas: a A tem 30, e a B, 6.

**Resposta:** **por tamanho, a A**. Mas as tarefas são diferentes: compare cada equipe com ela mesma no mês anterior.

## O código e o processo

### 6. Complexidade sete
**Enunciado.** Uma função tem complexidade 7, e o limite sugerido é 10. Ela trata de data, vaga, nome e telefone. Precisa ser dividida?

**Resolução.** O número está dentro do limite. O que chama a atenção são os quatro assuntos.

**Resposta:** **não por causa do número, mas dividir por assunto ajuda**. A medida abre a conversa; quem decide é você.

### 7. Onze funções
**Enunciado.** Uma função de complexidade 12 virou onze funções de complexidade 2. O código melhorou?

**Resolução.** Cada pedaço ficou simples. Agora, para entender uma regra, é preciso pular por onze lugares.

**Resposta:** **o número melhorou; o código, talvez não**. As onze decisões continuam lá, uma em cada.

### 8. Todo mundo chama
**Enunciado.** Muitas funções do programa chamam a função `gravar`. O que isso avisa a quem vai mudar essa função?

**Resolução.** Uma mudança ali chega a todos que a chamam. O nome disso é *fan-in* alto.

**Resposta:** **que mudar `gravar` mexe com muita gente**: teste com cuidado. Já chamar muitas outras é *fan-out*, e costuma deixar a função difícil de entender.

### 9. Teste e auditoria
**Enunciado.** Teste e auditoria são a mesma coisa? O que cada um olha?

**Resolução.** Um roda o programa. O outro pergunta se o combinado foi seguido.

**Resposta:** **não são: o teste olha o produto, e a auditoria, o caminho**. Uma pergunta de auditoria: “todo código foi lido por outra pessoa?”.

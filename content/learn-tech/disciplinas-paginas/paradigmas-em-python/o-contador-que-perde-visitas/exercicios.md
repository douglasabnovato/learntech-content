# O contador que perde visitas: exercícios resolvidos

Somar 1 são dois passos: ler e gravar. Entre um e outro, alguém pode entrar.

## Esperar ou calcular

### 1. Baixar e calcular
**Enunciado.** Um programa baixa 50 páginas da internet. Outro trata 50 imagens com contas pesadas. O que usar em cada caso, no Python comum?

**Resolução.** Baixar é quase só esperar a rede. Calcular ocupa o processador, e no Python comum uma *thread* por vez executa o código.

**Resposta:** ***threads* ou `asyncio` para baixar; processos para calcular**, até perto do número de núcleos.

### 2. Nem com mil núcleos
**Enunciado.** Uma tarefa leva 10 segundos, e 80% dela pode ser dividida. Quanto leva, no melhor caso, com 4 núcleos? E com mil?

**Resolução.** Os 2 segundos que não se dividem ficam. Com 4 núcleos: 2 + 8 ÷ 4. Com mil: 2 + 8 ÷ 1.000.

**Resposta:** **4 segundos com quatro núcleos; pouco mais de 2 com mil**. É a lei de Amdahl.

### 3. O processo vizinho
**Enunciado.** Um processo muda uma variável global. O outro processo vê a mudança?

**Resolução.** Cada processo tem a sua própria memória.

**Resposta:** **não vê: a mudança fica só no primeiro**. Para trocar dados, use uma fila ou devolva o resultado.

## Dividir sem perder

### 4. Cada um conta o seu
**Enunciado.** Quatro tarefas contam 100 visitas cada. Como chegar a 400 sem trava nenhuma?

**Resolução.** Se cada tarefa tem o seu contador, ninguém lê e grava o mesmo número.

**Resposta:** **cada uma devolve a sua parte, e uma só soma no fim**.

### 5. Cedo demais
**Enunciado.** O programa inicia quatro tarefas e imprime o total na linha seguinte, sem `join`. O que pode sair?

**Resolução.** As tarefas ainda podem estar trabalhando quando o total é lido.

**Resposta:** **talvez um valor parcial, diferente a cada vez**. Primeiro espere todas, depois leia.

### 6. A última peça
**Enunciado.** Dois clientes compram a última peça ao mesmo tempo, em dois servidores. Uma trava no programa em Python resolve?

**Resolução.** Cada servidor tem a sua trava, e uma não sabe da outra. O estoque está no banco.

**Resposta:** **não resolve: a regra precisa estar no banco**, num comando que confere e baixa de uma vez: `UPDATE pecas SET estoque = estoque - 1 WHERE id = 7 AND estoque > 0`. Se nenhuma linha mudou, a peça acabou.

## Achar o defeito

### 7. Um espera o outro
**Enunciado.** Ana pega a trava 1 e espera a 2. Beto pega a 2 e espera a 1. O que acontece, e qual é a regra que evita?

**Resolução.** Cada um segura o que o outro quer. Ninguém solta, e ninguém anda.

**Resposta:** **impasse: os dois param; a regra é pegar as travas sempre na mesma ordem**.

### 8. Esperar com a chave na mão
**Enunciado.** Uma tarefa pega a trava e só depois pede uma resposta pela internet, que demora 5 segundos. Qual é o problema?

**Resolução.** Enquanto ela espera a rede, ninguém mais usa o dado protegido.

**Resposta:** **todas as que precisam da trava ficam paradas por 5 segundos**. Peça a resposta antes, e pegue a trava só para ler e gravar.

### 9. Cem testes verdes
**Enunciado.** O teste do contador passou cem vezes. Dá para confiar que não há corrida?

**Resolução.** O defeito depende da ordem em que as tarefas se revezam, e a ordem ruim pode ser rara.

**Resposta:** **não dá: procure no código o dado que duas tarefas leem e gravam**, e veja se está protegido em todos os lugares.

# A tabela na mão: exercícios resolvidos

Quantas linhas vão sair? É a pergunta para fazer antes de cada junção.

## Contar as linhas

### 1. Mil leituras, casas únicas
**Enunciado.** São 1.000 leituras e um cadastro com cada casa uma vez só. Guardando todas as leituras, quantas linhas saem ao juntar?

**Resolução.** Cada leitura acha um par ou nenhum. Com par, sai uma linha. Sem par, ela fica assim mesmo.

**Resposta:** **1.000 linhas**, o mesmo número que entrou.

### 2. Casas que aparecem três vezes
**Enunciado.** Dessas 1.000 leituras, 10 são de casas que aparecem três vezes no cadastro. Quantas linhas saem agora?

**Resolução.** Cada uma das 10 vira 3 linhas, ou seja, 2 a mais. 1.000 + 10 × 2.

**Resposta:** **1.020 linhas**, e nenhum aviso de erro.

### 3. Os totais que batem
**Enunciado.** Depois de juntar, a soma por bairro bate com o total geral. Isso prova que a junção está certa?

**Resolução.** Se as linhas dobraram na junção, os dois totais saem da mesma tabela dobrada. Batem, e os dois estão errados.

**Resposta:** **não prova**. Compare com a soma de antes de juntar.

## Limpar primeiro

### 4. O vazio que virou zero
**Enunciado.** Se um valor que falta entrar na média como zero, ela sobe ou desce? Os outros valores são positivos.

**Resolução.** Com 300 e 500, a média é 400. Com um zero junto, passa a 800 ÷ 3, perto de 267.

**Resposta:** **desce**, porque o vazio conta como uma casa sem consumo.

### 5. Doze e zero zero doze
**Enunciado.** A casa é "0012" no arquivo A e 12 no arquivo B. O que acontece ao juntar pela casa?

**Resolução.** Do jeito que está, uma chave é texto, e a outra, número: o programa pode dar erro ou deixar as linhas sem par. Se as duas forem lidas como número, 0012 vira 12, e elas se encontram.

**Resposta:** **como texto e número, não combinam**. Escolha um formato só para as duas antes de juntar.

### 6. O dono que mudou em junho
**Enunciado.** O dono de uma casa mudou em junho, e o cadastro guarda os dois. Que linha vale para as leituras de maio?

**Resolução.** Em maio, quem morava lá era o antigo. A casa sozinha não basta para escolher entre as duas linhas.

**Resposta:** **a do dono antigo**. Para essa pergunta, a chave é a casa e o período.

## Usar o pandas

### 7. Um total por bairro
**Enunciado.** Na tabela já junta, o que devolve a linha `groupby("bairro")["litros"].sum()`?

**Resolução.** Separa as linhas por bairro, soma os litros de cada grupo e junta os resultados.

**Resposta:** **um total por bairro**: uma linha para cada bairro diferente.

### 8. Pedir só três colunas
**Enunciado.** O arquivo tem muitas colunas, e a conta usa três. Por que pedir só essas três na leitura?

**Resolução.** Só essas três vão para a memória. Num CSV, o programa ainda passa pelo arquivo todo. Num formato por coluna, ele também lê menos, como em [O lago e o depósito](/disciplinas/big-data-em-python/o-lago-e-o-deposito).

**Resposta:** **para gastar menos memória**, com o mesmo resultado.

### 9. Quarenta gigas em dezesseis
**Enunciado.** O arquivo tem 40 GB, e a memória do computador, 16. O pandas serve?

**Resolução.** Inteiro, de uma vez, não cabe. Dá para ler em pedaços e somar, ou escolher poucas colunas.

**Resposta:** **não de uma vez só**. Leia em pedaços, ou use uma ferramenta que não carregue tudo.

# Cada coisa na sua gaveta: exercícios resolvidos

O cenário é a casa de sementes: os pacotes são telas, empréstimos, catálogo, sócios, avisos e, depois do conserto, consultas. A seta sai de quem precisa.

## Ler os desenhos

### 1. Que família?
**Enunciado.** O diagrama de sequência mostra mensagens entre objetos, de cima para baixo. Ele é de estrutura ou de comportamento?

**Resolução.** Estrutura mostra o que existe. Comportamento mostra o que acontece, e em que ordem.

**Resposta:** **comportamento: mostra quem chama quem, e em que ordem**. O de classes é de estrutura.

### 2. O risco corre ao contrário
**Enunciado.** No desenho, `relatórios` precisa de `sócios`. Mudaram os relatórios. Os sócios podem quebrar por causa disso?

**Resolução.** A seta sai de quem precisa. Quem muda atinge quem aponta para ele, e ninguém disse que sócios aponta para relatórios.

**Resposta:** **não: o risco corre ao contrário da seta**. Se mudassem os sócios, os relatórios precisariam de conferência.

### 3. De que lado se olha?
**Enunciado.** A pergunta é: “o que acontece se faltar luz na sede?”. Qual dos lados de Kruchten responde: lógico, de processo, de desenvolvimento ou físico?

**Resolução.** A dúvida é sobre máquinas e lugares, e não sobre classes nem pastas.

**Resposta:** **o lado físico, com o diagrama de implantação**. É o assunto do capítulo “Onde isso roda?”.

## Achar a volta

### 4. A letra de fora
**Enunciado.** A precisa de B, B precisa de C, C precisa de D, e D precisa de B. Onde está a volta? O A faz parte dela?

**Resolução.** Siga: B, C, D e outra vez B. Ninguém aponta para o A.

**Resposta:** **a volta é B, C, D e B; o A está fora dela**. Mas ele sofre com ela, porque precisa de B.

### 5. O primeiro da fila
**Enunciado.** No desenho arrumado, sócios e catálogo não precisam de ninguém. Avisos precisa de sócios. Empréstimos precisa dos três. Que pacotes dá para testar sozinhos?

**Resolução.** Procure quem não tem seta saindo.

**Resposta:** **sócios e catálogo, que não precisam de ninguém**. Avisos vem depois de sócios.

### 6. Quem conferir?
**Enunciado.** No desenho arrumado, só empréstimos usa avisos. Consultas e telas usam empréstimos. Mudou o pacote `avisos`. Quantos pacotes conferir, além dele?

**Resolução.** Primeiro, quem o usa: empréstimos. Depois, quem usa empréstimos: consultas e telas.

**Resposta:** **três pacotes: empréstimos, consultas e telas**. Sócios e catálogo ficam de fora.

## Decidir

### 7. A gaveta “útil”
**Enunciado.** O pacote `utilidades` tem 40 funções soltas, e todos os outros precisam dele. Qual é o problema, e o que fazer?

**Resolução.** Mudar uma função ali pede conferir o sistema todo. As 40 não mudam juntas.

**Resposta:** **reparta as funções pelos assuntos que as usam**. A conta de datas de empréstimo vai para empréstimos.

### 8. Sem gaveta nova
**Enunciado.** Em vez de criar `consultas`, a própria tela pode perguntar aos empréstimos e ao catálogo, e juntar as respostas. Isso desfaz a volta? Quando não vale?

**Resolução.** O catálogo deixa de conhecer os empréstimos, e a volta some. Mas a conta fica dentro da tela.

**Resposta:** **desfaz, e vale se só uma tela precisa da conta**. Se três precisam, ela aparece três vezes, e o pacote compensa.

### 9. Por tipo ou por assunto?
**Enunciado.** Um projeto tem as pastas `telas`, `regras` e `banco`. Outro tem `sócios`, `catálogo` e `empréstimos`. O prazo do empréstimo mudou na tela, na regra e na tabela. Quantas pastas cada projeto abre?

**Resolução.** No primeiro, há um pedaço do empréstimo em cada pasta. No segundo, os três pedaços moram juntos.

**Resposta:** **três pastas no primeiro e uma no segundo**. Por isso o capítulo prefere separar por assunto.

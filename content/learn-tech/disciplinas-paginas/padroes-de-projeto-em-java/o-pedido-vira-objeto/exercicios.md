# O pedido vira objeto: exercícios resolvidos

No capítulo, `darBaixa` é um comando com `fazer` e `desfazer`. O tabuleiro tira fotos lacradas. A cadeia do conserto vai do Davi ao Seu Olavo e à oficina.

## O comando

### 1. Quando olhar o antes
**Enunciado.** No comando `darBaixa`, o valor `antes` é lido dentro de `fazer`, e não quando o comando é criado. Por quê?

**Resolução.** O comando pode esperar numa fila. Entre criar e executar, outra pessoa pode mudar a situação do brinquedo.

**Resposta:** **porque a situação pode mudar enquanto ele espera**. O “antes” certo é o da hora de fazer.

### 2. As duas pilhas
**Enunciado.** A pessoa fez A, fez B, desfez e depois fez C. O que há na pilha dos feitos e na dos desfeitos?

**Resolução.** Depois de desfazer: feitos com A, desfeitos com B. Ao fazer C, ela entra nos feitos, e os desfeitos são esvaziados.

**Resposta:** **feitos: A e C; desfeitos: nenhuma ação**. O B não pode mais ser refeito.

### 3. Nada a desfazer
**Enunciado.** Foi feita uma ação só, e ela já foi desfeita. O que a segunda chamada de `desfazer()` devolve?

**Resolução.** A pilha dos feitos está vazia. A função confere isso antes de tentar voltar.

**Resposta:** **devolve o texto `nada a desfazer`, sem erro**. A tela pode apagar o botão nesse caso.

### 4. Vários de uma vez
**Enunciado.** Escreva um comando que faz vários outros de uma vez e que também sabe desfazer.

**Resolução.** `const lote = (cs) => ({ texto: 'lote', fazer: () => cs.forEach((c) => c.fazer()), desfazer: () => [...cs].reverse().forEach((c) => c.desfazer()) });`

**Resposta:** **desfaz de trás para a frente, do último ao primeiro**. A volta segue o caminho contrário.

## A foto

### 5. Duas cópias
**Enunciado.** O método `foto()` copia a lista ao guardar e copia outra vez ao voltar. Por que duas vezes?

**Resolução.** Sem a primeira, a foto mudaria junto com o jogo. Sem a segunda, o jogo mexeria na foto depois de voltar.

**Resposta:** **para o jogo e a foto nunca dividirem a lista**. Assim, a mesma foto serve mais de uma vez.

## A cadeia

### 6. Trocar a ordem
**Enunciado.** Na cadeia do conserto, ponha o Seu Olavo antes do Davi. O resultado muda para algum defeito?

**Resolução.** O Davi sabe “descolado”; o Seu Olavo, “rasgado” e “sem olho”. Nenhum defeito é dos dois.

**Resposta:** **não muda, porque cada defeito tem um só dono**. Se os dois soubessem, ficaria com o primeiro.

### 7. O pedido perdido
**Enunciado.** Uma cadeia tem três elos, e um pedido nunca recebe resposta. Em que lugares procurar o defeito?

**Resolução.** Um elo pode não atender e também não chamar o próximo. Ou todos passaram adiante, e ninguém tratou o fim.

**Resposta:** **em cada elo e no fim da cadeia**. O fim precisa de uma resposta clara.

## No trabalho

### 8. Quem deu baixa?
**Enunciado.** “Registre quem deu baixa em quê”, pediu a Marta. O comando ajuda nesse pedido?

**Resolução.** A ação já é um objeto e já tem um texto. Falta juntar a pessoa e o horário.

**Resposta:** **sim: grave o comando ao executar**. Some quem fez e quando.

### 9. O e-mail enviado
**Enunciado.** A voluntária quer desfazer um e-mail que já foi enviado. O que o programa deve dizer a ela?

**Resolução.** O e-mail já está com a outra pessoa. Alguns programas só parecem desfazer: esperam alguns segundos antes de enviar.

**Resposta:** **que não dá, e oferecer uma mensagem de correção**. Um botão que mente é pior.

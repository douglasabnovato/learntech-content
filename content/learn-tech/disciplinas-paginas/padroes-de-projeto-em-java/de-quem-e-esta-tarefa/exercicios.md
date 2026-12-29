# De quem é esta tarefa: exercícios resolvidos

A tolerância é de 1 dia. O urso saiu no dia 1 e vence no 8; a pipa saiu no dia 5 e vence no 12. O empréstimo sabe calcular o próprio atraso.

## As contas do atraso

### 1. Mais tolerância
**Enunciado.** A Marta mudou a tolerância de 1 para 2 dias. Quantos lugares do programa mudam? E o que acontece no dia 10?

**Resolução.** Só a constante muda. No dia 10, o urso, que vence no 8, dá 10 − 8 − 2 = 0.

**Resposta:** **um lugar só, e nenhum recado no dia 10**. A conta morava num lugar.

### 2. O dia 14
**Enunciado.** Confira na mão os recados do dia 14, com tolerância de 1 dia. O urso vence no 8, e a pipa, no 12.

**Resolução.** Urso: 14 − 8 − 1 = 5. Pipa: 14 − 12 − 1 = 1. Os dois passam de zero.

**Resposta:** **dois recados: urso com 5 dias, pipa com 1**. Quem passou da tolerância recebe.

## Quem responde?

### 3. Quantos a Bia tem?
**Enunciado.** Que classe deve responder “quantos empréstimos a Bia tem?”: o empréstimo, o livro ou a recepção?

**Resolução.** Um empréstimo sozinho só sabe de si. Quem guarda todos é o livro.

**Resposta:** **o livro, porque ele guarda a lista toda**. É o especialista nessa informação.

### 4. Três assuntos
**Enunciado.** Uma classe `Pessoa` guarda o nome, calcula imposto e envia e-mail. Que princípio foi ferido?

**Resolução.** Tente dizer o que ela faz sem usar “e”. Não dá: são três assuntos.

**Resposta:** **coesão alta, porque a classe tem três assuntos**. O acoplamento também piora: ela passa a conhecer o serviço de e-mail.

### 5. Do botão ao banco
**Enunciado.** O botão da tela chama direto o banco de dados. O que está faltando entre os dois?

**Resolução.** Alguém precisa receber o clique e passar adiante. A regra vai para quem tem os dados, e a gravação, para uma classe só dela.

**Resposta:** **pelo menos um controlador fora da tela**. Sem ele, a segunda tela copia a regra da primeira.

### 6. Um se por tipo
**Enunciado.** O programa pergunta `if (b.tipo === 'jogo')`, `else if (b.tipo === 'pelúcia')`, em quatro lugares. Que princípio ajuda?

**Resolução.** Cada tipo novo obriga a mexer nos quatro lugares. O tipo sabe a resposta melhor do que quem pergunta.

**Resposta:** **polimorfismo: cada tipo responde por si mesmo**. Em Java, um método na interface; em JavaScript, também serve uma tabela.

## Quando a regra aperta

### 7. A classe inventada
**Enunciado.** A classe `GuardaEmprestimos` não existe na brinquedoteca de verdade. Isso é erro de desenho?

**Resolução.** Ela foi criada para o empréstimo não conhecer o banco. Nenhuma classe do mundo real servia para isso.

**Resposta:** **não: é uma invenção pura, com motivo**. Quase todo sistema tem uma classe assim.

### 8. Acoplamento zero
**Enunciado.** Dá para um sistema ter acoplamento zero, com nenhuma classe conhecendo outra?

**Resolução.** Se ninguém fala com ninguém, cada classe trabalha sozinha, e não há sistema.

**Resposta:** **não: a meta é depender de poucos**. E de coisas que mudam pouco.

### 9. O colega discorda
**Enunciado.** O colega pôs o cálculo do atraso na `Recepcao`, “porque é lá que se cobra”. Responda com um princípio.

**Resolução.** Quem tem a data de vencimento é o empréstimo. Na recepção, a tela que lista os atrasados teria de copiar a conta.

**Resposta:** **pelo especialista, a conta é do empréstimo**. A recepção pergunta e coordena.

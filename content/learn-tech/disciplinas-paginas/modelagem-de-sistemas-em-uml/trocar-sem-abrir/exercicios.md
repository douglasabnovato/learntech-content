# Trocar sem abrir: exercícios resolvidos

No capítulo, a peça `Aviso` tem um combinado: `avisar(sócio, texto)` responde “entregue” ou “na fila”, e nunca quebra. Os componentes são Página, Empréstimos, Acervo, Cadastro e Arquivo.

## Oferecer e exigir

### 1. Bolinha ou concha?
**Enunciado.** O banco de dados guarda e devolve fichas para o resto do sistema. No desenho do banco, isso é uma bolinha ou um meio círculo aberto?

**Resolução.** A bolinha diz o que a peça oferece. O meio círculo diz o que ela exige.

**Resposta:** **bolinha, porque o banco oferece**. O meio círculo fica em quem usa.

### 2. Falta quem?
**Enunciado.** Acervo e Cadastro exigem `Guarda`, e só o Arquivo a oferece. Tiraram o Arquivo do desenho. O que a conferência de encaixes acusa por causa disso?

**Resolução.** Procure cada “exige” que perdeu o par. São duas peças com a mesma exigência.

**Resposta:** **duas linhas: Acervo exige Guarda, e Cadastro exige Guarda**. Uma peça faltando pode soltar várias.

### 3. O mesmo nome
**Enunciado.** Duas peças têm a função `prazo()`. Uma devolve 240, em dias. A outra devolve 8, em meses. Servem no mesmo encaixe?

**Resolução.** Quem usa vai somar o número a uma data. Com 8, o prazo venceria em 8 dias.

**Resposta:** **não, porque a unidade faz parte do combinado**. Um nome como `prazoEmDias()` evita a dúvida.

## Escrever o combinado

### 4. O campo do fornecedor
**Enunciado.** Alguém escreveu o encaixe como `avisar(sócio, texto, idDaContaNaEmpresaX)`. O que há de errado nesse combinado?

**Resolução.** Se a empresa mudar, o terceiro campo perde o sentido, e todos os que chamam terão de mudar.

**Resposta:** **o encaixe tomou a forma do fornecedor**. Essa conta deve ficar guardada dentro da peça.

### 5. O teste que passa
**Enunciado.** A peça “apressada” passou no teste de quem a escreveu, feito só com um sócio que tem telefone. Por que ela falha no teste do combinado?

**Resolução.** O nosso teste faz três pedidos: com telefone, com o telefone vazio e sem o campo.

**Resposta:** **porque o combinado vale também para quem não tem telefone**. O autor não testou esses casos.

### 6. O terceiro valor
**Enunciado.** A função `avisar` passou a exigir um terceiro valor, a urgência. Quem quebra? E como acrescentar sem quebrar ninguém?

**Resolução.** Todos os que chamam com dois valores passam a chamar errado.

**Resposta:** **quebram todos os que chamam; um valor opcional evita isso**. Quem não disser a urgência recebe a normal.

## Decidir

### 7. Vale o encaixe?
**Enunciado.** A conta “devolver 2 para cada pacote levado” deve virar um componente, com interface e teste próprios?

**Resolução.** Encaixe tem preço: escrever, testar e manter o combinado. Ele compensa no que pode ser trocado por outra peça.

**Resposta:** **não: é uma regra da casa, com uma linha**. Ela fica dentro de Empréstimos.

### 8. Onze arquivos
**Enunciado.** O nome de um serviço de mensagens aparece em onze arquivos. Como chegar a um encaixe sem parar o sistema?

**Resolução.** Comece por dentro: o encaixe chama o serviço de hoje, e nada muda para quem usa.

**Resposta:** **crie o encaixe, passe um arquivo por vez e só então troque o serviço**. No fim, só a peça conhece o nome.

### 9. Avisar duas vezes
**Enunciado.** A rede caiu logo depois de o pedido sair, e o programa não sabe se o aviso foi entregue. Ele pede outra vez. Que linha do combinado devia dizer o que acontece?

**Resolução.** O combinado tem linhas para nomes, erros, repetição, tempo e versão.

**Resposta:** **a linha da repetição: pedir duas vezes manda dois avisos?** Um número para cada aviso deixa a peça reconhecer o pedido repetido.

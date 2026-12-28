# Casos de uso: a história de cada objetivo: exercícios resolvidos

Use o caso "registrar encomenda" do capítulo como modelo.

## Quem é o ator?

### 1. Quem é o ator?
**Enunciado.** No balcão, o cliente fala, e quem atende digita. Quem é o ator?

**Resolução.** Quem atende, porque é quem usa o sistema. Se um dia o cliente pedir pelo site, ele passa a ser ator também.

### 2. O relógio pode ser ator?
**Enunciado.** Todo dia às 18h, o sistema lista as placas de amanhã, sem ninguém pedir. Quem é o ator?

**Resolução.** Sim. Ninguém pediu na hora: quem dispara é o tempo. Muitos desenhos mostram um ator chamado Tempo.

## Escrever e consertar

### 3. Conserte o passo
**Enunciado.** "O sistema valida os dados." Reescreva este passo de um jeito que dê para testar.

**Resolução.** Diga quais e o que acontece: "O sistema confere se altura e largura são maiores que zero" e, no desvio, o que a pessoa vê.

### 4. O desvio que falta
**Enunciado.** No passo 6 de "registrar encomenda", a semana está cheia. Escreva o desvio que falta.

**Resolução.** "6a. Não há vaga nos próximos cinco dias úteis: o sistema mostra a primeira data livre, e quem atende confirma com o cliente ou deixa como orçada."

### 5. Entregar encomenda
**Enunciado.** Escreva o caso de uso "entregar encomenda" em quatro passos, com um desvio.

**Resolução.** 1. Quem atende localiza a encomenda pronta. 2. O sistema mostra quanto falta pagar. 3. Quem atende informa o pagamento. 4. O sistema registra a entrega e emite o recibo final. Desvio 3a: o valor não quita; a placa fica.

## Organizar os casos

### 6. Incluir ou estender?
**Enunciado.** Registrar e entregar emitem recibo. Um cupom de desconto pode aparecer, ou não, no registro. Qual dos dois é incluído, e qual estende?

**Resolução.** O recibo é **incluído** pelos dois: acontece sempre. O cupom **estende** o registro: só às vezes, e o registro vive sem ele.

### 7. Um caso com 24 passos
**Enunciado.** Um caso de uso ficou com 24 passos. O que deve ter acontecido, e o que fazer?

**Resolução.** Ou desceu ao nível dos cliques, ou juntou dois objetivos. Suba o nível das frases e procure o ponto do café.

### 8. A pré-condição errada
**Enunciado.** O que está errado em "Pré-condição: o cliente quer uma placa"?

**Resolução.** O sistema não tem como conferir um desejo. Pré-condição é algo que já é verdade **dentro** do sistema, como a tabela de preços preenchida.

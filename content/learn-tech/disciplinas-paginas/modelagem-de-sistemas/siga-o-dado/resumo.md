# Siga o dado

O relatório mostra a coluna "dano". Está na tela, bonita, há dois meses. Só que nenhuma tela do sistema **pergunta** se houve dano. De onde vem o que aparece ali? De lugar nenhum. O desenho das telas não acusava, mas uma conta simples acusa.

**Antes de começar:** o que é caso de uso, em [A história de cada objetivo](/disciplinas/analise-de-sistemas-if/casos-de-uso-a-historia-de-cada-objetivo).

## A ideia central: nada sai sem ter entrado
Para cada caso de uso, anote só três coisas: o que **entra**, o que **sai** e que **identificador ele cria**. Com isso, dá para achar as classes sem sublinhar substantivos, e dá para achar buracos sem programar.

Tudo o que sai precisa ter entrado antes, em algum caso, ou ser **calculado** do que entrou.

## Exemplo completo: sete casos da loja

| Caso de uso | Entra | Cria | Sai |
|---|---|---|---|
| cadastrar cliente | nome, telefone | id_cliente | nada |
| cadastrar bicicleta | modelo, preco_hora | id_bicicleta | nada |
| alugar | id_cliente, id_bicicleta | id_aluguel | nome, modelo, hora_saida |
| devolver | id_aluguel | nada | horas, valor |
| pagar | id_aluguel, entregue | nada | valor, troco |
| mandar para revisão | id_bicicleta, id_oficina | nada | modelo |
| ver histórico | id_cliente | nada | nome, modelo, valor, dano |

O relógio do sistema dá `hora_saida` e `hora_volta`. As contas: `horas` sai das duas horas; `valor`, de `horas` e `preco_hora`; `troco`, de `entregue` e `valor`.

**As classes.** Cada identificador criado é uma coisa que o sistema precisa lembrar: **Cliente, Bicicleta e Aluguel**.

**As ligações.** Procure casos com dois identificadores. Em "alugar" se encontram os três. Aluguel liga-se a Cliente e a Bicicleta. E Cliente com Bicicleta? Já se chega lá pelo Aluguel: repetir a ligação seria criar duas versões da verdade.

**Os dados de cada uma.** O que entra junto com o identificador novo costuma morar nele: `nome` em Cliente, `preco_hora` em Bicicleta.

**Os buracos.** Um programa nosso leu a tabela e apontou três:

| Achado | O que é | A pergunta para a loja |
|---|---|---|
| `id_oficina` | usado e nunca criado | quem cadastra a oficina? |
| `dano` | sai do nada | quem informa o dano, e quando? Na devolução? |
| `telefone` | entra, e ninguém usa | para que pedimos? |

O terceiro é o mais esquecido. Dado pessoal sem uso é só risco: ou falta um caso ("avisar atraso"), ou ele não devia ser pedido.

A [demonstração](/laboratorio/siga-o-dado) procura a origem de cada saída, o uso de cada entrada e quem cria cada identificador, e muda um preço depois do aluguel.

## Guardar ou calcular?
`valor` é conta, e parece que não precisa ser guardado. Mas depende de `preco_hora`, que mora na Bicicleta e **muda**. No mês que vem, o histórico mostraria outro valor para um aluguel já pago. O Aluguel precisa guardar o preço combinado. É a mesma pergunta de [Classes: quem sabe e quem faz](/disciplinas/analise-de-sistemas-if/classes-quem-sabe-e-quem-faz).

## Passo a passo: seguir o dado
1. Liste os casos, com entra, cria e sai.
2. Um identificador criado, uma classe.
3. Dois identificadores juntos, uma possível ligação. Tire as que se deduzem de outras.
4. Para cada saída: de onde veio?
5. Para cada entrada: quem usa?
6. Para cada identificador usado: quem cria?
7. Leve os buracos ao dono. Não os tape sozinho.

## Para fazer hoje
Pegue um relatório que você usa. Para três colunas, descubra em que tela o dado entrou.

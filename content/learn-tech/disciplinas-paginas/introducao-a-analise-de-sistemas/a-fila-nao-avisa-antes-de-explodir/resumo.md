# A fila não avisa antes de explodir

O atendimento usava 80% da capacidade, e tudo ia bem. O movimento cresceu um pouco. O tempo médio de cada pessoa **quadruplicou**. Ninguém trabalhou pior. Filas são assim: ficam calmas por muito tempo e desabam de uma vez.

**Antes de começar:** nível de serviço, do [capítulo 4](/disciplinas/introducao-a-analise-de-sistemas/quanto-vale-um-nove).

## A ideia central: a folga é que segura a fila
Um atendente consegue 10 por hora. As pessoas chegam ao acaso.

| Chegam por hora | Ocupado | Tempo médio (min) |
|---|---|---|
| 5 | 50% | 12 |
| 8 | 80% | 30 |
| 9 | 90% | 60 |
| 9,5 | 95% | **120** |

O tempo inclui a espera e o atendimento. A conta: 60 ÷ (10 − chegadas).

De 8 para 9,5, o movimento subiu 19%, e o tempo médio foi a 4 vezes. Só a espera na fila, sem o atendimento, foi de 24 para 114 minutos. Se chegarem 10, a fila cresce sem fim.

Por que não dá para usar 100%? Porque o minuto vazio **não se guarda**. Ninguém chega às 9h, e o atendente fica parado. Chegam três às 10h, e aquele tempo não volta.

A conta supõe chegadas e atendimentos bem irregulares. Com hora marcada, a fila é bem menor. O nosso programa sorteia um milhão de pessoas e confere a tabela.

A [demonstração](/laboratorio/a-fila-nao-avisa-antes-de-explodir) aumenta as chegadas até a fila desabar, acelera um pouco o atendimento e muda o tamanho do lote.

## Na hora, ou tudo junto à noite?
Há duas maneiras de processar. **Na hora** (*on-line*): cada venda é tratada quando acontece. **Em lote** (*batch*): juntam-se todas, e trata-se de uma vez.

O lote ganha quando **começar** custa caro. Com números inventados: 2 segundos para abrir e conferir, e 0,01 por venda. São 1.000 vendas:

| Jeito | Conta | Tempo |
|---|---|---|
| uma por vez | 1.000 × 2 + 1.000 × 0,01 | 2.010 segundos |
| de 100 em 100 | 10 × 2 + 10 | 30 segundos |
| tudo junto | 2 + 10 | **12** segundos |

O preço é a idade: de noite, o estoque está certo; ao meio-dia, é o de ontem. Pergunte de cada dado: **quem decide algo com ele, e quão velho ele pode estar?** O saldo do caixa é na hora. A folha de pagamento é em lote. De 100 em 100 costuma ser um bom meio.

**E se uma venda se perder no caminho?** Quem manda o lote conta antes, e quem recebe conta de novo:

| Nota | Valor |
|---|---|
| 1201 | 30 |
| 1202 | 45 |
| 1204 | 12 |

São **3** notas, R$ **87**, e a soma dos **números** das notas é **3607**. Essa soma não quer dizer nada, e por isso é útil: se a 1204 virar 1203, a quantidade e o valor continuam certos, e só ela denuncia.

Vários programas e várias pessoas na mesma máquina, dividindo o tempo dela, é assunto de [Sistemas Operacionais](/disciplinas/sistemas-operacionais-if/um-processador-e-vinte-programas). Várias máquinas dividindo o trabalho, de [Sistemas Distribuídos](/disciplinas/sistemas-distribuidos/muitos-que-parecem-um).

## Exemplo completo: e se tudo cair?
Pegou fogo no servidor. Os números são inventados, para o exercício. São duas perguntas, e quem responde é o **negócio**:

| Pergunta | Nome | A resposta da lanchonete |
|---|---|---|
| quanto dado podemos perder? | [RPO](https://csrc.nist.gov/glossary/term/recovery_point_objective) | 1 hora de vendas |
| em quanto tempo voltamos? | [RTO](https://csrc.nist.gov/glossary/term/recovery_time_objective) | 4 horas |

Agora confira se o plano cumpre:

1. A cópia é feita à meia-noite. Se cair às 23h, perdem-se **23 horas**. Não cumpre a primeira.
2. São 200 gigabytes, a 50 megabytes por segundo: **67 minutos** só para copiar de volta.
3. Achar outra máquina, instalar e conferir: mais 2 horas. Total: umas 3. Cumpre a segunda, se tudo der certo.

A cópia precisa ser **pelo menos** de hora em hora. E alguém precisa **ensaiar** a volta com um relógio. Sem ensaio, o número é um palpite.

## Trabalhar sem o sistema
Voltar em 4 horas quer dizer 4 horas sem sistema. A lanchonete vende como? Um bloco de papel, a tabela de preços impressa e um jeito de lançar tudo depois. O plano que está só no servidor pega fogo com ele.

## Passo a passo: capacidade e continuidade
1. Meça o **pico**, e não a média do mês.
2. Olhe a tendência: com o crescimento de hoje, quando passa de 70%?
3. Descubra o que acaba primeiro: processador, memória, disco, conexões ou gente.
4. Decida antes o que desligar no aperto: relatórios, imagens grandes.
5. Escreva as duas respostas, RPO e RTO, com o dono do negócio.
6. Ensaie uma volta por semestre e anote o tempo.

## Para fazer hoje
Restaure um arquivo da sua cópia de segurança, com relógio. Quanto levou?

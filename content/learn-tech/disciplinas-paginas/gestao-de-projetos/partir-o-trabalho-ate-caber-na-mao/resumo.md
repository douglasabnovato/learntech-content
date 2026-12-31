# Partir o trabalho até caber na mão

"Fazer a feira" não é uma tarefa. Ninguém acorda e faz a feira. "Ligar para a escola e pedir o pátio" é uma tarefa. Entre uma frase e a outra está quase todo o planejamento.

**Antes de começar:** o termo de abertura, no [capítulo 1](/disciplinas/gestao-de-projetos/projeto-tem-fim).

## A ideia central: uma árvore do que se entrega
A **EAP**, Estrutura Analítica do Projeto (em inglês, [WBS](https://en.wikipedia.org/wiki/Work_breakdown_structure)), parte o projeto em pedaços, e os pedaços em pedaços. O último nível é o **pacote de trabalho**: pequeno o bastante para uma pessoa assumir, estimar e dizer "pronto".

A EAP diz **o quê**. Ela não diz a ordem, nem a data. A ordem é o [capítulo 3](/disciplinas/gestao-de-projetos/o-caminho-que-manda-no-prazo).

## Exemplo completo: a feira em pedaços
```text
1 Feira de Trocas
1.1 Espaço
1.1.1 autorização do pátio
1.1.2 mapa das mesas
1.2 Expositores
1.2.1 lista de convidados
1.2.2 confirmações
1.3 Divulgação
1.3.1 cartaz impresso
1.3.2 avisos enviados
1.4 O dia
1.4.1 mesas montadas
1.4.2 pátio limpo
1.5 Gestão
1.5.1 termo de abertura
1.5.2 prestação de contas
```

São 5 entregas e 5 × 2 = 10 pacotes. O número conta o caminho: 1.3.1 é filho de 1.3, que é filho de 1.

## As regras que seguram a árvore
- **100%.** Os filhos, juntos, são **tudo** do pai, e nada além. Faltou a limpeza? Ela não vai aparecer sozinha no dia. Sobrou "som ao vivo"? Estava no "o que não é".
- **Sem repetir.** Um trabalho mora num lugar só.
- **Nomes de coisas prontas:** "cartaz impresso", e não "mexer no cartaz". Dá para apontar e dizer se está lá.
- **Até onde partir?** Até conseguir estimar com alguma calma. Regra prática: um pacote cabe entre um dia e duas semanas de uma pessoa. Menor que isso vira lista de compras.
- **A gestão também é trabalho.** Reunião e prestação de contas gastam horas.

Cada pacote pode ter uma **ficha**: o que é, quando está pronto, quem responde, quanto custa.

## De pacote a tarefa
Do pacote saem as **tarefas**, com verbo e duração:

| Código | Tarefa | Dias | De que pacote |
|---|---|---|---|
| A | combinar regras e lista | 2 | 1.2.1 e 1.5.1 |
| B | pedir o pátio e receber o sim | 5 | 1.1.1 |
| C | chamar e confirmar expositores | 6 | 1.2.2 |
| D | fazer e imprimir o cartaz | 3 | 1.3.1 |
| E | divulgar | 7 | 1.3.2 |
| F | desenhar o mapa das mesas | 2 | 1.1.2 |
| G | montar, abrir, limpar e prestar contas | 1 | 1.4 e 1.5.2 |

## Estimar sem adivinhar
Quem estima é **quem vai fazer**. Três jeitos:

- **parecido com o que já foi:** a festa junina levou 6 dias para confirmar barracas;
- **por quantidade:** 30 ligações, 12 minutos cada: 30 × 12 ÷ 60 = 6 horas, só de telefone;
- **três pontos:** o bom, o provável e o ruim.

O terceiro tem uma conta conhecida: (bom + 4 × provável + ruim) / 6. Para a autorização, 2, 4 e 12 dias: (2 + 4 × 4 + 12) ÷ 6 = 5. Repare: ficou **acima** do provável, porque o azar pesa mais que a sorte. O motivo está em [Treze dias e meio, com 4% de chance](/disciplinas/engenharia-de-software/treze-dias-e-meio).

**Esforço não é duração.** Escrever o pedido do pátio toma uma hora de **esforço**. A tarefa B dura 5 **dias**, porque a escola demora a responder. Pôr mais gente nela não adianta nada: não há o que dividir.

**A folga aparece.** Quem esconde "um diazinho" em cada tarefa perde duas vezes: ninguém sabe que ela existe, e o trabalho se estica até ocupá-la. Uma reserva só, no fim, com nome e dono, funciona melhor.

A [demonstração](/laboratorio/partir-o-trabalho-ate-caber-na-mao) confere uma árvore com falta e sobra, melhora três nomes de pacote, estica o caso ruim de uma estimativa e junta as folgas escondidas.

## A estimativa melhora com o tempo
No primeiro dia, diga uma **faixa**: "de duas a quatro semanas". Depois da autorização, aperte. Um número só, cedo demais, vira promessa.

## Passo a passo
1. O nome do projeto, no alto.
2. As entregas grandes: de três a sete.
3. Cada uma, em pacotes.
4. Leia só os filhos de cada pai. **Falta algo? Sobra algo?**
5. Numere.
6. Um responsável por pacote.
7. Tarefas com verbo, e quem vai fazer estima.
8. Mostre a quem já fez algo parecido.

Papéis colados na parede servem muito bem. O programa entra quando a árvore parar de mudar.

## Para fazer hoje
Parta a arrumação do seu quarto em entregas. Quantas tinham ficado escondidas?

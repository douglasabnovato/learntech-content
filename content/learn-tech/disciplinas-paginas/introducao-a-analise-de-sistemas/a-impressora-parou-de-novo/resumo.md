# A impressora parou de novo

É a décima oitava vez no mês. Alguém vai lá, reinicia, e volta. Cada atendimento foi rápido e educado. O atendimento está ótimo, e o serviço, péssimo. Falta separar duas coisas que parecem a mesma.

**Antes de começar:** nada.

## A ideia central: incidente não é problema

| \ | Incidente | Problema |
|---|---|---|
| O que é | algo parou agora | a **causa** que faz parar |
| Objetivo | voltar a funcionar, já | não acontecer mais |
| Vale contornar? | sim | não basta |
| Termina quando | a pessoa voltou a trabalhar | a causa saiu, ou se decidiu conviver |

Quem atende o incidente está com alguém esperando. Não é hora de investigar. Se ninguém tiver tempo para o problema, porém, o incidente volta [para sempre](https://www.atlassian.com/itsm/problem-management).

Há um terceiro tipo: o **pedido**. "Quero uma senha para o novo funcionário" não é defeito. Tem outro caminho, e não deve disputar a fila.

## Exemplo completo: quem vai primeiro?
A prioridade não é o tom de voz. São duas perguntas, de 1 (alto) a 3 (baixo):

- **impacto:** quantas pessoas param?
- **urgência:** quanto dá para esperar?

Prioridade = impacto + urgência − 1. O 1 vem primeiro. Os chamados deste capítulo são inventados, para o exercício.

| Chamado | Chegou | Impacto | Urgência | Prioridade |
|---|---|---|---|---|
| mouse falhando | 8h00 | 3 | 3 | 5 |
| caixa parado, com fila | 8h10 | 2 | 1 | 2 |
| rede das três lojas fora | 8h20 | 1 | 1 | 1 |
| relatório lento, é para sexta | 8h25 | 2 | 3 | 4 |
| impressora do caixa | 8h30 | 3 | 1 | 3 |

A ordem: rede, caixa, impressora, relatório, mouse. O primeiro a chegar foi o último. Diga isso a ele, com uma previsão. **Silêncio** irrita mais que espera.

## Exemplo completo: que problema atacar?
Os 40 chamados do mês, por causa:

| Causa | Vezes | Minutos cada | Total |
|---|---|---|---|
| impressora | 18 | 15 | 270 |
| senha | 9 | 10 | 90 |
| lentidão | 6 | 60 | 360 |
| rede | 4 | 90 | 360 |
| outros | 3 | 20 | 60 |

Pela **quantidade**, a impressora ganha. Pelo **tempo**, lentidão e rede: 720 dos 1.140 minutos, com 10 chamados. Falta ainda contar quem ficou parado: 90 minutos sem rede param três lojas; 10 sem senha, uma pessoa.

A senha não gasta muito, mas tem conserto simples: deixar a pessoa trocar sozinha.

A [demonstração](/laboratorio/a-impressora-parou-de-novo) põe os cinco chamados em ordem, soma os 40 do mês por causa e testa o rolo reserva em uma loja.

## Melhorar sempre, um pouco
Resolver a impressora é bom. Ter um **hábito** que acha a próxima impressora é melhor. A volta tem quatro passos, e é conhecida pela sigla **PDCA**:

| Passo | Na lanchonete |
|---|---|
| **planejar** | "18 dos 40 chamados são da impressora. Com um rolo reserva em cada caixa, serão menos de 5" |
| **fazer** | em **uma** loja, por um mês |
| **conferir** | quantos foram? E as outras lojas, sem a mudança? |
| **agir** | deu certo: vira regra em todas. Não deu: desfaça, e escreva o que aprendeu |

Escreva o número esperado **antes**. Depois, tudo parece ter dado certo. E compare com quem não mudou: talvez o mês é que tenha sido fraco.

O mesmo vale para o modo de programar, como em [Dois leitores valem uma conta](/disciplinas/engenharia-de-software/dois-leitores-valem-uma-conta).

O mesmo vale para o jeito de a equipe trabalhar, como em [Trabalhar em voltas curtas](/disciplinas/engenharia-de-software-ads/trabalhar-em-voltas-curtas).

## Passo a passo: o dia seguinte a uma parada
1. Escreva a linha do tempo: quando começou, quem percebeu, quando voltou.
2. Pergunte "por quê?" até chegar a algo que dá para mudar.
3. "Foi erro de fulano" não é causa. Por que o sistema deixou?
4. Escolha uma ou duas ações, com dono e data.
5. Guarde o contorno, para quem atender da próxima vez.
6. Volte em um mês e veja se parou de acontecer.

## Para fazer hoje
Liste as cinco últimas coisas que você consertou. Alguma se repetiu? Qual é a causa?

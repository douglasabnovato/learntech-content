# Gente não se divide por dois

O gráfico está lindo: três tarefas ao mesmo tempo, dos dias 3 a 5. Só que elas pedem cinco pessoas, e a associação tem três. O papel aceita. As pessoas, não. Um cronograma que esquece a gente é um desejo com datas.

**Antes de começar:** folgas e caminho crítico, no [capítulo 3](/disciplinas/gestao-de-projetos/o-caminho-que-manda-no-prazo).

## A ideia central: trabalho = duração × unidades
**Trabalho** são horas de gente. **Duração** é tempo no relógio. **Unidades** é quanta gente, em porcentagem: 100% é uma pessoa em tempo integral, e 50%, meia.

Uma pessoa, 5 dias de 8 horas: 5 × 8 × 1 = 40 horas. Com duas, as mesmas 40 horas saem em 40 ÷ (8 × 2) = 2,5 dias.

Mudou uma das três, outra muda. **Qual fica parada?** É isso que os programas chamam de **tipo de tarefa**:

| Tipo | Fica fixo | O que muda | Exemplo |
|---|---|---|---|
| **trabalho fixo** | as horas | mais gente, menos dias | montar 30 mesas |
| **duração fixa** | o tempo | mais gente, mais horas somadas | uma reunião de um dia |
| **unidades fixas** | a gente | mais horas, mais dias | um pintor: de 40 para 48 horas, de 5 para 6 dias |

**Na feira, um dia de voluntário são 2 horas.** C pede 2 pessoas por 6 dias: 2 × 6 × 2 = 24 horas. Seis são de telefone, e as outras, de visitas a quem não atendeu.

Pintar pede 80 horas, com dois pintores: 80 ÷ (8 × 2) = 5 dias. Se o prazo passar a 8 dias, com o trabalho fixo, cada um fica em 100 × 80 ÷ (8 × 8 × 2) = 62,5%.

**O limite da conta.** Ela supõe que o trabalho se divide. Frederick Brooks deu o exemplo: nove mulheres não fazem um bebê em um mês. E quem chega no meio precisa aprender, e ocupa quem já sabia. Mais gente num projeto **atrasado** pode atrasá-lo mais: em software, é a [lei de Brooks](https://en.wikipedia.org/wiki/Brooks%27s_law).

**Ninguém rende 100%.** Há e-mail, reunião e café. Quem conta 6 horas úteis num dia de 8 erra menos.

## Recursos: três tipos de conta
| Recurso | Cobra por | Exemplo | Conta |
|---|---|---|---|
| **trabalho** | hora | montagem, 16 h a R$ 40 | 16 × 40 = 640 |
| **material** | quantidade | 200 cartazes a R$ 1,50 | 200 × 1,5 = 300 |
| **custo por uso** | vez | van, 2 viagens a R$ 150 | 2 × 150 = 300 |

(Preços inventados.) Hora **extra** tem outro preço. E o custo pode cair no começo da tarefa, no fim, ou aos poucos: importa para saber em que semana o dinheiro sai.

Gente voluntária custa zero em dinheiro, e não custa zero em **horas**. Conte as horas.

## Quem faz o quê
Uma tabela de **responsabilidades**, com uma letra por pessoa:

- **F**, faz;
- **A**, aprova e responde pelo resultado: **uma só** por linha;
- **C**, é consultado antes;
- **I**, é informado depois.

| Pacote | Coordenação | Ana | Beto | Escola |
|---|---|---|---|---|
| pátio | A | F | I | C |
| cartaz | A | I | F | C |
| expositores | A | F | F | I |

É a matriz conhecida em inglês como [RACI](https://en.wikipedia.org/wiki/Responsibility_assignment_matrix). Linha sem F: ninguém faz. Linha com dois A: ninguém responde.

## Exemplo completo: cinco pessoas onde há três
Quantas pessoas cada tarefa pede:

| Tarefa | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| Pessoas | 1 | 1 | 2 | 2 | 1 | 2 | 3 |

Tudo começando o mais cedo, o **histograma** de gente por dia é:

```text
1 1 5 5 5 3 3 3 3 3 1 1 1 1 3
```

Três dias com cinco pessoas. **Nivelar** é mexer nos começos até caber, usando primeiro a **folga**. Quando a folga basta e o prazo não muda, como aqui, o nome certo é **suavizar**.

C pode esperar até o fim do dia 6, e o cartaz, só até o fim do 4. Então **C espera** o cartaz acabar, em 5:

```text
1 1 3 3 3 3 3 3 3 3 3 3 3 1 3
```

Cabe em três, e **o prazo continua 15**. Ninguém trabalhou mais: são 39 pessoas-dia nos dois. Só mudou a ordem.

**A ordem errada custa caro.** Se C for primeiro, e o cartaz esperar por gente, D só começa em 8, a divulgação em 11, e a feira acaba em **19**. Mesmas pessoas, mesmas tarefas, quatro dias a mais. Uma **regra prática**: na disputa, passa quem tem **menos folga**. Ela costuma ir bem, e nem sempre dá o melhor plano. Teste duas ou três ordens.

O preço do nivelamento: C tinha 4 dias de folga e ficou com **1**. O plano cabe, e ficou mais nervoso.

Nem sempre a folga basta. Aí o prazo cresce, ou entra gente, ou sai escopo. É o triângulo do [capítulo 1](/disciplinas/gestao-de-projetos/projeto-tem-fim).

A [demonstração](/laboratorio/gente-nao-se-divide-por-dois) divide 40 horas por mais gente, move uma tarefa até caber em três pessoas, erra a ordem de propósito e procura duas falhas na tabela de letras.

## No programa
O [ProjectLibre](https://www.projectlibre.com/) nasceu do [OpenProj](https://en.wikipedia.org/wiki/OpenProj), em 2012, e diz abrir arquivos do Microsoft Project. Não abrimos o programa para escrever isto: os nomes dos menus podem ser outros. O caminho é parecido em quase todos:

1. nome, data de início e **calendário**, com feriados;
2. tarefas e durações. Um ponto de interrogação ao lado da duração quer dizer "estimada";
3. recuar as filhas: aparece a **EAP**;
4. ligar as tarefas pela coluna **predecessoras**, pelo número, ou arrastando de uma barra à outra;
5. duração zero cria um **marco**;
6. a folha de **recursos**: nome, tipo, preço, calendário;
7. pôr os recursos nas tarefas;
8. olhar o Gantt com o **crítico** em vermelho, o histograma de recursos e o custo.

Ligue as tarefas **pequenas**, e não os títulos dos grupos: o grupo é a soma delas.

## Passo a passo
1. Quem está disponível, quando, e quanto por dia?
2. Pessoas por tarefa.
3. Some por dia. Passou?
4. Mova quem tem folga.
5. Não coube? Leve as três saídas a quem decide.
6. A tabela de letras.
7. Custos, semana a semana.

## Para fazer hoje
Some as horas que você prometeu para esta semana. Cabem?

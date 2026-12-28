# Do pedido ao modelo

"É só uma planilha: quem levou e quem devolveu." Foi assim que a turma da horta pediu o sistema. Uma hora de conversa depois, havia seis regras, e duas brigavam entre si.

**Antes de começar:** casos de uso e classes, em [Análise de Sistemas do IF](/disciplinas/analise-de-sistemas-if). Este capítulo e o próximo são **um estudo de caso só**, do pedido ao programa.

## A ideia central: cada etapa responde a uma pergunta
| Etapa | Pergunta | O que sai |
|---|---|---|
| requisitos | o que a casa precisa, e que regras segue? | uma lista numerada |
| casos de uso | quem faz o quê, e o que dá errado? | índice e textos |
| análise | que coisas existem, sem falar de programa? | classes, estados, uma foto |
| projeto | quem faz cada conta, e onde? | sequência, classes completas, pacotes: [capítulo 5](/disciplinas/modelagem-de-sistemas-em-uml/do-modelo-ao-projeto) |

Não é uma escada só de descida. No capítulo 5, o projeto vai achar um buraco nos requisitos, e voltaremos aqui.

## Exemplo completo: a casa de sementes

### 1. Requisitos
O que o sistema **faz**, com um número para cada regra:

| Número | Regra |
|---|---|
| R1 | só empresta a quem não tem devolução atrasada |
| R2 | cada empréstimo leva de 1 a 3 pacotes |
| R3 | só sai lote testado, com germinação de 60% ou mais, e dentro da validade |
| R4 | para cada pacote levado, voltam 2, em até 240 dias |
| R5 | o que volta vira um lote novo, que espera teste |
| R6 | o sistema avisa 15 dias antes do prazo |

E **como** ele precisa ser. São os requisitos não funcionais, e também se conferem:

| Número | Exigência | Como conferir |
|---|---|---|
| N1 | emprestar funciona sem internet | desligar a rede e emprestar |
| N2 | um empréstimo leva até 1 minuto no balcão | cronometrar cinco |
| N3 | o telefone do sócio só aparece para quem atende | entrar como sócio e procurar |

**A briga.** Uma pessoa queria emprestar a todos. Outra, só a quem devolveu tudo. R1 é o acordo: quem deve, **mas está no prazo**, pode levar de novo. Anote quem decidiu.

### 2. Casos de uso
| Ator | Caso de uso | Regras |
|---|---|---|
| quem atende | Emprestar sementes | R1, R2, R3 |
| quem atende | Devolver sementes | R4, R5 |
| quem cuida das sementes | Testar um lote | R3 |

Dois casos podem dividir um pedaço. Emprestar e Devolver começam por "identificar o sócio". Esse pedaço é um caso **incluído** (`<<include>>`): acontece **sempre**. Já "inscrever sócio novo" só acontece às vezes, no meio do empréstimo. É uma **extensão** (`<<extend>>`). As duas setas são tracejadas: a de `<<include>>` sai de Emprestar para o pedaço, e a de `<<extend>>` sai da extensão para Emprestar. Na dúvida, não use nenhum dos dois: um texto claro vale mais que a seta certa.

**Emprestar sementes**

1. Quem atende identifica o sócio.
2. O sistema mostra que não há devolução atrasada.
3. Quem atende informa os lotes e as quantidades.
4. O sistema confere o limite e os lotes.
5. O sistema registra, baixa os pacotes e mostra quantos devolver, e até quando.

- **2a. Há atraso.** O sistema mostra qual é e termina.
- **4a. Mais de 3 pacotes.** O sistema diz o limite e volta ao 3.
- **4b. O lote não pode sair.** O sistema diz qual e volta ao 3. **Nada foi baixado.**

O fim do 4b parece detalhe. Sem ele, um pedido com dois lotes pode baixar o primeiro e recusar o segundo.

### 3. As coisas, sem programa
Sublinhe os nomes no texto: sócio, lote, pacote, empréstimo, variedade. Quais viram classe?

- **Pacote?** Dois pacotes do mesmo lote são iguais, e ninguém pergunta por um deles. É uma **quantidade** do lote.
- **Variedade?** Por enquanto, um nome escrito no lote. Se um dia tiver época de plantio e foto, vira classe.
- **O que sai em cada empréstimo?** Lote e quantidade, juntos. É um **item**.

Esta tabela é o diagrama de classes, escrito linha por linha. Daqui em diante, “o desenho” é ela.

| Um lado | Quantos | Relação | Quantos | Outro lado |
|---|---|---|---|---|
| Sócio | 1 | leva | 0..* | Empréstimo |
| Empréstimo | 1 | tem, como parte | 1..3 | Item |
| Item | 0..* | sai de | 1 | Lote |
| Empréstimo | 0..1 | volta como | 0..* | Lote |

Leia assim: um sócio leva de 0 a muitos (`0..*`) empréstimos, e cada empréstimo é de 1 sócio. O losango cheio fica do lado do Empréstimo: o item é parte dele.

O "1..3" merece uma pausa. São de 1 a 3 **itens**, e a regra R2 fala de **pacotes**. Dois itens de 2 pacotes cabem no desenho e quebram a regra. O desenho não conta tudo: ponha R2 numa nota ao lado.

E o "0..1" na última linha? O primeiro lote da casa foi doado, e não veio de empréstimo nenhum.

### 4. Uma foto
Para testar o desenho, um instante com nomes, no dia 100:

| Objeto | Valores |
|---|---|
| Rute, sócia | |
| L1, lote | feijão, 8 pacotes (eram 10), disponível |
| L2, lote | milho, 4 pacotes, em teste |
| E1, empréstimo | de Rute, no dia 40, 2 pacotes de L1 |

Rute deve 4 pacotes, até o dia 280. Hoje é dia 100: está no prazo e pode levar mais. Do L2, não pode: falta testar.

### 5. A vida de um lote
| De | O que acontece | Para |
|---|---|---|
| começo | o lote chega | em teste |
| em teste | testar, 60 ou mais | disponível |
| em teste | testar, menos de 60 | reprovado |
| disponível | retirar, e sobra | disponível |
| disponível | retirar o último | esgotado |

A [demonstração](/laboratorio/do-pedido-ao-modelo) mostra os estados em desenho.

**E o vencido?** Não é um estado. Ninguém faz nada para um lote vencer: o dia passa. Se fosse um estado, alguém teria de lembrar de mudá-lo toda madrugada. É uma **conta**: hoje passou da validade?

O mesmo vale para "atrasado", no empréstimo.

## Passo a passo: do pedido à análise
1. Ouça uma história real, do começo ao fim. Depois, uma que deu errado.
2. Numere as regras. Cada uma, uma frase.
3. Ponha ao lado de cada exigência o modo de conferir.
4. Escreva o caminho principal e pergunte "e se não?" em cada passo.
5. Ache as coisas. Descarte as que são só um número ou um nome.
6. Tire uma foto e procure uma absurda.
7. Para o que muda de vida, desenhe os estados. O que é só o tempo passando é conta.
8. Leia tudo para quem pediu.

## Para fazer hoje
Pegue um pedido de uma linha que você já recebeu e escreva três regras numeradas que ele escondia.

**Referência.** Conteúdo criado a partir do estudo da disciplina de Modelagem de Sistemas em UML do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.

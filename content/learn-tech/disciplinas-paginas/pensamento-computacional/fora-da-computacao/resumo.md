# Fora da computação

Dividir, simplificar, achar padrões e escrever passos serve para a cozinha, a escola e o posto de saúde. Mas, quando a regra decide sobre **pessoas**, um passo novo entra na lista: olhar quem ela prejudica.

**Para quem é.** Quem cria ou segue regras que decidem sobre gente. Leia antes [Achar o que se repete e escrever o passo a passo](/disciplinas/pensamento-computacional/achar-o-que-se-repete).

## A ideia central: os quatro pilares e a quinta pergunta

| Pilar | Pergunta |
|---|---|
| decomposição | que problemas menores há aqui? |
| abstração | o que importa para esta decisão? |
| padrões | onde isso já foi resolvido? |
| algoritmo | que passos levam à resposta, sempre? |
| **a quinta** | **quem fica pior se a regra errar? E como essa pessoa reclama?** |

## Exemplo completo: a fila do posto de saúde
O posto atende por ordem de chegada. Quem chega às 5h consegue; quem trabalha cedo, não. A equipe quer outra regra. Este exemplo é inventado e **não serve para atendimento real**.

**Decompor.** Receber; ordenar; chamar; atender quem não pôde vir. O problema está em **ordenar**.

**Abstrair.** O que importa: a gravidade, definida por um profissional, e há quanto tempo a pessoa espera. O bairro e a profissão ficam de fora.

**Padrão.** Aeroporto, oficina e pronto-socorro já ordenam por prioridade, e não só por chegada.

**Algoritmo.** Primeiro, a maior gravidade. No empate, quem espera há mais tempo:

```js
const fila = [
  { nome: 'Ana', gravidade: 1, espera: 90 },
  { nome: 'Beto', gravidade: 3, espera: 10 },
  { nome: 'Caio', gravidade: 1, espera: 120 },
];
const ordem = (f) => [...f].sort((a, b) => b.gravidade - a.gravidade || b.espera - a.espera).map((p) => p.nome).join(', ');
console.log(ordem(fila));
```
```tela
Beto, Caio, Ana
```

**O que ficou sem solução.** Quem trabalha cedo continua em desvantagem, porque a espera conta a favor de quem chegou às 5h. Para essa pessoa, a saída é outra, como hora marcada ou atendimento à noite. E uma regra real cumpre as prioridades da lei. O [Estatuto da Pessoa Idosa](https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741.htm), por exemplo, dá preferência a quem tem mais de 80 anos sobre os demais idosos, exceto em emergência.

**A quinta pergunta.** Se chegar gente grave o dia todo, Caio nunca é chamado. Ninguém escreveu "deixe o Caio esperando para sempre". A regra faz isso sozinha. Um conserto: a cada 60 minutos de espera, a pessoa sobe um nível, até o nível 3.

```js
const comEspera = (f) => ordem(f.map((p) => ({ ...p, gravidade: Math.min(3, p.gravidade + Math.floor(p.espera / 60)) })));
console.log(comEspera(fila));
```
```tela
Caio, Beto, Ana
```

Caio chegou ao nível 3 e passou à frente do Beto, que **é** grave. O conserto criou outro problema. E se a espera só subisse até o nível 2? Beto volta para a frente, mas Caio só é chamado quando não houver ninguém de nível 3. Cada teto protege um e deixa o outro. Para os dois, falta algo que a regra não tem: mais gente atendendo, ou uma nova avaliação de quem espera. Quem decide isso é a equipe de saúde, com os números na mão, e não quem escreve o código.

## Os mesmos pilares, em outras áreas
Exemplos nossos:

| Área | O problema | O pilar que mais ajuda |
|---|---|---|
| economia criativa | montar a grade de um festival com três palcos | decomposição: por palco e por horário |
| negócios | descobrir por que os clientes não voltam | padrões: o que os que saíram têm em comum? |
| direito | achar prazos em centenas de processos | algoritmo: a mesma busca, todo dia, sem esquecer |
| engenharia | saber se a ponte aguenta | abstração: um modelo só com peso, vão e material |
| educação | entender onde a turma travou | decomposição: em qual passo da conta? |

## Cuidado com o material
O texto da disciplina cita o COMPAS, um programa usado nos Estados Unidos para estimar se um réu voltará a cometer crimes. Diz, como vantagem, que o algoritmo é imparcial.

Uma [investigação da ProPublica](https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing), de 2016, analisou os resultados no condado de Broward, na Flórida. A [metodologia](https://www.propublica.org/article/how-we-analyzed-the-compas-recidivism-algorithm) está publicada. Entre as pessoas que **não** voltaram a ser presas ou acusadas em dois anos, 44,9% das pessoas negras tinham sido marcadas como de maior risco, contra 23,5% das pessoas brancas. A raça não era uma das perguntas. (Ser preso não é o mesmo que cometer um crime: o estudo só enxerga o que foi registrado.)

Como pode? Uma explicação possível: outras perguntas podem carregar a diferença, como a de ter pai ou mãe que já foi preso.

**O que a empresa respondeu.** A Northpointe, dona do programa, publicou uma [resposta](https://www.documentcloud.org/documents/2998391-ProPublica-Commentary-Final-070616.html) e discordou. Não conseguimos abrir esse documento; o que segue vem de [outra reportagem da ProPublica](https://www.propublica.org/article/bias-in-criminal-risk-scores-is-mathematically-inevitable-researchers-say), do mesmo ano. O argumento da empresa: a nota acerta na mesma proporção nos dois grupos, cerca de 60%. Ou seja, a mesma nota quer dizer o mesmo risco, seja a pessoa negra ou branca. A própria ProPublica achou números próximos: entre os marcados como de maior risco, voltaram a ser acusados 63% das pessoas negras e 59% das brancas.

**Os dois lados mediram coisas diferentes:**

| Medida | Pergunta |
|---|---|
| a da empresa | dos que foram **marcados**, quantos reincidiram? |
| a da ProPublica | dos que **não reincidiram**, quantos foram marcados? |

E as duas podem discordar. Um exemplo nosso, em que A e B são inventados e não representam raça nenhuma, com 100 pessoas em cada grupo e uma regra que acha 60% de quem reincide:

| \ | Grupo A | Grupo B |
|---|---|---|
| reincidem | 50 | 20 |
| marcados | 50 | 20 |
| marcados que reincidem | 30, ou 60% | 12, ou 60% |
| marcados sem reincidir | 20 de 50, ou **40%** | 8 de 80, ou **10%** |

A nota vale o mesmo nos dois grupos, e mesmo assim quem não reincide sofre quatro vezes mais no grupo A. Dá para igualar as duas? Dá, mas então uma terceira deixa de ser igual: de quem reincide, quantos a regra acha. Aqui, são 60% nos dois grupos. Pesquisadores [provaram](https://arxiv.org/abs/1609.05807) algo assim: quando as taxas dos grupos são diferentes, três condições de justiça não cabem juntas, a não ser em casos muito especiais.

O ponto fica: **tirar uma coluna não torna a regra justa. É preciso medir quem ela erra, e dizer qual medida de justiça foi escolhida, e por quê.** Essa escolha é de pessoas, e não do programa.

## Passo a passo: uma regra que decide sobre gente
1. Escreva a decisão em uma frase, e quem ela atinge.
2. Liste os dados usados. Para cada um: por que ele importa?
3. Teste com casos inventados, inclusive os extremos.
4. Conte os erros **por grupo**, e não só no total.
5. Escreva como a pessoa pede revisão, e quem responde.
6. Marque uma data para olhar de novo.

## Para fazer hoje
- [ ] Achei uma regra que decide sobre alguém e perguntei como essa pessoa pede revisão.

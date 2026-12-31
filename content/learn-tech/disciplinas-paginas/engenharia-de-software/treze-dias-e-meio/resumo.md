# Treze dias e meio, com 4% de chance

A equipe foi honesta. Para cada tarefa, disse o tempo mais provável. Somaram, deu 13 dias e meio, e prometeram. A chance de cumprir era de **menos de 4%**. Ninguém mentiu, e ninguém errou a soma. O erro foi outro.

**Antes de começar:** tarefas que esperam por outras e o caminho mais longo, em [Por que projetos atrasam](/disciplinas/engenharia-de-software-ads/por-que-projetos-atrasam).

**Não é de hoje.** Em 1968 e 1969, a OTAN reuniu especialistas em [duas conferências](https://en.wikipedia.org/wiki/NATO_Software_Engineering_Conferences) porque programas grandes atrasavam, estouravam o custo e falhavam. A primeira foi em Garmisch, na Alemanha, e o problema ganhou o nome de **crise do software**. Elas ajudaram a firmar o nome *engenharia de software*: fazer programa com método, medida e responsabilidade, como se faz uma ponte. A comparação tem limite. Ninguém pede para mudar a ponte de rio no meio da obra.

## A ideia central: o atraso não tem teto
Uma tarefa de 4 dias pode levar 2, se tudo der certo. Pode levar 9, se der errado. Ganha-se pouco na sorte e perde-se muito no azar. O "mais provável" não fica no meio: ele fica perto do melhor caso.

Por isso, peça **três** números: o bom, o provável e o ruim. A conta rápida com os três é uma média com pesos: (bom + 4 × provável + ruim) ÷ 6. Ela está em [Partir o trabalho até caber na mão](/disciplinas/gestao-de-projetos/partir-o-trabalho-ate-caber-na-mao). Aqui se vai além da média.

## Exemplo completo: a rede de ferramentas do bairro
Uma associação quer controlar o empréstimo de furadeiras e escadas. As tarefas:

| Tarefa | Bom | Provável | Ruim | Espera por |
|---|---|---|---|---|
| cadastro | 2 | 3 | 7 | nada |
| emprestimo | 3 | 5 | 12 | cadastro |
| aviso | 2 | 4 | 9 | cadastro |
| testar | 2 | 4 | 9 | emprestimo, aviso |
| abrir | 1 | 1,5 | 3 | testar |

Com os prováveis, o caminho mais longo dá 3 + 5 + 4 + 1,5 = **13,5**.

Agora um programa nosso sorteia uma duração para cada tarefa, dentro da faixa dela, e calcula o prazo. Faz isso cem mil vezes. O sorteio usa a curva **triangular**: sobe do bom até o provável e desce até o ruim.

| Prometer | Chance de cumprir |
|---|---|
| 13,5 dias | 4% |
| 15 dias | 14% |
| 18 dias | 54% |
| 20 dias | 80% |

Outra curva muda os números. A **beta-PERT**, que acredita mais no "provável", dá perto de 14% para os 13,5 dias. Continua improvável.

A pergunta deixa de ser "quando fica pronto?" e passa a ser "que risco você aceita?". É uma conversa muito melhor.

A [demonstração](/laboratorio/treze-dias-e-meio) deixa você escolher o prazo e ver a chance, juntar tarefas e aumentar o pior caso de uma delas.

## Por que juntar piora
Tarefas ao mesmo tempo parecem economizar. Mas o conjunto só acaba quando a **última** acaba. Com tarefas iguais, de 2, 4 e 9 dias:

| Tarefas em paralelo | Chance de todas em até 5 dias |
|---|---|
| 1 | 54% |
| 3 | 16% |
| 10 | 0,2% |

Uma reunião com dez pessoas começa quando chega a mais atrasada.

## Passo a passo: estimar sem adivinhar
1. Quem vai fazer estima. Quem vai cobrar, não.
2. Cada pessoa escreve os três números **antes** de ouvir os outros.
3. Muito diferentes? Conversem: alguém sabe de algo que os outros não sabem.
4. Divida o que passar de alguns dias.
5. Some pelas dependências, e não pela lista.
6. Diga o prazo **com a chance**: "20 dias, com 80%".
7. Refaça toda semana, com o que já se sabe.

## Para fazer hoje
Pegue a sua próxima tarefa e escreva os três números. No fim, anote quanto levou.

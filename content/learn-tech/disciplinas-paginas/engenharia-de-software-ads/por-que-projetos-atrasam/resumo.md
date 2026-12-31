# Por que projetos atrasam

"Falta só testar." Quem já ouviu essa frase três semanas seguidas conhece o problema. Programar é uma parte do trabalho. **Engenharia de software** é cuidar do trabalho inteiro: entender, planejar, desenhar, construir, conferir, entregar e manter.

Nesta disciplina, um projeto só atravessa os nove capítulos: a **agenda de consertos** de uma oficina comunitária de bicicletas. Hoje, a agenda é um caderno. Quem coordena é seu Nilo; Rita e Caio são voluntários.

## A ideia central: o prazo não é a soma das tarefas

Um programa parece simples porque não se vê o que falta. Uma casa sem telhado qualquer um percebe. Um sistema sem cópia de segurança parece pronto.

Por isso, o trabalho é dividido em atividades, e cada uma deixa algo que dá para olhar:

| Atividade | Pergunta | O que fica |
|---|---|---|
| Comunicação | o que dói, e para quem? | lista do que o sistema precisa fazer |
| Planejamento | em que ordem, até quando? | tarefas, prazos e riscos |
| Modelagem | como as peças se encaixam? | desenhos e decisões |
| Construção | funciona? | código e testes |
| Entrega | dá para usar no dia a dia? | sistema no ar, ajuda e retorno de quem usa |

Outras atividades correm **o tempo todo**, por baixo dessas: acompanhar o prazo, cuidar dos riscos, revisar, medir e guardar as versões.

Os livros também desenham a área em quatro camadas. A **qualidade** sustenta tudo; sobre ela vem o **processo** (a ordem do trabalho), depois os **métodos** (como fazer cada parte) e, por fim, as **ferramentas**. Comprar uma ferramenta não conserta um processo que não existe.

Um **projeto** é temporário: começa, entrega algo único e acaba. O sistema continua, e a manutenção costuma ser a parte mais longa.

## Exemplo completo: quando a agenda fica pronta?
Rita listou as tarefas. Cada uma tem dias de trabalho e espera por outras.

| Tarefa | Dias | Espera por |
|---|---|---|
| conversar com seu Nilo | 2 | nada |
| desenhar as telas | 3 | conversar |
| montar o banco | 4 | desenhar |
| fazer as telas | 6 | desenhar |
| testar | 3 | banco e telas |
| imprimir o cartaz | 2 | conversar |
| abrir para todos | 1 | testar e cartaz |

```js
const tarefas = {
  conversar: { dias: 2, espera: [] },
  desenhar: { dias: 3, espera: ['conversar'] },
  banco: { dias: 4, espera: ['desenhar'] },
  telas: { dias: 6, espera: ['desenhar'] },
  testar: { dias: 3, espera: ['banco', 'telas'] },
  cartaz: { dias: 2, espera: ['conversar'] },
  abrir: { dias: 1, espera: ['testar', 'cartaz'] },
};

function fim(nome) {
  const { dias, espera } = tarefas[nome];
  return dias + Math.max(0, ...espera.map(fim));
}

const soma = Object.values(tarefas).reduce((total, t) => total + t.dias, 0);
console.log(`soma: ${soma} dias`);
console.log(`prazo: ${fim('abrir')} dias`);
```
```tela
soma: 21 dias
prazo: 15 dias
```

Há 21 dias de trabalho, e a agenda pode abrir em 15, porque banco, telas e cartaz andam ao mesmo tempo. Isso só vale **se houver gente**: pelo menos duas pessoas. Enquanto Rita desenha, Caio faz o cartaz; depois, um fica com as telas e o outro com o banco. Sozinha, Rita leva 21.

O prazo é o tamanho do **caminho mais longo**: conversar, desenhar, telas, testar, abrir. Ele se chama *caminho crítico*. A conta inteira, com as folgas, está em [O caminho que manda no prazo](/disciplinas/gestao-de-projetos/o-caminho-que-manda-no-prazo). Qual atraso preocupa?

```js
function prazoSeAtrasar(nome, dias) {
  tarefas[nome].dias += dias;
  const novo = fim('abrir');
  tarefas[nome].dias -= dias;
  return novo;
}
for (const nome of ['cartaz', 'banco', 'telas']) {
  console.log(`${nome} atrasa 2 dias: prazo vira ${prazoSeAtrasar(nome, 2)}`);
}
```
```tela
cartaz atrasa 2 dias: prazo vira 15
banco atrasa 2 dias: prazo vira 15
telas atrasa 2 dias: prazo vira 17
```

O banco tem 2 dias de **folga**; o cartaz tem mais. As telas não têm nenhuma: cada dia perdido ali é um dia a mais no fim.

## Quem cuida de quê num projeto
O material do curso segue o guia PMBOK (na divisão das edições até a sexta), de gestão de projetos. Cinco grupos de trabalho se repetem em qualquer projeto:

| Grupo | Na oficina |
|---|---|
| Iniciar | seu Nilo autoriza, e o objetivo cabe numa frase |
| Planejar | tarefas, prazo, custo e riscos |
| Executar | fazer o combinado |
| Acompanhar | comparar o feito com o planejado, toda semana |
| Encerrar | entregar, aceitar e anotar o que se aprendeu |

O guia separa ainda os assuntos: escopo, prazo, custo, qualidade, pessoas, comunicação, riscos, compras, quem é afetado e a integração de tudo. Num projeto pequeno, uma pessoa cuida de todos. A lista serve para **não esquecer** nenhum.

A tabela de tarefas nasce do **escopo**: divide-se a entrega em partes, e as partes em pacotes que alguém consegue fazer e outra pessoa consegue conferir.

## Passo a passo: um prazo que se defende
1. Escreva a entrega numa frase.
2. Divida em partes. Pare quando cada tarefa couber em poucos dias.
3. Para cada tarefa, pergunte: "o que precisa estar pronto antes?".
4. Estime com quem vai fazer, não por ele.
5. Ache o caminho mais longo e marque as tarefas sem folga.
6. Toda semana, refaça a conta com o que já aconteceu.

## Para fazer hoje
- [ ] Listei as tarefas de algo que estou fazendo e escrevi, ao lado de cada uma, o que ela espera.

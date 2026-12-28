# O dia não cabe

A Gráfica Três Irmãs fica numa esquina. A Zuleica atende, a Neide imprime e a Marli faz as contas. O Tomé, aprendiz, faz o resto.

Às 18h, o Tomé estava exausto. Tinha respondido 43 mensagens, buscado café, procurado uma tesoura e ajudado um senhor a girar uma foto.

— E o convite do casamento? — perguntou a Neide.

O convite era o único trabalho importante com prazo naquele dia.

**Para quem é.** Para quem termina o dia cansado e sem saber o que fez. **Para ir mais fundo:** as técnicas uma a uma, no programa [Produtividade, Hábitos e Metas](https://learn-tech-pied.vercel.app/program/carreira-soft-skills/1004); montar uma semana de estudo, em [Como estudar sozinho, com pouco tempo](https://douglasabnovato.github.io/career/guias/estudar-sozinho.html).

## A ideia central: urgente faz barulho; importante, não

Duas palavras parecidas ajudam a começar:

- **eficácia:** fazer a coisa certa;
- **eficiência:** fazer bem, com pouco gasto.

Responder 43 mensagens depressa é eficiente. Se o convite era o que importava, não foi eficaz.

Na gráfica, a tabela conhecida pelo nome de Eisenhower ficou assim:

| Importância \ hora | Urgente: tem hora | Não urgente |
|---|---|---|
| **Importante** | faça agora: o convite de hoje | **marque um horário**: limpar a máquina, aprender o programa novo |
| **Não importante** | passe a alguém, ou responda em bloco | solte |

O quadrado que some é o do importante sem hora. Ninguém telefona para lembrar que a máquina precisa de limpeza. A máquina avisa depois, no sábado, com um pedido dentro.

**Importante para quem?** Vale perguntar. O que é pequeno para você pode ser o que trava o dia de outra pessoa.

## Exemplo completo: o dia do Tomé, de novo

**1. Liste e estime.** Cinco tarefas, em minutos.

**2. Some e compare com o dia.** Como aprendiz, ele trabalha 6 horas, o [limite da lei](https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5452-1-maio-1943-415500-normaatualizada-pe.html) na regra geral. Pode chegar a 8 para quem já terminou o ensino fundamental, se as aulas do curso entrarem na conta. Mas interrupção existe: conte só com 5 livres.

**3. Escolha a ordem.** Primeiro o que é importante e tem hora.

```js
const tarefas = [
  { nome: 'convite do casamento', minutos: 120, importante: true, urgente: true },
  { nome: 'arrumar o papel', minutos: 60, importante: true, urgente: false },
  { nome: 'mensagens', minutos: 60, importante: false, urgente: true },
  { nome: 'estudar o programa novo', minutos: 90, importante: true, urgente: false },
  { nome: 'arrumar a vitrine', minutos: 45, importante: false, urgente: false },
];
const peso = (t) => (t.importante ? 2 : 0) + (t.urgente ? 1 : 0);
let livres = 300;
for (const t of [...tarefas].sort((a, b) => peso(b) - peso(a))) {
  const cabe = t.minutos <= livres;
  if (cabe) livres -= t.minutos;
  console.log(`${cabe ? 'hoje  ' : 'depois'} ${t.nome} (${t.minutos})`);
}
console.log(`sobram ${livres} minutos`);
```
```tela
hoje   convite do casamento (120)
hoje   arrumar o papel (60)
hoje   estudar o programa novo (90)
depois mensagens (60)
depois arrumar a vitrine (45)
sobram 30 minutos
```

As mensagens ficaram para depois, e isso não pode ser "nunca". O Tomé usou os 30 minutos que sobraram para responder só as que tinham hora. Um programa ordena; **quem conhece os clientes decide**.

## Por que o trabalho demora mais que o previsto

Ao estimar, a gente imagina o dia em que nada dá errado. Tem nome: [falácia do planejamento](https://www.cambridge.org/core/books/abs/heuristics-and-biases/inside-the-planning-fallacy-the-causes-and-consequences-of-optimistic-time-predictions/CA157EF59A218C2B906A1795089E7650). Acontece até com quem já viu tarefas iguais atrasarem.

O remédio é olhar para trás. Quanto demoraram os **últimos** três convites? 100, 130 e 160 minutos. A média é 130. "Uns 60, se eu correr" é um desejo.

## Uma coisa por vez

Quem faz duas tarefas que pedem atenção, em geral, **troca** de uma para a outra. A cada troca, [costuma demorar mais e errar mais](https://www.hawaii.edu/behavior/306/downloads/Multitasking%20-%20Dzubak.pdf).

O que ajuda:

- avisar: "volto às 10h30";
- fechar as mensagens por um período, se o trabalho permite;
- anotar onde parou, antes de atender alguém;
- trabalhar em blocos com pausa, como os 25 minutos da [técnica Pomodoro](https://www.pomodorotechnique.com/what-is-the-pomodoro-technique/).

Nem todos podem escolher. Quem atende balcão é interrompido por ofício. Nesse caso, combine com a equipe uma hora protegida para cada um.

### Quando o problema não é você

Se a lista certa, na ordem certa, continua sem caber, não falta organização: **sobra trabalho**. Isso se conversa com números: "são 12 horas de tarefa num dia de 8; qual sai?" O que responder a quem diz que tudo é urgente está em [A impressora parou de novo](/disciplinas/introducao-a-analise-de-sistemas/a-impressora-parou-de-novo). Cansaço que não passa com descanso merece ajuda de saúde, e não outro aplicativo.

## Passo a passo: planejar amanhã, em dez minutos

1. Escreva tudo o que está na cabeça.
2. Marque o que tem hora e o que faz diferença.
3. Estime pelo que já aconteceu.
4. Some. Conte com menos horas do que o dia tem.
5. Escolha **uma** tarefa que, feita, já faz o dia valer.
6. Dê horário a uma coisa importante que ninguém está cobrando.
7. No fim do dia, veja o que atrapalhou. É dado, e não culpa.

## Para fazer hoje

- [ ] Escolha uma tarefa importante que ninguém cobra e ponha-a na agenda, com hora.

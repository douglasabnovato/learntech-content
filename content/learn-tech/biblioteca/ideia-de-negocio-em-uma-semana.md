# Uma ideia de negócio em uma semana

**O que é.** Um roteiro de sete dias que leva uma equipe da pergunta à apresentação, com uma ordem clara: primeiro o problema, depois a tela do aplicativo.

**Para quem.** Grupo de faculdade, de curso ou de amigos com uma ideia e sem saber por onde começar.

**O que foi lido.** O cronograma e boa parte do regulamento de um desafio de startups para universitários, de 2023. O original durava pouco mais de duas semanas: aqui ele foi **adaptado para 7 dias**. Nomes, prêmio e contatos ficaram fora. O exemplo, as notas, o código e os exercícios são nossos.

**De qual site é.** Este texto é do [Bootcamps](https://douglasabnovato.github.io/bootcamps), o site de eventos e formações do LearnTech, e mora aqui na Biblioteca.

## A ideia central: ache cedo o que pode derrubar a ideia
Uma ideia nova é uma pilha de suposições. Algumas, se estiverem erradas, derrubam tudo. Quem começa pela tela do aplicativo descobre isso no fim. Quem começa pelas pessoas descobre no segundo dia, quando mudar ainda é barato.

## O roteiro
| Dia | Trabalho | O que fica pronto |
|---|---|---|
| 1 | formar a equipe e escolher o problema | uma frase com o problema |
| 2 | conversar com quem vive o problema | cinco conversas anotadas |
| 3 | separar o que se sabe do que se supõe | uma matriz CSD e um mapa de interessados |
| 4 | desenhar o negócio em uma página | um quadro *Lean Canvas* |
| 5 | montar a apresentação | o roteiro da fala |
| 6 e 7 | ouvir críticas, ensaiar e gravar | a apresentação gravada |

- **Matriz CSD:** três colunas, com certezas, suposições e dúvidas.
- **Mapa de interessados:** quem usa, quem paga, quem decide e quem pode impedir. Nem sempre é a mesma pessoa.
- **Lean Canvas:** uma página com problema, público, proposta, solução, canais, receita, custos, medida e vantagem.

## Exemplo completo: o lembrete de prazos
**Dia 1, a frase:** "Estudantes que trabalham perdem o prazo de atividades." A equipe já sonha com um aplicativo que manda lembretes.

**Dia 2, as conversas.** Ninguém pergunta "você usaria um lembrete?". A pergunta é sobre o que **já aconteceu**: "conte a última vez em que você perdeu um prazo".

| Pessoa | O que contou | Motivo |
|---|---|---|
| A | saiu do trabalho às 22 h e dormiu | falta de tempo |
| B | viu o aviso, e não tinha duas horas livres | falta de tempo |
| C | achou que era na semana seguinte | esqueceu |
| D | começou, e a tarefa era maior do que parecia | falta de tempo |
| E | não entendeu o que era para entregar | não entendeu |

Três de cinco perderam por **falta de tempo**, e só uma esqueceu. O lembrete ajudaria uma pessoa. Cinco conversas não provam nada sobre todos os estudantes, mas bastam para desconfiar da primeira ideia.

**Dia 3, a matriz:**

| Certezas | Suposições | Dúvidas |
|---|---|---|
| o prazo está no portal | as pessoas pagariam 5 reais por mês | quanto tempo cada tarefa pede? |

**Dia 4, a mudança.** A ideia vira outra: uma lista que mostra **quantas horas** cada tarefa costuma pedir, para a pessoa começar antes. Nenhuma tela foi jogada fora, porque nenhuma tinha sido feita.

### Parte 1: Qual suposição testar primeiro
A equipe dá duas notas, de 1 a 3: o **estrago**, se a suposição estiver errada, e a **certeza** que já tem. Muito estrago com pouca certeza vem primeiro.

```js
const risco = (s) => s.estrago * (4 - s.certeza);
const fila = (lista) =>
  [...lista].sort((x, y) => risco(y) - risco(x)).map((s) => `${risco(s)} ${s.frase}`);

const suposicoes = [
  { frase: 'a cor azul agrada', estrago: 1, certeza: 1 },
  { frase: 'perdem o prazo porque esquecem', estrago: 3, certeza: 1 },
  { frase: 'leem a mensagem na hora', estrago: 2, certeza: 2 },
  { frase: 'pagam 5 reais por mês', estrago: 3, certeza: 2 },
];

console.log(fila(suposicoes).join('\n'));
```

```text
9 perdem o prazo porque esquecem
6 pagam 5 reais por mês
4 leem a mensagem na hora
3 a cor azul agrada
```

A nota é um palpite da equipe, e não uma medida. Ela serve para todos discutirem a mesma lista. Sobre a cor azul ninguém sabe nada, e mesmo assim ela fica por último: errar a cor não derruba a ideia.

### Parte 2: A apresentação de 3 minutos
| Parte | Tempo |
|---|---|
| O problema | 40 s |
| Quem sofre com ele | 20 s |
| A solução | 50 s |
| O que vocês testaram | 40 s |
| O pedido | 30 s |
| **Total** | **180 s** |

"O que vocês testaram" separa a equipe que conversou da que imaginou. Conte também o que deu errado: "achávamos que era esquecimento, e era falta de tempo". O **pedido** diz o que você quer de quem ouve: uma turma para testar, um contato, uma hora de orientação.

## Antes de se inscrever num desafio, leia o regulamento
Procure cinco coisas: quem pode participar, como se desempata, como o prêmio é dividido, como usam a sua imagem e **de quem é a ideia** no fim. Se não estiver claro, pergunte por escrito e guarde a resposta.

E uma regra da casa: senha não entra no documento do grupo. Um cronograma passa por muitas mãos.

## Exercícios resolvidos
### 1. A equipe acrescentou: "a faculdade deixa ler os prazos do portal", com estrago 3 e certeza 1. Onde ela entra na fila?

<details>
<summary>Resposta do exercício 1</summary>

O risco é 3 × (4 − 1) = **9**, empatado com a primeira. As duas vêm antes das outras. No empate, comece pela mais barata de testar: aqui, um e-mail para a secretaria.

</details>

### 2. O roteiro da fala tem 450 palavras, e vocês falam 130 por minuto. Cabe em 3 minutos?

<details>
<summary>Resposta do exercício 2</summary>

**Não.** Em 3 minutos cabem 3 × 130 = **390** palavras. Sobram 60. Corte frases inteiras, e não fale mais depressa. Conte as palavras por minuto de vocês: 130 é só o número deste exercício.

</details>

### 3. O serviço custa 60 reais por mês para ficar no ar, e cada pessoa paga 5. Quantas precisam pagar? E quantas precisam conhecer, se 1 em cada 10 assina?

<details>
<summary>Resposta do exercício 3</summary>

60 ÷ 5 = **12** pessoas pagam o custo. Se 1 em cada 10 assina, 12 × 10 = **120** precisam conhecer. A conta ainda não paga o trabalho de ninguém. "1 em cada 10" é outra suposição: ponha na matriz.

</details>

### 4. Cinco pessoas disseram: "que legal, eu usaria!". Isso prova que a ideia é boa?

<details>
<summary>Resposta do exercício 4</summary>

**Não.** Elogio é educação. Vale mais o que a pessoa **já fez**: procurou uma solução? Pagou por alguma? Montou uma planilha? Peça um passo pequeno, como testar na sexta. Quem aceita o passo mostra interesse.

</details>

### 5. Conserte a pergunta: "Você não acha chato perder prazo e não gostaria de um aplicativo que avisa?"

<details>
<summary>Resposta do exercício 5</summary>

Ela já traz a resposta e a solução. Uma boa troca: "**Conte a última vez em que você perdeu um prazo.** O que aconteceu antes?" Depois, fique em silêncio. Há outras certas: o que importa é falar do passado, e não da sua ideia.

</details>

### 6. Ponha cada frase na coluna certa: (a) "o portal mostra o prazo", que a equipe abriu e viu; (b) "professores vão gostar"; (c) "quantas matérias uma pessoa faz ao mesmo tempo?"

<details>
<summary>Resposta do exercício 6</summary>

(a) **certeza**, porque alguém conferiu. (b) **suposição**: é uma afirmação que ninguém testou. (c) **dúvida**: é uma pergunta aberta. Uma suposição vira certeza quando há um fato para mostrar, e não quando todos da equipe concordam.

</details>

### 7. As cinco conversas foram com colegas da mesma sala, e nenhum trabalha. Qual é o problema?

<details>
<summary>Resposta do exercício 7</summary>

A frase do dia 1 fala de estudantes **que trabalham**, e nenhum dos cinco trabalha. As conversas respondem sobre outras pessoas. Procure quem vive o problema: a turma da noite, por exemplo. Peça a cada pessoa que indique mais uma, de outra turma ou de outro trabalho, para não ficar sempre no mesmo círculo.

</details>

### 8. O prêmio é de 10.000 reais. O regulamento divide em partes iguais entre quem está na equipe **no dia da final**. Eram 5, e 1 saiu na véspera. Quanto fica para cada um?

<details>
<summary>Resposta do exercício 8</summary>

São 4 pessoas: 10.000 ÷ 4 = **2.500** reais. Quem saiu não recebe, por essa regra. Por isso, combinem no primeiro dia, por escrito, o que acontece se alguém sair. Vejam também se há algum desconto sobre o prêmio.

</details>

### 9. Na véspera, uma pessoa da mentoria diz: "troquem o público, isso não vende". O que fazer?

<details>
<summary>Resposta do exercício 9</summary>

Pergunte **por quê**, e anote. Se ela trouxe um fato que vocês não tinham, conte isso na apresentação como o próximo teste. Se é opinião, compare com as cinco conversas. Trocar tudo na véspera apaga o que vocês aprenderam. Quem decide é a equipe.

</details>

### 10. O regulamento diz: "as ideias inscritas poderão ser usadas pela organização". Vocês se inscrevem?

<details>
<summary>Resposta do exercício 10</summary>

Depende do que querem. Para aprender e conhecer gente, pode valer. Se pretendem abrir o negócio, pergunte antes, **por escrito**: usadas como, por quanto tempo, e a equipe continua podendo usar? Sem resposta clara, mostrem uma ideia que aceitam dividir. Esta resposta não é orientação jurídica: para um contrato, procure uma pessoa da área.

</details>

## Para fazer hoje
- [ ] Escrevi o problema em uma frase, sem falar de aplicativo.
- [ ] Escrevi uma certeza, uma suposição e uma dúvida.
- [ ] Marquei a primeira conversa com quem vive o problema.

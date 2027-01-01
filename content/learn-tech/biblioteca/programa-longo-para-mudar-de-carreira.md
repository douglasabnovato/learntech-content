# Um programa longo para mudar de carreira: o que olhar antes de entrar

**O que é.** Como ler um programa de meses antes de se inscrever, com as regras e as datas de uma turma de 2023, e o que aproveitar dele sem estar matriculado.

**Para quem.** Quem quer trocar de área e precisa de um caminho com datas.

**O que foi lido.** O manual do estudante, inteiro, de uma turma de 2023 do Oracle Next Education (ONE), da Oracle com a Alura, mais telas do canal da turma e dos cursos. As aulas não foram assistidas, e nenhuma tela foi copiada. As regras e as datas são daquela turma: confira as de hoje na [página oficial](https://www.oracle.com/br/education/oracle-next-education/). Os exemplos e os exercícios são nossos.

## A ideia central: leia as fases como um contrato
O programa durava seis meses. Os dois primeiros eram de seleção. Nos quatro seguintes vinham a especialização, em front-end **ou** back-end, e as formações de agilidade e empreendedorismo. Cada fase faz uma pergunta:

| Fase | O que pergunta a você |
|---|---|
| Seleção | por que agora? |
| Desenvolvimento pessoal | consegue manter uma rotina? |
| Iniciação e desafio | termina o que começa? |
| Especialização | o que quer fazer todo dia? |
| Agilidade e empreendedorismo | sabe trabalhar com outros? |

**Procure a regra de conclusão.** Naquela turma, ela estava nas perguntas frequentes. Para se formar, era preciso concluir seis formações: três técnicas e três de comportamento e negócio. Só se podia escolher **uma** especialização. Os desafios faziam parte da experiência completa, mas não eliminavam ninguém.

**Procure as datas.** O calendário de front-end mostra o ritmo:

| 2023 | O que abria |
|---|---|
| 31 de maio | agilidade |
| 6 de junho | front-end |
| 12 de junho | desafio 1 |
| 20 de junho | empreendedorismo |
| 26 de junho | desafio 2 |
| 31 de julho | React |
| 7 de agosto | desafio 3 |
| início de outubro | fim das trilhas obrigatórias |

Repare em junho: quatro aberturas em 20 dias. É ali que a rotina é testada. O próprio calendário avisava que as datas podiam mudar.

**Faça a conta das horas.** Um exemplo inventado: 180 horas em 20 semanas são 9 por semana. Se você tem 6, faltam 3 por semana, e **60** no fim. Descubra isso antes de entrar.

## Exemplo completo: um código que volta
Esconder um texto trocando letras parece fácil. Difícil é **voltar ao original sempre**. Vamos trocar `a` por `4` e `e` por `3`:

```js
const irSimples = (t) => t.replaceAll('a', '4').replaceAll('e', '3');
const voltarSimples = (t) => t.replaceAll('4', 'a').replaceAll('3', 'e');
```

`"casa"` vira `"c4s4"` e volta. Mas `"sala 4"` vira `"s4l4 4"` e volta como **"sala a"**. O `4` original se perdeu.

O conserto usa um sinal de aviso, o `~`, e protege o próprio sinal:

```js
const ida = { a: '~1', e: '~2', '~': '~0' };
const volta = { '~1': 'a', '~2': 'e', '~0': '~' };
const ir = (t) => t.replace(/[ae~]/g, (letra) => ida[letra]);
const voltar = (t) => t.replace(/~[012]/g, (par) => volta[par]);
```

Agora `"sala 4"` vira `"s~1l~1 4"` e volta certo. E `"~1"` vira `"~01"` e também volta.

**Como testar?** Um exemplo não basta. A regra é `voltar(ir(texto)) === texto` para **qualquer** texto. Sorteie mil textos com essas letras e confira todos:

```js
function testarVolta(vezes) {
  const letras = 'ae~012 z';
  for (let i = 0; i < vezes; i++) {
    const tamanho = Math.floor(Math.random() * 20);
    const texto = Array.from({ length: tamanho }, () => letras[Math.floor(Math.random() * letras.length)]).join('');
    if (voltar(ir(texto)) !== texto) return `falhou com "${texto}"`;
  }
  return 'todos voltaram';
}
```

Isto é uma codificação, e não segurança. Quem conhece a tabela lê tudo.

## O que os cursos de rotina cobriam
A fase pessoal tinha cursos sobre aprender, focar, criar hábitos e montar um perfil profissional. Os temas, pelos títulos das aulas:

- **Aprender:** talento ou disciplina, prática distribuída no lugar de estudar tudo na véspera, metas e rotina.
- **Focar:** a ilusão de fazer várias coisas ao mesmo tempo, crenças e força de vontade.
- **Criar hábitos:** adiar tarefas, trocar um hábito por outro e autodisciplina.

## A base técnica: um site em quatro degraus
A iniciação construía **um só site**, de uma barbearia, e cada curso acrescentava uma camada:

1. uma página com título, texto, imagem e lista;
2. uma segunda página, com menu, posição e bordas;
3. a página de contato, com formulário e tabela;
4. o acabamento: conteúdo externo, sombra e a versão para celular.

Ao lado, um curso de Git: ramos para duas pessoas trabalharem sem se atrapalhar, união, conflitos e marcação de versões.

**O que copiar da ideia:** faça um projeto que cresce, no lugar de exercícios soltos. No segundo degrau, você descobre o que fez mal no primeiro. Para montar o seu, veja [Estudar por desafio](/biblioteca/estudar-por-desafio).

## A fase de agilidade, em cinco ideias
Eram quatro cursos: fundamentos, gestão, empresa e organização de equipes. O resumo é nosso, e os exemplos também.

**1. Entregar valor cedo.** Um bairro precisa dos avisos da escola. Um portal leva quatro meses. Um quadro na porta, com uma foto diária no grupo, leva um dia. O portal pode vir depois, e já se saberá o que as pessoas perguntam.

**2. Priorizar é ordenar.** Se tudo é urgente, nada foi priorizado. Separe o **urgente** do **importante**. O importante sem pressa fica fácil de adiar, e por isso precisa de data.

**3. O trabalho flui ou para.** Dez tarefas começadas valem menos que três prontas. Limite o que está em andamento.

**4. Autonomia não é ausência de liderança.** Delegar tem níveis: decido e aviso; pergunto antes de decidir; decidimos juntos; você decide e me conta. A confusão nasce quando cada pessoa imagina um nível diferente. **Combine o nível, decisão por decisão.**

**5. A equipe tem tudo de que precisa.** No modelo em etapas, quem analisa entrega um documento a quem desenha, que entrega a quem programa, e o erro pode aparecer só no fim. Numa equipe ágil, os conhecimentos necessários estão **na mesma equipe**.

**Uma lição a mais:** nenhum organograma é obrigatório. Uma empresa com muita hierarquia ganha controle e perde velocidade, mas também pode ser ágil, se as áreas conversam. Duas áreas isoladas se aproximam quando dividem **uma meta**, e não só um processo.

## Três dicas nossas
Estas não vêm do programa:

- Marque dia, hora e tarefa: "terça, 40 minutos, um exercício".
- Se parou, volte pela menor tarefa, e não pela mais atrasada.
- Conte aos outros o que aprendeu, com as suas palavras. Não publique material do curso.

## Exercícios resolvidos
### 1. Um curso de 240 horas dura 24 semanas. Você tem 5 horas por semana. Cabe?

<details>
<summary>Resposta do exercício 1</summary>

**Não.** São 10 horas por semana, e você tem metade. No seu ritmo, ele levaria **48** semanas. Pergunte se o acesso continua depois do fim da turma, ou procure mais 5 horas antes de entrar.

</details>

### 2. Na versão simples, o que acontece com "dia 3"?

<details>
<summary>Resposta do exercício 2</summary>

Vira `"di4 3"` e volta como **"dia e"**. Qualquer texto com `3` ou `4` se estraga, porque o código usa esses números para outra coisa.

</details>

### 3. Na versão com aviso, o que vira "~a"?

<details>
<summary>Resposta do exercício 3</summary>

**`"~0~1"`.** O `~` vira `~0`, e o `a`, `~1`. Na volta, a busca lê de dois em dois e devolve `"~a"`.

</details>

### 4. E se, no lugar de uma busca só, eu trocar em sequência: primeiro o "a", depois o "e", por último o "~"?

<details>
<summary>Resposta do exercício 4</summary>

Quebra. O `"a"` vira `"~1"`, e a última troca mexe no que a primeira escreveu: **`"~01"`**. Na volta, sai `"~1"`, e não `"a"`. Trocar o `~` **primeiro** conserta a ida, mas uma busca só evita a dúvida.

</details>

### 5. O que `voltar('~3')` devolve? Isso é um erro?

<details>
<summary>Resposta do exercício 5</summary>

Devolve **`"~3"`**, sem mudar nada. A função `ir` nunca escreve `~3`, porque `"~3"` vira `"~03"`. Então esse texto chegou estragado, ou não passou por `ir`. Num programa de verdade, avise em vez de aceitar calado.

</details>

### 6. Uma escola vende uma oficina de fotografia. Há quem faça a página, quem ensine, quem cobre e quem cuide do Instagram. Qual é o menor grupo que gera valor sozinho?

<details>
<summary>Resposta do exercício 6</summary>

**Página, aula e cobrança.** Neste exemplo, a venda é pela página: sem uma das três, ninguém compra e aprende. O Instagram ajuda, mas a oficina existe sem ele.

</details>

### 7. "Pode escolher a biblioteca de gráficos, mas me mostre antes." A pessoa escolheu e só avisou depois. O que houve?

<details>
<summary>Resposta do exercício 7</summary>

Um desencontro de nível. O pedido era "pergunto antes de decidir", e a pessoa entendeu "você decide e me conta". Antes de ver falta de respeito, confira o combinado. Na próxima tarefa, escreva o nível.

</details>

### 8. Vendas promete em 5 dias, e a entrega leva 9. Cada área bate a própria meta. O que mudar?

<details>
<summary>Resposta do exercício 8</summary>

**A meta.** Por exemplo: "90% dos pedidos chegam no prazo prometido", das duas áreas. Com ela, vendas tem motivo para perguntar antes de prometer.

</details>

### 9. Consertar o pagamento que falha hoje; escrever testes; responder a uma propaganda; trocar a cor do botão, a pedido, para hoje. Em que ordem?

<details>
<summary>Resposta do exercício 9</summary>

1. **O pagamento**, agora: urgente e importante.
2. **Os testes**, com data marcada: importante, sem pressa.
3. **A cor do botão**, combinar outro dia ou passar a alguém: urgente, pouco importante.
4. **A propaganda**, nada.

</details>

### 10. O quadro na porta custa 1 dia e atende 60 das 100 famílias. O portal custa 80 dias e atende 90. Quanto cada dia de portal acrescenta?

<details>
<summary>Resposta do exercício 10</summary>

90 − 60 = 30 famílias em 80 dias: **0,375 por dia**, contra 60 no primeiro dia. Comece pelo quadro. As 10 famílias que ficam de fora dos dois precisam de outro caminho: pergunte a elas.

</details>

## Para fazer hoje
- [ ] Achei a regra de conclusão do programa que me interessa.
- [ ] Fiz a conta das horas com a minha semana.
- [ ] Achei um texto que quebra a versão simples.

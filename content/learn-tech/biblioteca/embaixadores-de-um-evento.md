# Embaixadores de um evento: quem leva o convite

**O que é.** Um jeito de chamar pessoas que levam o convite de um evento até o grupo delas, com um texto pronto, uma tabela de acompanhamento e a conta do resultado.

**Para quem.** Quem organiza um encontro de comunidade, e já percebeu que postar não enche a sala.

**O que foi lido.** Uma planilha pequena de convites para embaixadores de um evento. Os nomes e as respostas das pessoas ficaram fora, e este texto não conta aquele evento. O método, os grupos, as datas, os números, o código e os exercícios são nossos, e inventados.

**De qual site é.** Este texto é do [Bootcamps](https://douglasabnovato.github.io/bootcamps), o site de eventos e formações do LearnTech, e mora aqui na Biblioteca.

## A ideia central: comece pelos grupos, e não pelos nomes
Uma postagem chega a quem já segue você. O **embaixador** é alguém que participa de outro grupo e leva o convite até lá. Por isso, a primeira pergunta não é "quem eu conheço?", e sim **"quem deveria estar aqui e ainda não vem?"**. Escreva os grupos. Depois, para cada um, procure alguém que já faça parte.

## Um convite que se pode recusar
Troque o que está entre colchetes:

```text
Oi! Estamos organizando [evento], em [data]. Você toparia ser embaixador ou embaixadora? São três coisas: contar para o seu grupo, compartilhar dois avisos e nos dizer o que as pessoas perguntam. Leva cerca de duas horas ao todo, e você recebe [o que recebe]. Pode me responder até [dia]? Se não der, sem problema.
```

O texto diz quatro coisas: **a tarefa, o tempo, a troca e o prazo**. A última frase também conta: quem pode dizer "não" com facilidade responde mais cedo.

## Exemplo completo: cinco grupos, no dia 8 de março
| Grupo | Situação | Próximo passo |
|---|---|---|
| Estudantes | aceitou | enviar o texto do convite |
| Coworking | recusou | agradecer e pedir uma indicação |
| Infraestrutura | prazo passou, sem lembrete | mandar um lembrete |
| Mulheres na tecnologia | lembrete há 3 dias | convidar outra pessoa do grupo |
| Turma da noite | prazo ainda aberto | esperar |

A regra é simples: **um lembrete, e só um**. Depois de três dias sem resposta, siga em frente e convide outra pessoa do mesmo grupo. Três dias é uma escolha nossa: escolha a sua antes de começar.

### Parte 1: O próximo passo em código
```js
const diasEntre = (de, ate) => (Date.parse(ate) - Date.parse(de)) / 86400000;

function proximoPasso(convite, hoje) {
  if (convite.situacao === 'aceitou') return 'enviar o texto do convite';
  if (convite.situacao === 'recusou') return 'agradecer e pedir uma indicação';
  if (hoje <= convite.prazo) return 'esperar';
  if (!convite.lembrete) return 'mandar um lembrete';
  if (diasEntre(convite.lembrete, hoje) < 3) return 'esperar';
  return 'convidar outra pessoa do grupo';
}

const convites = [
  { grupo: 'Estudantes', situacao: 'aceitou' },
  { grupo: 'Coworking', situacao: 'recusou' },
  { grupo: 'Infraestrutura', situacao: 'aguardando', prazo: '2027-03-07' },
  { grupo: 'Mulheres na tecnologia', situacao: 'aguardando', prazo: '2027-03-04', lembrete: '2027-03-05' },
  { grupo: 'Turma da noite', situacao: 'aguardando', prazo: '2027-03-10' },
];

for (const c of convites) console.log(`${c.grupo}: ${proximoPasso(c, '2027-03-08')}`);
```

O código guarda o **grupo**, e não o nome da pessoa: para decidir o próximo passo, o nome não faz falta. As datas vão com o ano primeiro, porque só assim a comparação `hoje <= convite.prazo` funciona com texto. O `hoje` também vai só com o dia, sem a hora.

### Parte 2: De onde as pessoas vieram
No formulário de inscrição, pergunte: "Por qual grupo você soube?". Depois do evento, conte quantas pessoas convidadas se inscreveram, e quantas vieram:

| Grupo | Inscritos | Vieram |
|---|---|---|
| Estudantes | 30 de 120 | 18 |
| Infraestrutura | 12 de 40 | 9 |
| Turma da noite | 6 de 60 | 3 |
| **Total** | **48 de 220** | **30** |

Os estudantes trouxeram mais gente. Mas, de cada 100 pessoas convidadas, vieram **15** estudantes e **22,5** da infraestrutura. As duas contas servem: uma mostra quem encheu a sala, e a outra mostra onde o convite funcionou melhor.

## Cuide dos dados e agradeça
Guarde o nome e um contato, e nada além disso. Não deixe a planilha aberta a qualquer pessoa com o link, e apague os contatos quando o evento acabar. O porquê está em [LGPD em um formulário](/biblioteca/lgpd-em-um-formulario).

E conte a cada embaixador quantas pessoas vieram do grupo dele. É o melhor convite para o próximo evento.

## Exercícios resolvidos
### 1. Você quer 6 embaixadores. No último evento, 1 em cada 3 convidados aceitou. Quantas pessoas convidar?

<details>
<summary>Resposta do exercício 1</summary>

6 × 3 = **18** convites. Não mande os 18 no mesmo dia: se todos aceitarem, você terá gente sem tarefa. Mande 9, veja as respostas e mande o resto.

</details>

### 2. O que falta neste convite? "Oi! Quer ajudar no nosso evento? Vai ser incrível!"

<details>
<summary>Resposta do exercício 2</summary>

Faltam as quatro coisas: **a tarefa, o tempo, a troca e o prazo**. Falta também a data do evento. Quem lê não sabe se é uma hora ou um mês de trabalho, e a resposta mais fácil é não responder.

</details>

### 3. No dia 9 de março, nada mudou na lista. O que o código responde para a Infraestrutura e para a Turma da noite?

<details>
<summary>Resposta do exercício 3</summary>

Infraestrutura: **mandar um lembrete**, porque ninguém anotou que ele foi enviado. Turma da noite: **esperar**, porque o prazo é dia 10. O código só sabe o que está escrito: mandou o lembrete, anote a data na hora.

</details>

### 4. O lembrete da Infraestrutura foi no dia 8. Em que dia o código manda convidar outra pessoa?

<details>
<summary>Resposta do exercício 4</summary>

No dia **11**: de 8 a 11 são três dias, e a espera só vale enquanto passaram **menos de** três. Nos dias 9 e 10, a resposta é "esperar".

</details>

### 5. Na tabela do resultado, quantos inscritos de cada grupo apareceram, em porcentagem? O que isso diz?

<details>
<summary>Resposta do exercício 5</summary>

Estudantes: 18 ÷ 30 = **60%**. Infraestrutura: 9 ÷ 12 = **75%**. Turma da noite: 3 ÷ 6 = **50%**. Com 6 inscritos, uma pessoa a mais muda tudo: 4 ÷ 6 já daria 67%. Não tire conclusão de grupo tão pequeno.

</details>

### 6. A sala tem 120 lugares, e costumam faltar 40% dos inscritos. Quantas inscrições aceitar?

<details>
<summary>Resposta do exercício 6</summary>

Vêm 60% dos inscritos: 120 ÷ 0,6 = **200** inscrições. É uma aposta: se todos vierem, **80** ficam sem lugar. O caminho mais seguro é aceitar 120, abrir uma lista de espera e chamar dois dias antes, quando você pede a confirmação.

</details>

### 7. Uma pessoa recusou e contou que está doente. O que você anota na planilha?

<details>
<summary>Resposta do exercício 7</summary>

Só **"recusou"**. O motivo é dela, e não ajuda a organizar o evento. Se quiser ajudar, responda a mensagem com carinho, fora da planilha. Um dado que não foi guardado não vaza.

</details>

### 8. Seus seis embaixadores estudam na mesma faculdade e no mesmo curso. Qual é o problema?

<details>
<summary>Resposta do exercício 8</summary>

Os seis falam com **o mesmo grupo**. O convite chega seis vezes às mesmas pessoas, e nenhuma vez a quem ainda não vem. Você começou pelos nomes. Volte à lista de grupos, fique com um ou dois e procure os outros onde eles estão.

</details>

### 9. O evento não tem dinheiro. O que você escreve no lugar de "o que recebe"?

<details>
<summary>Resposta do exercício 9</summary>

A verdade: "não temos como pagar". Depois, o que existe de fato: entrada garantida, um agradecimento público para quem quiser, um certificado com as horas. Não prometa "visibilidade". E peça menos: duas horas, e não vinte.

</details>

### 10. Um embaixador colocou 80 pessoas do grupo dele numa lista de mensagens do evento, sem perguntar. O que fazer?

<details>
<summary>Resposta do exercício 10</summary>

**Não use a lista.** As pessoas não pediram para receber. Apague os contatos e explique o combinado: o embaixador leva **o endereço da inscrição** ao grupo, e cada pessoa decide se entra. Ponha essa frase no texto que você manda para quem aceita.

</details>

## Para fazer hoje
- [ ] Escrevi três grupos que deveriam vir e ainda não vêm.
- [ ] Escrevi o convite com a tarefa, o tempo, a troca e o prazo.
- [ ] Pus no formulário a pergunta "por qual grupo você soube?".

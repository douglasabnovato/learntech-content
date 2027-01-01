# Os 10 princípios da LGPD em um formulário de inscrição

**O que é.** Os dez princípios da lei brasileira de proteção de dados, um por um, no caso de um formulário de curso gratuito: o que pedir, o que tirar, o que avisar e quando apagar.

**Para quem.** Quem cria formulários e quem cuida das respostas.

**O que foi lido.** Os artigos 6º, 9º, 19 e 48 e trechos dos artigos 7º e 14 da [Lei 13.709, de 2018](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html), no site da Câmara dos Deputados, em 31/12/2026 e 01/01/2027. O formulário, o código e os exercícios são nossos.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

Este texto é **material de estudo, e não orientação jurídica**. Para um caso real, leia a lei e procure uma pessoa advogada.

## A ideia central: cada campo precisa de um motivo
Para cada campo, complete a frase:

> Peço ______ para ______ e apago em ______.

Não conseguiu? Tire o campo. **O dado que você não guarda não vaza.**

## Os dez princípios, um por um

| Princípio | A pergunta | No formulário |
|---|---|---|
| 1. Finalidade | para que quero este dado? | "para confirmar a sua vaga", e só |
| 2. Adequação | o uso combina com o que eu disse? | não passar a lista a um parceiro |
| 3. Necessidade | consigo sem ele? | nome e e-mail bastam |
| 4. Livre acesso | a pessoa consegue ver o que guardo? | um canal gratuito para pedir |
| 5. Qualidade dos dados | está certo e atual? | deixar corrigir o e-mail |
| 6. Transparência | está explicado com clareza? | um aviso curto ao lado do botão |
| 7. Segurança | quem consegue abrir? | acesso só a quem precisa |
| 8. Prevenção | o que pode dar errado? | pensar antes no que pode vazar, e pedir menos |
| 9. Não discriminação | pode prejudicar alguém? | não recusar por bairro |
| 10. Responsabili­zação e prestação de contas | consigo provar o que faço? | anotar quem acessa e quando se apaga |

Os princípios não bastam sozinhos. A lei também exige que cada uso caiba em uma das hipóteses dela, como o consentimento ou o contrato. Elas estão no artigo 7º.

## Exemplo completo: o curso que pedia sete campos
Um curso gratuito pedia: nome, CPF, nascimento, endereço, telefone, e-mail e renda. Para dar a vaga, bastava achar a pessoa e avisar o dia da aula.

| Campo | Motivo | Fica? |
|---|---|---|
| nome | chamar a pessoa e fazer o certificado | sim |
| e-mail | confirmar a vaga | sim |
| telefone | avisar se a aula mudar no dia | opcional |
| CPF, nascimento, endereço, renda | ninguém soube dizer | não |

De sete campos, ficaram **três**, e só dois são obrigatórios. Escreva a lista onde o programa possa ler:

```js
const CAMPOS = [
  { nome: 'nome', motivo: 'chamar você e fazer o certificado', obrigatorio: true },
  { nome: 'email', motivo: 'confirmar a sua vaga', obrigatorio: true },
  { nome: 'telefone', motivo: 'avisar se a aula mudar no dia', obrigatorio: false },
];

function receber(enviado) {
  const faltam = CAMPOS.filter((c) => c.obrigatorio && !enviado[c.nome]?.trim()).map((c) => c.nome);
  if (faltam.length) return { ok: false, faltam };
  const guardar = {};
  for (const c of CAMPOS) if (enviado[c.nome]?.trim()) guardar[c.nome] = enviado[c.nome].trim();
  return { ok: true, guardar };
}
```

Se alguém mandar um CPF por engano, ele não entra: `receber` só copia o que está na lista. Isso roda no **servidor**, porque a tela qualquer pessoa altera. Num sistema de verdade, confira também o tipo e o tamanho do que chega.

**O aviso, ao lado do botão:**

> [Quem organiza] usa seu nome e e-mail só para esta inscrição. O telefone é opcional, para avisar se a aula mudar. Apagamos os dados 60 dias depois do curso, e a cópia de segurança vence em até [prazo]. [Se alguém mais recebe os dados: quem e para quê.] Para ver, corrigir ou apagar, escreva para [contato].

O artigo 9º pede, entre outras informações, a finalidade, a duração, quem decide sobre os dados e como falar com essa pessoa ou organização. Se alguém mais recebe os dados, diga também quem e para quê.

**O prazo vira código também.** As datas vão como `AAAA-MM-DD`:

```js
function apagarEm(fimDoCurso, dias = 60) {
  const d = new Date(`${fimDoCurso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
```

Um curso que termina em 10/03/2027 tem os dados apagados em **09/05/2027**. Ponha a data na agenda de alguém, com nome.

## Onde os dados se espalham
A planilha é só uma cópia. Apagar só a planilha não cumpre o aviso. Procure também:

- no e-mail que avisa cada inscrição;
- no arquivo baixado para imprimir a lista;
- nas respostas guardadas pela própria ferramenta do formulário;
- na lixeira e no histórico de versões da planilha;
- com quem recebeu uma cópia, seja uma pessoa da equipe ou outro serviço.

**A cópia de segurança** nem sempre deixa apagar uma linha. Saiba quando ela vence e conte esse prazo no aviso. Se precisar restaurar a cópia, apague de novo o que já tinha saído.

## Exercícios resolvidos
### 1. O formulário de uma oficina pede o estado civil "para conhecer o público". Fica?

<details>
<summary>Resposta do exercício 1</summary>

**Não.** A oficina acontece igual sem ele: falha na **necessidade**. Se a dúvida é sobre o público, faça uma pesquisa à parte, sem nome e sem obrigar.

</details>

### 2. Você juntou e-mails para confirmar vagas. Agora quer avisar do próximo curso. Pode usar a mesma lista?

<details>
<summary>Resposta do exercício 2</summary>

Não sem cuidar disso antes. Você disse "só para esta inscrição", e o uso novo não combina com o que foi dito: **finalidade** e **adequação**. O caminho simples é uma caixa separada e desmarcada: "Quero receber avisos dos próximos cursos".

</details>

### 3. Chegou `{ nome: 'Rita', email: 'rita@example.com', cpf: '000' }`. O que `receber` guarda?

<details>
<summary>Resposta do exercício 3</summary>

Só o nome e o e-mail: `{ nome: 'Rita', email: 'rita@example.com' }`. O CPF não está em `CAMPOS`. Cuidado com o resto do sistema: um registro que anota o pedido inteiro guardaria o CPF por outro caminho. Olhe a ferramenta que guarda os erros e o registro de acesso do servidor.

</details>

### 4. Chegou `{ nome: '  ', email: 'rita@example.com' }`. O que acontece?

<details>
<summary>Resposta do exercício 4</summary>

Volta `{ ok: false, faltam: ['nome'] }`. O `trim` tira os espaços, e não sobra nada. Mostre o aviso ao lado do campo, e mantenha o que a pessoa já escreveu.

</details>

### 5. O curso acaba em 15/12/2026. Quando apagar, com 60 dias?

<details>
<summary>Resposta do exercício 5</summary>

Em **13/02/2027**: são 16 dias até o fim de dezembro, 31 de janeiro e 13 de fevereiro. 16 + 31 + 13 = 60. A função atravessa o ano sozinha.

</details>

### 6. São 200 inscrições com 7 campos. Quantos dados você deixa de guardar ao ficar com 3?

<details>
<summary>Resposta do exercício 6</summary>

200 × 7 = 1.400, e 200 × 3 = 600: **800** dados a menos, ou mais, se alguém não der o telefone. São 800 coisas que ninguém precisa proteger, corrigir nem apagar.

</details>

### 7. Todas as respostas caem numa planilha aberta a "qualquer pessoa com o link". Que princípio falha?

<details>
<summary>Resposta do exercício 7</summary>

**Segurança.** Um link se encaminha com um toque. Dê acesso por pessoa, só a quem usa, e tire quem saiu da equipe. Sem saber quem abriu, falha também a **prestação de contas**.

Fechar o link não apaga o que alguém já baixou. Veja há quanto tempo ele estava aberto e que dados tinha: isso pode ser um **incidente de segurança**. Quando o incidente pode trazer risco ou dano relevante às pessoas, o artigo 48 manda comunicar a elas e à autoridade nacional. Nesse caso, procure logo quem entende da lei.

</details>

### 8. Uma criança de 9 anos quer se inscrever. O que muda?

<details>
<summary>Resposta do exercício 8</summary>

O artigo 14 da lei pede que o uso atenda ao **melhor interesse** dela. Quando a base for o consentimento, ele vem de um dos pais ou do responsável, de forma específica e em destaque. Peça o contato do responsável, e menos dados ainda. Antes de abrir inscrição para crianças, consulte quem entende da lei.

</details>

### 9. Alguém escreve: "quero saber o que vocês guardam de mim". Qual princípio é esse, e o que você faz?

<details>
<summary>Resposta do exercício 9</summary>

**Livre acesso.** A consulta é gratuita. Confirme que é a própria pessoa, respondendo ao e-mail que já está na inscrição, e não peça um documento novo à toa. Mande o que existe, de onde veio, para que serve, até quando fica e com quem foi compartilhado. Mande só os dados dela, nunca a linha copiada junto com a de outra pessoa.

**O prazo:** o artigo 19 fala em resposta simplificada imediatamente, ou declaração completa em até **15 dias** do pedido.

</details>

### 10. O curso tem 30 vagas e 80 inscrições. Alguém propõe escolher pelo bairro. Problema?

<details>
<summary>Resposta do exercício 10</summary>

Pode ser: o bairro não diz nada sobre o interesse no curso, e pode servir para excluir. É o princípio da **não discriminação**. Sorteio ou ordem de chegada não precisam de dado nenhum a mais. Se a vaga é mesmo para moradores de um lugar, diga isso no anúncio, com o motivo.

</details>

## Veja do outro lado
Quem preenche também tem direitos. Veja [Seus dados quando você se candidata](/blog/lgpd-seus-dados-ao-se-candidatar).

## Para fazer hoje
- [ ] Abri um formulário meu e completei a frase para cada campo.
- [ ] Tirei ao menos um campo, ou escrevi o motivo de todos.
- [ ] Marquei na agenda a data de apagar.

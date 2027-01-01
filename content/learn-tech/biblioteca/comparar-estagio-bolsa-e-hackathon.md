# Estágio, bolsa e hackathon: compare antes de se inscrever

**O que é.** Um jeito de ler um programa antes de se inscrever: as etapas, a troca e o tempo. Com uma conta que compara dois estágios.

**Para quem.** Estudante que se inscreve em tudo, cansa e não sabe qual programa valia a pena.

**O que foi lido.** Nove telas salvas: etapas e benefícios de um programa de estágio, uma bolsa de curso, os filtros de uma plataforma de hackathons e uma pesquisa da faculdade. As marcas, os valores e as respostas ficaram fora. Os programas, os números e os exercícios daqui são inventados. A parte sobre direitos vem da [Lei 11.788, de 2008](https://www2.camara.leg.br/legin/fed/lei/2008/lei-11788-25-setembro-2008-581200-normaatualizada-pl.html), a Lei do Estágio, no site da Câmara dos Deputados, lida em 01/01/2027.

**De qual site é.** Este texto é do [Bootcamps](https://douglasabnovato.github.io/bootcamps), o site de eventos e formações do LearnTech, e mora aqui na Biblioteca.

A parte sobre a lei é **material de estudo, e não orientação jurídica**.

## A ideia central: as etapas, a troca e o tempo
Inscrever-se em tudo parece esforço, e gasta as horas que um programa bom pediria. Antes de preencher o formulário, responda:

1. **As etapas.** Quantas são, quais eliminam e quando sai a resposta?
2. **A troca.** O que eu recebo, e o que eu gasto?
3. **O tempo.** Quantas horas por semana, com o caminho?

Se a página do programa não responde às três, pergunte antes. Se ninguém responde, essa também é uma informação.

## Exemplo completo: o programa A ou o B?
Os dois são estágios para quem faz faculdade. O B anuncia a bolsa maior.

| Por mês | Programa A | Programa B |
|---|---|---|
| Bolsa | 1.500 | 1.700 |
| Alimentação | 500 | 200 |
| Auxílio-transporte | 100 | 150 |
| Gasto com transporte | 100 | 400 |
| **Sobra** | **2.000** | **1.650** |

O B paga mais, e **deixa menos**. Falta olhar o tempo:

| Por semana | Programa A | Programa B |
|---|---|---|
| Jornada | 30 h | 20 h |
| Dias no escritório | 2 | 5 |
| Caminho, ida e volta | 1 h por dia | 2 h por dia |
| **Tempo total** | **32 h** | **30 h** |

A jornada do B é dez horas menor. Com o caminho, a diferença cai para **duas**. Dividindo a sobra do mês pelas horas da semana, o A dá 62,50, e o B dá 55,00.

```js
const sobra = (p) => p.bolsa + p.alimentacao + p.auxilio - p.transporte;
const horas = (p) => p.jornada + p.dias * p.caminho;
const porHora = (p) => sobra(p) / horas(p);

const a = { bolsa: 1500, alimentacao: 500, auxilio: 100, transporte: 100, jornada: 30, dias: 2, caminho: 1 };
const b = { bolsa: 1700, alimentacao: 200, auxilio: 150, transporte: 400, jornada: 20, dias: 5, caminho: 2 };

console.log(sobra(a), horas(a), porHora(a).toFixed(2)); // 2000 32 62.50
console.log(sobra(b), horas(b), porHora(b).toFixed(2)); // 1650 30 55.00
```

**A conta não decide sozinha.** Some o que não tem preço: quem vai orientar você, o que vai aprender, a chance de ficar. Ela serve para ninguém escolher só pelo número maior do anúncio.

## O que a lei garante no estágio
| Assunto | O que a lei diz | Artigo |
|---|---|---|
| Papel | um termo assinado por três: você, a empresa e a instituição de ensino | 3º |
| Jornada no ensino superior | até 6 horas por dia e 30 por semana | 10 |
| Época de prova | a jornada cai pelo menos à metade, se a instituição faz provas periódicas ou finais | 10, § 2º |
| Duração na mesma empresa | até 2 anos, com exceção para estagiário com deficiência | 11 |
| Estágio que o curso não exige | bolsa, ou outra contraprestação, e auxílio-transporte são obrigatórios | 12 |
| Descanso | 30 dias, no estágio de um ano ou mais; menos que isso, proporcional | 13 |

Há exceções e casos próprios. Na dúvida, leia o artigo e fale com o setor de estágios da sua instituição: ela também assina o termo.

## Bolsa de curso: as fases que eliminam
Um curso com bolsa costuma ter uma seleção, uma trilha inicial, um teste e a turma final. Só vale começar se você tem as horas da **primeira** trilha. Faça a conta antes: horas pedidas ÷ semanas de prazo. Ponha na agenda o dia de cada resposta, e olhe também a caixa de spam: um aceite com prazo pode passar sem você ver.

## O hackathon certo para a primeira vez
Hackathon é uma maratona curta, em que equipes criam um projeto em poucos dias. No primeiro, procure um que aceite iniciantes, com um **tema que você já conhece**. Aprender a ferramenta e o assunto no mesmo fim de semana é demais. Leia o regulamento até a parte que diz de quem é o projeto depois do evento.

## Comece pelo que a faculdade já oferece
Antes de procurar fora, abra o portal de vagas, a monitoria, a iniciação científica e o atendimento de currículo da própria instituição. Leia também o projeto do curso: ele diz se o estágio é obrigatório e quantas horas pede.

## Exercícios resolvidos
### 1. O programa B aumentou a bolsa para 2.000. Agora ele ganha do A?

<details>
<summary>Resposta do exercício 1</summary>

A sobra do B vira 2.000 + 200 + 150 − 400 = **1.950**, ainda menor que os 2.000 do A. Por hora, ele passa na frente: 1.950 ÷ 30 = **65,00**, contra 62,50. As duas respostas são certas, para perguntas diferentes: quem precisa fechar as contas do mês olha a sobra, e quem precisa de tempo para estudar olha a hora.

</details>

### 2. As inscrições fecham em 10 de novembro de 2026, e o estágio começa em 1º de fevereiro de 2027. Quantos dias há no meio?

<details>
<summary>Resposta do exercício 2</summary>

São 20 dias até o fim de novembro, 31 de dezembro, 31 de janeiro e mais 1: **83 dias**, quase 12 semanas. Quem espera parado perde esse tempo. Tenha um plano para dezembro que sirva mesmo se a resposta for não.

</details>

### 3. A trilha inicial de uma bolsa pede 40 horas em 4 semanas. Você tem 6 horas livres por semana. Começa?

<details>
<summary>Resposta do exercício 3</summary>

Ela pede 40 ÷ 4 = **10 horas por semana**. Você faria 24 das 40. Só comece se achar mais 4 horas por semana, e diga de onde elas saem. Se não há de onde, guarde a data da próxima turma.

</details>

### 4. Você faz estágio de 30 horas por semana, e a faculdade entra em semana de provas. Qual é a jornada máxima nessa semana?

<details>
<summary>Resposta do exercício 4</summary>

A lei manda reduzir **pelo menos à metade**: no máximo **15 horas**. Os detalhes ficam no termo de compromisso. Avise as datas cedo. A instituição também deve informá-las à empresa no começo do período letivo, pelo artigo 7º.

</details>

### 5. Um estágio para quem faz faculdade pede 8 horas por dia, de segunda a sexta, com aulas normais à noite. Pode?

<details>
<summary>Resposta do exercício 5</summary>

Pela regra geral, **não**: seriam 40 horas por semana, e o limite é 30. A lei aceita até 40 em cursos que alternam teoria e prática, **nos períodos sem aulas presenciais** e se o projeto do curso prevê. Aqui há aulas. Leve a proposta ao setor de estágios antes de assinar.

</details>

### 6. Um estágio de 8 meses dá direito a quantos dias de descanso?

<details>
<summary>Resposta do exercício 6</summary>

Com menos de um ano, o descanso é proporcional. Na conta simples, 30 × 8 ÷ 12 = **20 dias**. Se você recebe bolsa, ele é remunerado. Confira no termo como os dias são contados.

</details>

### 7. Uma agência de estágios cobra 80 reais de taxa para cadastrar você. O que fazer?

<details>
<summary>Resposta do exercício 7</summary>

**Não pague.** O artigo 5º, § 2º, proíbe a agência de cobrar do estudante por serviços como o cadastro e a busca de vagas. Guarde a mensagem e avise a sua instituição de ensino.

</details>

### 8. Uma empresa oferece um estágio que o seu curso não exige, "sem bolsa, mas com muita experiência". Está certo?

<details>
<summary>Resposta do exercício 8</summary>

**Não.** No estágio não obrigatório, a bolsa, ou outra contraprestação combinada, e o auxílio-transporte são obrigatórios, pelo artigo 12. No estágio que o curso exige, a empresa **pode** pagar, e não é obrigada. Por isso, a primeira pergunta é: este estágio é obrigatório no meu curso?

</details>

### 9. Um programa recebeu 1.000 inscrições e tem 20 vagas. Você pensa: "com 50 programas assim, uma vaga é certa". Está certo?

<details>
<summary>Resposta do exercício 9</summary>

**Não.** 20 em 1.000 dá 2%. Se fosse sorteio, 50 tentativas dariam 1 − 0,98⁵⁰, perto de **64%**, e não 100%. E não é sorteio: 50 inscrições com pressa podem valer menos que 5 bem preparadas.

</details>

### 10. É o seu primeiro hackathon. Você sabe HTML e CSS e trabalha numa farmácia. Há três: jogos em 3D, para experientes; saúde, aberto a iniciantes; inteligência artificial em finanças, nível livre. Qual você escolhe?

<details>
<summary>Resposta do exercício 10</summary>

O de **saúde**. Ele aceita iniciantes, e você conhece o assunto: sabe o que o cliente pergunta no balcão. Saber o problema vale tanto quanto saber programar. Nos outros dois, você aprenderia o tema e a ferramenta ao mesmo tempo.

</details>

## Para fazer hoje
- [ ] Comparei dois programas: a sobra, as horas e o valor por hora.
- [ ] Anotei quais etapas eliminam e quando sai cada resposta.
- [ ] Achei o setor de estágios da minha instituição.

# Ler o edital

A Jordana abriu o edital e foi direto ao salário. Depois, à lista de matérias. Comprou um caderno e começou por Português.

Três semanas depois, leu a página que tinha pulado: quem zerasse **uma** matéria estava fora. Ela nunca tinha aberto Redes.

**Para quem é.** Para quem pensa em fazer um concurso de TI, ou já tentou e se perdeu na quantidade de matéria. **Para ir mais fundo:** comparar um concurso com outros caminhos, em [Para onde eu vou daqui?](/disciplinas/tempo-mudanca-e-carreira/para-onde-eu-vou-daqui).

## A ideia central: o edital é a regra do jogo

O edital diz o que cai, quanto vale, o que elimina e até quando dá para reclamar. Cada concurso tem o seu, e a regra de um não vale para o outro.

Há uma lei com normas gerais sobre concursos, a [Lei 14.965, de 2024](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14965.htm). O artigo 7º lista o que o edital deve trazer, no mínimo. Ela só passa a valer no quarto ano depois de publicada: pela nossa conta, em 1º de janeiro de 2028. Antes disso, só vale se quem autorizar o concurso quiser. Sem essa escolha, concurso autorizado antes da data fica fora dela. Estados e municípios podem ter normas próprias, e alguns concursos ficam de fora.

Mesmo assim, a lista serve bem como **roteiro de leitura**:

| Procure no edital | Pergunta que ele responde |
|---|---|
| cargo, atribuições e requisitos | eu posso assumir? é o trabalho que eu quero? |
| vencimento, com cada parcela | quanto entra por mês? |
| inscrição, taxa e isenção | até quando, quanto, e tenho direito a não pagar? |
| etapas e tipos de prova | só objetiva? tem redação, prática, títulos, curso? |
| conteúdo programático | o que estudar, com que nome? |
| critérios de aprovação e desempate | o que elimina? o que pesa mais? |
| vagas reservadas e atendimento especial | como comprovo, e até quando peço? |
| resultados e recursos | onde sai, e em quantos dias posso reclamar? |
| validade do concurso | por quanto tempo podem me chamar? |

**Requisito vem antes de matéria.** Se o cargo pede um diploma que você não terá a tempo, é melhor saber hoje. O próprio edital diz em que momento ele é cobrado.

## Exemplo completo: a ficha da Jordana

Exemplo nosso: o concurso e os números são inventados. O cargo é de técnico de TI numa prefeitura. Ela leu tudo de novo e passou para uma folha:

| Matéria | Questões | Peso | Pontos |
|---|---|---|---|
| Português | 15 | 1 | 15 |
| Raciocínio lógico | 10 | 1 | 10 |
| Redes | 10 | 2 | 20 |
| Banco de dados | 10 | 2 | 20 |
| Segurança | 5 | 2 | 10 |

Para passar, é preciso fazer metade dos pontos **e** não zerar nenhuma matéria.

O programa confere uma prova pelas duas regras:

```js
const prova = [
  { materia: 'Português', questoes: 15, peso: 1 },
  { materia: 'Raciocínio lógico', questoes: 10, peso: 1 },
  { materia: 'Redes', questoes: 10, peso: 2 },
  { materia: 'Banco de dados', questoes: 10, peso: 2 },
  { materia: 'Segurança', questoes: 5, peso: 2 },
];
const total = prova.reduce((s, m) => s + m.questoes * m.peso, 0);
function resultado(acertos) {
  const pontos = prova.reduce((s, m, i) => s + acertos[i] * m.peso, 0);
  const zeradas = prova.filter((m, i) => acertos[i] === 0).map((m) => m.materia);
  if (zeradas.length) return `${pontos} de ${total}: fora, zerou ${zeradas.join(', ')}`;
  return `${pontos} de ${total}: ${pontos * 2 >= total ? 'passou no mínimo' : 'abaixo da metade'}`;
}
console.log(resultado([13, 9, 0, 10, 4]));
console.log(resultado([9, 5, 5, 6, 2]));
```
```tela
50 de 75: fora, zerou Redes
40 de 75: passou no mínimo
```

A primeira prova tem mais pontos e está fora. A segunda, mais modesta, segue no jogo. Seguir no jogo ainda não é ter vaga: a classificação vem depois.

## Passo a passo: a primeira leitura

1. Baixe o edital no site do órgão ou da instituição que organiza. Desconfie de cópia e de resumo.
2. Leia tudo uma vez, sem estudar nada.
3. Na segunda leitura, preencha a tabela de perguntas acima.
4. Passe as datas para o calendário: inscrição, isenção, prova, recursos.
5. Volte ao site toda semana. Edital recebe **retificação**, que é uma correção publicada depois.
6. O que não ficou claro, pergunte pelo canal que o edital indica, e guarde a resposta.

## Para fazer hoje

- [ ] Abrir um edital de TI e responder só três linhas da tabela: requisitos, o que elimina e prazos.

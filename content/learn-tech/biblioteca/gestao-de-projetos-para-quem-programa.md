# Gestão de projetos para quem programa: caminho crítico, meta e dados pessoais

**O que é.** Três temas de uma formação extensa em gestão, contados com um projeto só: uma feira de livros na escola.

**Para quem.** Quem vai coordenar um projeto pequeno e nunca coordenou.

**O que foi lido para esta página.** Partes de três apostilas: fundamentos de projetos (conceitos, cronograma e riscos), metas em OKR (módulo 1 e boa parte do 2) e proteção de dados (conceitos, bases legais e direitos). Os outros cursos da formação não são avaliados. O exemplo é nosso.

## A ideia central: projeto acaba, e alguém depende dele
Projeto é um esforço com começo e fim para criar algo único. Isso o separa da rotina, que se repete. Três perguntas cobrem a maior parte dos problemas:

| Pergunta | Ferramenta | Erro comum |
|---|---|---|
| Quando fica pronto? | caminho crítico | somar todas as tarefas, ou pôr ajuda no lugar errado |
| Como sei que deu certo? | objetivo com resultados medidos | medir tarefa feita, e não efeito |
| De quem são os dados que pedi? | finalidade para cada campo | pedir "por via das dúvidas" |

## Exemplo completo: a feira de livros
| Tarefa | Dias | Depende de |
|---|---|---|
| A. pedir a sala | 3 | nada |
| B. juntar livros | 10 | nada |
| C. fazer o cartaz | 2 | A |
| D. divulgar | 5 | C |
| E. separar os livros | 3 | B |
| F. montar | 1 | D e E |

**Quando fica pronto?** A, C, D: 3 + 2 + 5 = 10 dias. B, E: 10 + 3 = **13**. Mais 1 de montagem: **14 dias**. O caminho **B, E, F** é o crítico: um dia de atraso ali atrasa a feira. O lado do cartaz tem 3 dias de folga.

```js
export function planejar(tarefas) {
  const ids = Object.keys(tarefas);
  const fim = {};
  const limite = {};
  const acabar = (id, caminho = []) => {
    if (!Object.hasOwn(tarefas, id)) throw new Error(`Tarefa desconhecida: ${id}`);
    if (caminho.includes(id)) throw new Error(`Dependência em círculo: ${id}`);
    const { dias, depende } = tarefas[id];
    if (!(dias > 0)) throw new Error(`Dias inválidos: ${id}`);
    return fim[id] ??= dias + Math.max(0, ...depende.map((d) => acabar(d, [...caminho, id])));
  };
  ids.forEach((id) => acabar(id));
  const total = Math.max(0, ...Object.values(fim));
  for (const id of ids.toSorted((a, b) => fim[b] - fim[a])) {
    const depois = ids.filter((x) => tarefas[x].depende.includes(id));
    limite[id] = Math.min(total, ...depois.map((x) => limite[x] - tarefas[x].dias));
  }
  const folga = Object.fromEntries(ids.map((id) => [id, limite[id] - fim[id]]));
  return { total, folga, critico: ids.filter((id) => folga[id] === 0) };
}
```

A primeira volta vai do começo ao fim e acha o prazo. A segunda vem do fim ao começo e acha até quando cada tarefa pode acabar. A diferença é a **folga**.

**A meta da feira.** *Objetivo:* a feira vira hábito na escola. *Resultados:* 60 famílias presentes, 150 livros trocados, 10 pessoas para a próxima equipe.

**O formulário da feira.** Nome e um contato de quem é responsável, para avisar data e mudança. Nada mais.

## Passo a passo
1. Escreva em uma frase o que existirá no fim e o que fica **de fora**.
2. Liste as tarefas com dias e dependências. Tarefa com mais de duas semanas deve ser dividida.
3. Ache o caminho crítico e ponha a melhor ajuda nele.
4. Dê ao objetivo de 2 a 5 resultados com número e data.
5. Liste os riscos, com chance e estrago de 1 a 5. Cuide primeiro do maior produto.
6. Para cada dado pessoal, escreva para quê, quem vê e quando apaga.
7. Toda semana, refaça o passo 3: o caminho crítico muda.

## Exercícios resolvidos
### 1. Chegou uma pessoa para ajudar. Onde ela rende mais?

<details>
<summary>Resposta do exercício 1</summary>

Em juntar livros. Se B cair de 10 para 6 dias, esse lado leva 9 e o do cartaz, com 10, passa a mandar. A feira sai em **11** dias. Ganhou 3, e não 4, porque o caminho crítico mudou.

</details>

### 2. A divulgação atrasou 2 dias. A feira atrasa?

<details>
<summary>Resposta do exercício 2</summary>

Não. A folga era de 3, e sobra 1.

</details>

### 3. A separação dos livros atrasou 1 dia. E agora?

<details>
<summary>Resposta do exercício 3</summary>

Atrasa: 15 dias. Ela está no caminho crítico e não tem folga.

</details>

### 4. De onde saíram os 10 dias de "juntar livros"?

<details>
<summary>Resposta do exercício 4</summary>

De três palpites: 6 dias se tudo ajudar, 9 no normal, 18 se tudo atrapalhar. Uma média que dá peso 4 ao normal: (6 + 4 × 9 + 18) ÷ 6 = **10**. O palpite único de 9 esqueceria o risco.

</details>

### 5. Qual risco vem primeiro: perder a sala (chance 2, estrago 5), chuva (3 e 2) ou poucos livros (4 e 4)?

<details>
<summary>Resposta do exercício 5</summary>

10, 6 e 16. Poucos livros. Resposta pronta: um segundo ponto de coleta na padaria.

</details>

### 6. "Fazer 30 cartazes" é um bom resultado?

<details>
<summary>Resposta do exercício 6</summary>

Não, é tarefa. Se os 30 forem feitos e ninguém vier, a meta foi batida? O resultado é a presença.

</details>

### 7. Vieram 45 famílias, 90 livros foram trocados e 5 pessoas entraram na equipe. Que nota?

<details>
<summary>Resposta do exercício 7</summary>

45/60 = 0,75; 90/150 = 0,60; 5/10 = 0,50. Média de **0,62**. Em OKR, a faixa de 0,6 a 0,7 é tida como boa: tirar sempre 1,0 indica meta fácil demais.

</details>

### 8. Alguém quer pedir CPF "para o cadastro ficar completo". O que responder?

<details>
<summary>Resposta do exercício 8</summary>

"Para quê?" A lei brasileira limita o tratamento ao mínimo necessário para a finalidade (art. 6º, III). Sem finalidade, o campo sai.

</details>

### 9. A feira quer guardar nome e idade das crianças. Pode?

<details>
<summary>Resposta do exercício 9</summary>

Primeiro, pergunte se precisa: contar crianças não exige nomes. Se precisar, a lei pede o melhor interesse da criança e trata do consentimento de um dos pais ou responsável (art. 14). Acabou a finalidade, elimine, salvo o que a lei manda guardar (arts. 15 e 16).

Isto explica a lei, mas não substitui orientação jurídica.

</details>

## O que envelheceu
A apostila de projetos segue a 6ª edição do Guia PMBOK, de 2017, organizada em dez áreas. A edição seguinte trocou essa organização. Caminho crítico, folga e risco continuam valendo.

## Onde encontrar
*Fundamentos de Gerenciamento de Projetos*, *Estruturação de OKRs* (apresentação de Marcantonio Fabra) e *Lei Geral de Proteção de Dados Pessoais*, cursos da [Voitto](https://voitto.com.br/). As apostilas são pagas, e aqui há só um resumo próprio. A lei está no [site do Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).

## Para fazer hoje
- [ ] Desenhei as dependências do meu projeto e achei o caminho crítico.

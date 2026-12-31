# Montar o plano pelo peso

A Jordana gostava de Banco de Dados. Por isso, estudava Banco de Dados. Acertava sete em cada dez e ficava feliz.

O irmão olhou a folha e perguntou:

— E Segurança, em que você acerta uma em cada cinco?

— Essa eu deixo para depois.

**Para quem é.** Para quem tem poucas horas e muitas matérias. **Para ir mais fundo:** achar as horas na semana, em [O dia não cabe](/disciplinas/tempo-mudanca-e-carreira/o-dia-nao-cabe).

## A ideia central: estude onde ainda há ponto para ganhar

Três números decidem quanto tempo dar a uma matéria:

- **quanto vale:** questões vezes peso;
- **quanto você já acerta**, medido num treino, e não no palpite;
- **quanto falta:** o que vale, menos o que você já faz.

| Matéria | Vale | Acerta hoje | Falta |
|---|---|---|---|
| Português | 15 | 60% | 6 |
| Raciocínio lógico | 10 | 50% | 5 |
| Redes | 20 | 40% | 12 |
| Banco de dados | 20 | 70% | 6 |
| Segurança | 10 | 20% | 8 |

Segurança vale metade de Banco de Dados e tem mais ponto esperando.

**A conta é um começo, e não uma ordem.** Há matéria em que o ponto vem fácil e matéria em que custa caro. E ninguém vai a 100%. Por isso o plano se refaz de tempos em tempos.

## Exemplo completo: dez horas por semana

```js
const materias = [
  ['Português', 15, 0.6], ['Raciocínio lógico', 10, 0.5], ['Redes', 20, 0.4],
  ['Banco de dados', 20, 0.7], ['Segurança', 10, 0.2],
];
const horas = 10;
const falta = materias.map(([nome, vale, acerta]) => [nome, vale * (1 - acerta)]);
const soma = falta.reduce((s, [, f]) => s + f, 0);
for (const [nome, f] of falta) {
  const meias = Math.max(1, Math.round((horas * f / soma) * 2)) / 2;
  console.log(`${nome}: faltam ${f.toFixed(0)} pontos, ${String(meias).replace('.', ',')} h`);
}
```
```tela
Português: faltam 6 pontos, 1,5 h
Raciocínio lógico: faltam 5 pontos, 1,5 h
Redes: faltam 12 pontos, 3 h
Banco de dados: faltam 6 pontos, 1,5 h
Segurança: faltam 8 pontos, 2 h
```

O programa arredonda para meias horas e garante um mínimo a cada matéria. Assim nenhuma matéria fica sem hora. Por causa do arredondamento, a soma pode dar um pouco mais ou um pouco menos: aqui deu 9,5. Ajuste à mão.

A Jordana não abandonou Banco de Dados. Deixou uma hora e meia, para não esquecer.

**E misture.** Em vez de um dia inteiro de Redes, duas ou três matérias por dia, com o que já estudou voltando. É uma escolha nossa: teste por duas semanas e veja se funciona com você.

## Passo a passo: o seu plano

1. Faça um treino curto de cada matéria, com 10 questões. Anote os acertos.
2. Calcule o que vale e o que falta.
3. Divida as horas **que você tem**, e não as que gostaria de ter.
4. Confira o que elimina: matéria perto de zero sobe na fila.
5. Troque os nomes do edital por assuntos pequenos: "Redes" vira "máscara", "DNS", "portas".
6. Refaça o treino a cada três ou quatro semanas e divida de novo.

Onde estudar cada assunto aqui:

| Assunto comum em edital | Onde |
|---|---|
| Lógica: negação, "se… então", todos e algum | [O argumento se sustenta?](/disciplinas/matematica-e-logica/o-argumento-se-sustenta) e [Todos, algum, nenhum](/disciplinas/matematica-e-logica/todos-algum-nenhum) |
| Conjuntos e contagem | [Quem está em cada lista](/disciplinas/matematica-e-logica/quem-esta-em-cada-lista) e [Contar sem listar](/disciplinas/matematica-e-logica/contar-sem-listar) |
| Porcentagem | [Contas do dia a dia](/disciplinas/contas-do-dia-a-dia) |
| Português no texto de trabalho | [Falar e escrever no trabalho](/disciplinas/falar-e-escrever-no-trabalho) |
| Binário e texto | [Contar com dois dedos](/disciplinas/arquitetura-de-computadores/contar-com-dois-dedos) |
| Sistemas operacionais | [Quem passa na frente](/disciplinas/sistemas-operacionais-ads/quem-passa-na-frente) e a disciplina toda |
| Redes | [A pousada em quatro pedaços](/disciplinas/comunicacao-entre-aplicacoes/a-pousada-em-quatro-pedacos) e a disciplina toda |
| Banco de dados e SQL | [Perguntas dentro de perguntas](/disciplinas/banco-de-dados-ads/perguntas-dentro-de-perguntas) e a disciplina toda |
| Segurança | [O cadeado e a assinatura](/disciplinas/seguranca-da-informacao/o-cadeado-e-a-assinatura) e a disciplina toda |
| Engenharia de software | [Testar para achar o erro](/disciplinas/engenharia-de-software-ads/testar-para-achar-o-erro) e a disciplina toda |

## Para fazer hoje

- [ ] Fazer 10 questões da matéria que você mais evita e anotar quantas acertou.

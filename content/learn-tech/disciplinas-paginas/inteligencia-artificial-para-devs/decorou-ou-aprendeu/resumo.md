# Decorou ou aprendeu?

"Cem por cento de acerto!", Téo comemora. O programa diz se um fardo de papel está ruim, pela umidade e pela sujeira. Ivone desconfia: "Você perguntou sobre os mesmos fardos que mostrou a ele?" Perguntou. É como aplicar a prova com as questões da lista de exercícios.

**Para quem é.** Quem treinou o primeiro modelo e gostou do número. **Para ir mais fundo:** por que um alarme bom ainda erra muito quando o caso é raro, em [O teste deu positivo](/disciplinas/probabilidade/o-teste-deu-positivo).

## A ideia central: guarde dados que o programa nunca viu
O objetivo é acertar no **próximo** fardo. Então divida os dados em três montes, antes de começar:

- **treino:** o programa aprende com eles;
- **validação:** você compara versões e escolhe;
- **teste:** usado **uma vez**, no fim, para dizer o número verdadeiro.

Se você escolhe olhando o teste, ele vira validação, e você fica sem número honesto.

Quando um dos casos é raro, divida mantendo a **mesma proporção** dele em cada monte. É a divisão **estratificada**. Sem ela, um monte pequeno pode ficar sem nenhum.

## Exemplo completo: seiscentos fardos
Os fardos são inventados: ruim é quando umidade mais sujeira passa de 120. De propósito, **15% dos rótulos vêm trocados**, como acontece quando gente cansada anota. O programa é o dos [vizinhos](/disciplinas/inteligencia-artificial-para-devs/aprender-com-exemplos):

```js
let semente = 2024;
const sorteio = () => (semente = (semente * 48271) % 2147483647) / 2147483647;
function fardo() {
  const umidade = sorteio() * 100, sujeira = sorteio() * 100;
  const ruim = umidade + sujeira > 120;
  return { umidade, sujeira, ruim: sorteio() < 0.15 ? !ruim : ruim };
}
const fardos = Array.from({ length: 600 }, fardo);
const treino = fardos.slice(0, 200), validacao = fardos.slice(200, 400), teste = fardos.slice(400);
function prever(novo, k) {
  const perto = treino
    .map((e) => ({ d: (e.umidade - novo.umidade) ** 2 + (e.sujeira - novo.sujeira) ** 2, ruim: e.ruim }))
    .sort((a, b) => a.d - b.d).slice(0, k);
  return perto.filter((e) => e.ruim).length > k / 2;
}
const acerto = (monte, k) => (100 * monte.filter((f) => prever(f, k) === f.ruim).length / monte.length).toFixed(1);
for (const k of [1, 5, 15, 45, 199]) console.log(`k = ${k}: treino ${acerto(treino, k)}, validação ${acerto(validacao, k)}`);
```
```tela
k = 1: treino 100.0, validação 72.5
k = 5: treino 81.0, validação 78.5
k = 15: treino 80.5, validação 81.5
k = 45: treino 78.5, validação 80.0
k = 199: treino 63.0, validação 62.5
```

- **k = 1** decorou. No treino, o vizinho mais próximo de cada fardo é ele mesmo, com o rótulo errado e tudo. É o **sobreajuste** (*overfitting*).
- **k = 199** não aprendeu nada: quase todo mundo vota sempre, e ganha a maioria. É o **subajuste**.
- **k = 15** foi o melhor na validação. Só agora se abre o teste:

```js
console.log('teste, k = 15:', acerto(teste, 15));
```
```tela
teste, k = 15: 79.5
```

O número caiu um pouco, e é normal: a escolha favorece a validação. E repare no teto. Com 15% de rótulos trocados ao acaso, nem a regra verdadeira passaria muito de 85%. Quem promete 99% aqui precisa explicar como mediu.

## Acertar quanto, e errar como?
Dizer só o acerto esconde coisa. Conte os quatro casos. É a **matriz de confusão**:

```js
const conta = { achou: 0, alarmeFalso: 0, deixouPassar: 0, liberouCerto: 0 };
for (const f of teste) {
  const disse = prever(f, 15);
  if (disse && f.ruim) conta.achou++;
  else if (disse) conta.alarmeFalso++;
  else if (f.ruim) conta.deixouPassar++;
  else conta.liberouCerto++;
}
console.log(conta);
const precisao = conta.achou / (conta.achou + conta.alarmeFalso);
const revocacao = conta.achou / (conta.achou + conta.deixouPassar);
console.log('precisão', precisao.toFixed(2), '| revocação', revocacao.toFixed(2), '| F1', (2 * precisao * revocacao / (precisao + revocacao)).toFixed(2));
console.log('dizer sempre "bom" acertaria', (100 * teste.filter((f) => !f.ruim).length / 200).toFixed(1));
```
```tela
{ achou: 47, alarmeFalso: 18, deixouPassar: 23, liberouCerto: 112 }
precisão 0.72 | revocação 0.67 | F1 0.70
dizer sempre "bom" acertaria 65.0
```

- **Precisão:** dos que ele chamou de ruins, quantos eram.
- **Revocação** (*recall*): dos ruins de verdade, quantos ele achou.
- **F1** junta as duas e cai quando uma delas é baixa.

A última linha é a **régua mais simples**: um programa que nem olha o fardo já acerta 65%. Qualquer modelo tem de ser comparado com ela, e não com zero.

**Cuidado ao ler a matriz.** Cada ferramenta escolhe o que vai na linha e o que vai na coluna. No [scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html), a linha é a verdade, e a coluna é a previsão. Leia ao contrário, e a precisão troca de lugar com a revocação.

## Passo a passo: um número em que se possa confiar
1. Separe o teste **antes** de olhar os dados e guarde.
2. O mesmo cliente, ou a mesma peça, aparece várias vezes? Ponha todos os registros dele no mesmo monte.
3. Meça a régua mais simples.
4. Escolha a versão pela validação.
5. Com poucos dados, divida em cinco partes e reveze qual fica de fora: é a **validação cruzada**.
6. Mostre os quatro casos, e não só o acerto. Que erro custa mais?
7. Abra o teste uma vez.

## Para fazer hoje
- [ ] Pegue um número de acerto de uma notícia ou de um produto e procure: medido em quais dados? Qual seria a régua mais simples?

# Separar antes de comparar

O Jonas atende de manhã, e a Selma ajuda à tarde. No fim do mês, o Caio comparou: de cada dez pessoas que entram, a Selma vende para seis, e o Jonas, para quatro. "O Jonas precisa melhorar." A Dona Nair perguntou: "Quem entra de manhã?" De manhã entra criança perguntando preço. De tarde, mãe com lista.

**Para quem é.** Quem compara lojas, turmas, pessoas ou campanhas. **Para ir mais fundo:** como uma informação muda a chance, em [Sabendo disso, muda?](/disciplinas/probabilidade/sabendo-disso-muda).

## A ideia central: comparar iguais com iguais
Uma diferença entre dois totais pode vir de duas coisas: do que se quer medir, ou da **mistura** de cada grupo. Para saber, separe pelo que mudaria o resultado e compare **dentro** de cada parte.

E compare **taxas**, e não contagens. "A loja do centro teve 90 trocas, e a do bairro, 30" não diz nada sem o número de vendas de cada uma.

## Exemplo completo: a manhã, a tarde e a virada
```js
const atendimentos = [
  { quem: 'Jonas', publico: 'só preço', entrou: 160, comprou: 48 },
  { quem: 'Jonas', publico: 'com lista', entrou: 40, comprou: 34 },
  { quem: 'Selma', publico: 'só preço', entrou: 60, comprou: 15 },
  { quem: 'Selma', publico: 'com lista', entrou: 140, comprou: 105 },
];
const taxa = (l) => l.reduce((s, a) => s + a.comprou, 0) / l.reduce((s, a) => s + a.entrou, 0);
const pct = (n) => `${(100 * n).toFixed(0)}%`;
for (const quem of ['Jonas', 'Selma']) {
  const dela = atendimentos.filter((a) => a.quem === quem);
  console.log(quem, 'no total', pct(taxa(dela)), '|', dela.map((a) => `${a.publico} ${pct(taxa([a]))}`).join(' | '));
}
```
```tela
Jonas no total 41% | só preço 30% | com lista 85%
Selma no total 60% | só preço 25% | com lista 75%
```

No total, a Selma ganha. Em **cada** público, o Jonas ganha. As duas contas estão certas. A Selma atende mais gente com lista, e quem tem lista compra mais. O nome disso é **paradoxo de Simpson**.

Qual usar? Para avaliar o **atendimento**, a comparação dentro de cada público. Para prever o **caixa** da tarde, o total.

Dá para fazer um número só, justo, dando aos dois a **mesma mistura** de público:

```js
const mistura = { 'só preço': 220 / 400, 'com lista': 180 / 400 };   // a da loja inteira
for (const quem of ['Jonas', 'Selma']) {
  const ajustada = atendimentos.filter((a) => a.quem === quem).reduce((s, a) => s + mistura[a.publico] * taxa([a]), 0);
  console.log(quem, 'com a mesma mistura:', pct(ajustada));
}
```
```tela
Jonas com a mesma mistura: 55%
Selma com a mesma mistura: 48%
```

## Um caso real
Em 1973, a pós-graduação de Berkeley aceitou proporção maior de homens que de mulheres. A [tabela dos seis maiores departamentos](https://en.wikipedia.org/wiki/Simpson%27s_paradox) mostra o porquê:

```js
const depto = { A: [825, 62, 108, 82], B: [560, 63, 25, 68], C: [325, 37, 593, 34], D: [417, 33, 375, 35], E: [191, 28, 393, 24], F: [373, 6, 341, 7] };
let [h, ah, m, am] = [0, 0, 0, 0];
for (const [d, [nh, th, nm, tm]] of Object.entries(depto)) {
  h += nh; ah += nh * th / 100; m += nm; am += nm * tm / 100;
  console.log(`${d}: homens ${th}%, mulheres ${tm}%${tm > th ? '  ← mulheres' : ''}`);
}
console.log(`juntos: homens ${pct(ah / h)}, mulheres ${pct(am / m)}`);
```
```tela
A: homens 62%, mulheres 82%  ← mulheres
B: homens 63%, mulheres 68%  ← mulheres
C: homens 37%, mulheres 34%
D: homens 33%, mulheres 35%  ← mulheres
E: homens 28%, mulheres 24%
F: homens 6%, mulheres 7%  ← mulheres
juntos: homens 45%, mulheres 30%
```

Os 45% e 30% são só destes seis; na universidade toda, foram 44% e 35%. Em quatro dos seis, a taxa das mulheres é maior. Elas se candidataram mais aos departamentos difíceis de entrar. Isso não encerra a discussão: por que a procura era diferente é outra pergunta, que esta tabela não responde.

## Separar sem fim também engana
Por que não separar por tudo? Porque os grupos ficam minúsculos. "Terças de chuva, com lista, pagando em pix" tem três pessoas, e a taxa delas pula de 33% para 67% com uma compra. Separe pelo que você tem **motivo** para achar que importa, e decida isso antes de olhar.

E há separação que atrapalha: não separe por algo que é **consequência** do que você quer medir. Para saber se o expositor novo aumenta as compras, não compare só quem parou diante dele.

## Passo a passo: uma comparação justa
1. Troque contagens por taxas. Escreva o denominador.
2. Pergunte: em que os grupos já eram diferentes?
3. Escolha uma ou duas separações, com motivo.
4. Compare dentro de cada parte.
5. Veja o tamanho de cada parte. Menos de umas dezenas? Desconfie.
6. Se o total e as partes discordam, conte os dois e explique.
7. Escreva o que os dados **não** explicam.

## Para fazer hoje
- [ ] Ache uma comparação entre dois totais. Escreva uma diferença entre os grupos que explicaria tudo.

# O argumento se sustenta?

"Se chover, a festa vai para o salão. A festa foi para o salão. Então choveu." Parece certo. Mas o salão pode ter sido escolhido porque o som queimou.

As peças deste capítulo, "se… então", tabela-verdade e negação, estão em [Da frase ao circuito](/disciplinas/logica-computacional/da-frase-ao-circuito). Aqui elas viram raciocínio.

## A ideia central: válido não é o mesmo que verdadeiro

Um **argumento** tem **premissas**, o que se aceita, e uma **conclusão**. Ele é **válido** quando é impossível as premissas serem todas verdadeiras e a conclusão ser falsa.

A validade está na **forma**, não no assunto:

| Forma | Esquema | Válido? |
|---|---|---|
| afirmar a condição (*modus ponens*) | se p, então q; **p**; logo, q | sim |
| negar o resultado (*modus tollens*) | se p, então q; **não q**; logo, não p | sim |
| encadear | se p, então q; se q, então r; logo, se p, então r | sim |
| eliminar | p ou q; **não p**; logo, q | sim |
| afirmar o resultado | se p, então q; **q**; logo, p | **não** |
| negar a condição | se p, então q; **não p**; logo, não q | **não** |

As duas últimas são **falácias**: enganam porque se parecem com as duas primeiras.

## Exemplo completo: procurar a linha que derruba
Para testar um argumento, procure um **contraexemplo**: uma situação em que as premissas valem e a conclusão, não. Com 2 frases há 4 situações; com 3, 8. O computador olha todas.

```js
const se = (p, q) => !p || q;
function testar(nomes, premissas, conclusao) {
  for (let i = 0; i < 2 ** nomes.length; i++) {
    const v = Object.fromEntries(nomes.map((nome, k) => [nome, Boolean(i & (1 << k))]));
    if (premissas.every((premissa) => premissa(v)) && !conclusao(v))
      return 'não vale: ' + nomes.map((nome) => `${nome}=${v[nome] ? 'sim' : 'não'}`).join(', ');
  }
  return 'válido';
}
const regra = (v) => se(v.choveu, v.salao);
console.log(testar(['choveu', 'salao'], [regra, (v) => v.choveu], (v) => v.salao));
console.log(testar(['choveu', 'salao'], [regra, (v) => !v.salao], (v) => !v.choveu));
console.log(testar(['choveu', 'salao'], [regra, (v) => v.salao], (v) => v.choveu));
console.log(testar(['choveu', 'salao'], [regra, (v) => !v.choveu], (v) => !v.salao));
```
```tela
válido
válido
não vale: choveu=não, salao=sim
não vale: choveu=não, salao=sim
```

Uma situação basta para derrubar as duas falácias: não choveu, e a festa foi para o salão mesmo assim.

## Válido e, ainda assim, errado
"Toda barraca vende milho. A pescaria é uma barraca. Logo, a pescaria vende milho." A forma é perfeita. A primeira premissa é falsa.

| Premissas | Forma | O que se pode dizer da conclusão |
|---|---|---|
| todas verdadeiras | válida | é verdadeira |
| alguma falsa | válida | nada garantido |
| quaisquer | inválida | nada garantido |

Válido **e** com premissas verdadeiras é o que se chama de argumento **correto**. Por isso há sempre duas conversas: "isso segue daquilo?" e "aquilo é verdade?".

## Implica
Dizer que P **implica** Q é dizer que em nenhuma situação P vale e Q falha. "Choveu e ventou" implica "choveu". O contrário não vale.

Quando a implicação vai e volta, as duas frases são **equivalentes**, e uma pode substituir a outra no código, desde que avaliar cada parte não dê erro nem mude nada.

Dois nomes que aparecem em circuitos: **NAND**, "não os dois", é `!(p && q)`; **NOR**, "nenhum dos dois", é `!(p || q)`.

## Cuidado com o material
O material diz que, se as premissas e a conclusão são verdadeiras, o argumento é válido. Não basta. "Recife fica no Brasil. Sete é ímpar. Logo, a água molha." Tudo verdade, e nada segue de nada. A [enciclopédia de filosofia IEP](https://iep.utm.edu/val-snd/) define como aqui: válido é o que torna **impossível** premissas verdadeiras com conclusão falsa.

## Passo a passo: examinar um argumento
1. Separe as premissas da conclusão. "Logo", "então" e "portanto" anunciam a conclusão.
2. Troque cada frase por uma letra. Se houver “todo”, reescreva antes: “toda barraca vende milho” vira “se a pescaria é uma barraca, a pescaria vende milho”.
3. Escreva a forma e compare com a tabela. Se ela não está lá, isso não quer dizer que não vale: vá ao passo 4.
4. Tente inventar uma situação em que tudo antes vale e a conclusão falha.
5. Se não há, confira cada premissa: quem disse, e como se sabe?

## Para fazer hoje
- [ ] Peguei uma conclusão minha desta semana e procurei uma situação que a derrubasse.

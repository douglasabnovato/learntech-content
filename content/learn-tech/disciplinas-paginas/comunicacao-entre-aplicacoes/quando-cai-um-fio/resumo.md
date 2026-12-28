# Quando cai um fio

A Pousada do Ipê tem recepção, cozinha, quatro chalés e uma piscina gelada. Numa noite de feriado, uma cabra roeu o cabo entre os chalés 1 e 2.

Os chalés 2, 3 e 4 ficaram sem internet. O 1, não.

— Uma cabra — disse o Seu Anselmo. — Um fio. Três chalés.

— É que a rede é um varal — respondeu a Tainá, que cuida dos computadores. — Cortou no meio, cai o que está pendurado dali em diante.

**Para quem é.** Para quem já usou uma rede e nunca olhou o desenho dela. **Para ir mais fundo:** quem fala primeiro num fio dividido, em [Falar um de cada vez, e perceber o ruído](/disciplinas/redes-de-computadores/falar-um-de-cada-vez-e-perceber-o-ruido).

## A ideia central: o desenho decide quem cai junto

**Topologia** é o desenho das ligações. Cada linha é um cabo; cada ponto, um aparelho.

| Desenho | Como é | Se um cabo cai | Custo |
|---|---|---|---|
| **barramento** | todos pendurados no mesmo cabo | a rede inteira pode parar | pouco cabo |
| **fila** | um ligado ao próximo | perde-se dali em diante | pouco cabo |
| **anel** | uma fila que se fecha | dá para ir pelo outro lado, se os aparelhos souberem | um cabo a mais |
| **estrela** | cada um ligado ao centro | cai só aquele | mais cabo, e o centro vira ponto fraco |
| **malha** | vários caminhos entre todos | quase nada | muito cabo |

A maioria das redes com cabo, hoje, é uma **estrela**, ou estrelas ligadas entre si. O centro é o comutador (*switch*).

Atenção: o desenho dos **cabos** pode ser um, e o caminho dos **dados**, outro. Já houve redes com cabos em estrela e dados andando [em anel](https://en.wikipedia.org/wiki/Network_topology).

## Exemplo completo: cortar cada fio, um por vez

A Tainá desenhou três jeitos de ligar os quatro chalés à recepção, e cortou cada cabo no papel.

```js
const R = 'recepção';
const desenhos = {
  fila:    [[R, '1'], ['1', '2'], ['2', '3'], ['3', '4']],
  estrela: [[R, '1'], [R, '2'], [R, '3'], [R, '4']],
  anel:    [[R, '1'], ['1', '2'], ['2', '3'], ['3', '4'], ['4', R]],
};
function alcanca(fios) {                         // quem a recepção ainda alcança?
  const vistos = new Set([R]);
  for (let mudou = true; mudou;) {
    mudou = false;
    for (const [a, b] of fios) if (vistos.has(a) !== vistos.has(b)) { vistos.add(a).add(b); mudou = true; }
  }
  return vistos.size - 1;
}
for (const [nome, fios] of Object.entries(desenhos)) {
  const caem = fios.map((_, i) => 4 - alcanca(fios.filter((_, j) => j !== i)));
  console.log(`${nome}: ${fios.length} cabos; chalés que caem, por cabo cortado: ${caem.join(' ')}`);
}
```
```tela
fila: 4 cabos; chalés que caem, por cabo cortado: 4 3 2 1
estrela: 4 cabos; chalés que caem, por cabo cortado: 1 1 1 1
anel: 5 cabos; chalés que caem, por cabo cortado: 0 0 0 0 0
```

- Na **fila**, tudo depende de qual cabo a cabra escolhe.
- Na **estrela**, no máximo um chalé.
- No **anel**, nenhum. Com um porém: a conta diz que **existe** outro caminho. Os aparelhos precisam saber usá-lo. Num comutador comum, sem a proteção certa, o anel faz um aviso rodar para sempre e derruba a rede.

E se quem cai é o **aparelho** do meio? Na estrela, a queda do centro leva todos. Por isso se cuida bem dele: energia de reserva, lugar fechado e um igual guardado no armário.

### Quantos cabos numa malha?

Ligar todos com todos cresce depressa: com *n* pontos, são n × (n − 1) ÷ 2 cabos.

```js
for (const n of [4, 10, 50]) console.log(`${n} pontos: ${n * (n - 1) / 2} cabos na malha, ${n - 1} na estrela que usa um deles como centro`);
```
```tela
4 pontos: 6 cabos na malha, 3 na estrela que usa um deles como centro
10 pontos: 45 cabos na malha, 9 na estrela que usa um deles como centro
50 pontos: 1225 cabos na malha, 49 na estrela que usa um deles como centro
```

Por isso a malha completa fica para poucos pontos importantes, como os prédios de uma operadora. No resto, usa-se a malha **parcial**: um caminho a mais onde a queda dói.

### Do pulso à cidade

As redes também se separam pelo alcance:

| Nome | Alcance | Exemplo |
|---|---|---|
| **PAN** | uma pessoa | relógio e telefone |
| **LAN** | casa, prédio, terreno | os cabos da pousada |
| **MAN** | cidade | as unidades de uma prefeitura |
| **WAN** | regiões e países | a ligação entre filiais; a internet é a maior |

**WLAN** é a LAN sem fio. Na LAN, os cabos são seus. Na WAN, em geral você aluga a ligação de uma operadora.

## Passo a passo: achar o ponto fraco

1. Desenhe os aparelhos e os cabos, inclusive tomadas e o que vem da rua.
2. Risque um cabo por vez. Quem cai?
3. Risque um **aparelho** por vez. Quem cai?
4. Marque o que derruba quem não pode parar.
5. Para cada marca, escolha: outro caminho, peça de reserva ou aceitar e escrever o porquê.
6. Confira se os dois caminhos não passam pelo mesmo buraco.
7. Etiquete as duas pontas de cada cabo. Hoje.

## Para fazer hoje

- [ ] Desenhe a rede da sua casa e risque um cabo por vez. Qual risco deixa mais gente sem internet?

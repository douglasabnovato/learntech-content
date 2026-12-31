# Ninguém pediu esta mudança

A Marli chegou com a novidade:

— A partir de segunda, os pedidos entram pelo computador. O caderno acabou.

A Neide, que imprimia havia trinta anos, não disse nada. Na segunda, usou o computador. E o caderno, escondido debaixo do balcão.

Na quinta, o computador dizia uma coisa e o caderno, outra. O caderno estava certo.

**Para quem é.** Para quem vai mudar algo que outras pessoas usam, e também para quem está sendo mudado. **Para ir mais fundo:** olhar como se trabalha antes de propor, em [Antes de desenhar, olhe](/disciplinas/interface-humano-computador/antes-de-desenhar-olhe).

## A ideia central: a resistência é informação

"As pessoas não gostam de mudança" explica pouco. Pouca gente reclama de um aumento. As pessoas resistem a **perder** algo, e costumam saber o quê:

| O que se ouve | O que pode estar por trás | O que ajuda |
|---|---|---|
| "sempre foi assim" | ninguém disse o motivo | contar o problema, com um caso |
| "isso não vai funcionar" | sabe de algo que você não viu | perguntar o quê, e anotar |
| "não tenho tempo" | aprender custa, e o serviço não parou | tirar trabalho durante a troca |
| "tanto faz" | já viu três mudanças morrerem | mostrar uma parte pronta |
| silêncio | medo de parecer incapaz, ou de perder o emprego | conversa a dois, e resposta honesta |

Os [ludistas](https://www.cam.ac.uk/research/news/rage-against-the-machine) viraram apelido de quem odeia máquina. A história é outra. Na Inglaterra, por volta de 1812, eles quebravam as máquinas que tomavam o lugar do trabalho deles. Muitos eram artesãos, com anos de aprendizado. No fundo, a pergunta era **quem paga por isto**.

## Exemplo completo: a segunda tentativa

**1. A Marli contou o problema, e não a solução.** "Neste mês, perdemos oito pedidos. Um era de formatura."

**2. Perguntou à Neide o que o caderno fazia bem.** Ela mostrou: na margem, anotava o papel de que cada cliente gosta. O programa não tinha esse campo.

**3. Mudou o plano com ela.** Entrou o campo "observação".

**4. Começou pequeno.** Só cartões de visita, por duas semanas. O resto, no caderno. Depois entraram todos os pedidos, e aí começou a contagem abaixo.

**5. Combinou uma medida antes.** Pedidos perdidos por semana, e minutos para anotar um pedido.

```js
const semanas = [
  { nome: 'antes', pedidos: 40, perdidos: 2, minutos: 3 },
  { nome: 'semana 1', pedidos: 38, perdidos: 1, minutos: 7 },
  { nome: 'semana 2', pedidos: 41, perdidos: 1, minutos: 5 },
  { nome: 'semana 4', pedidos: 42, perdidos: 0, minutos: 3 },
];
for (const s of semanas) {
  const horas = (s.pedidos * s.minutos / 60).toFixed(1);
  console.log(`${s.nome}: perdidos ${s.perdidos}, ${horas} horas anotando`);
}
```
```tela
antes: perdidos 2, 2.0 horas anotando
semana 1: perdidos 1, 4.4 horas anotando
semana 2: perdidos 1, 3.4 horas anotando
semana 4: perdidos 0, 2.1 horas anotando
```

Na primeira semana com todos os pedidos no computador, anotar tomou mais que o dobro do tempo. **Piorar no começo é comum.** Quem não avisou disso ouve "eu falei" na terça-feira.

A semana 3 ficou sem contagem, por causa de um feriado. E quatro semanas não provam tudo. Pode ter sido um mês calmo. A Marli continuou contando.

**6. Marcou o fim do velho.** Um dia certo, com o caderno guardado, e não jogado fora.

## Três momentos

Kurt Lewin descreveu a mudança em [três passos](https://wtcs.pressbooks.pub/nursingmpc/chapter/4-3-implementing-change/), que costumam ser chamados de descongelar, mudar e recongelar. Em português de balcão:

1. **Afrouxar:** entender por que o jeito atual não serve mais.
2. **Mudar:** experimentar, errar e ajustar.
3. **Firmar:** virar o jeito normal, no treino, no papel da parede e na rotina.

O terceiro é o mais esquecido. Sem ele, na primeira semana cheia, o caderno volta.

### E quando é você quem sofre a mudança?

Pergunte: qual é o problema que isto resolve? O que muda no meu dia? Até quando posso opinar? Quem me ajuda? Aprenda a parte pequena primeiro. E, se a mudança for ruim de verdade, diga com fatos. Discordar com respeito também é trabalhar.

## Passo a passo: mudar com as pessoas

1. Escreva o problema em uma frase, com um caso real.
2. Liste quem é afetado, e o que cada um **perde**.
3. Mostre o plano cedo, quando ainda dá para mudar.
4. Escolha um pedaço pequeno e uma medida.
5. Reserve tempo para aprender. Avise que vai piorar um pouco.
6. Tenha um caminho de volta.
7. Conte o que mudou por causa das opiniões. E marque o fim do jeito antigo.

## Para fazer hoje

- [ ] Pense numa mudança que você quer propor e escreva o que cada pessoa perde com ela.

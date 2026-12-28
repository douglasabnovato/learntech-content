# A coisa que fala

A queijaria da Dona Celeste tem uma câmara fria onde o queijo amadurece por sessenta dias. Num domingo, a energia caiu às duas da tarde. O motor voltou sozinho às três, mas o ventilador, não. Na segunda, às seis da manhã, a câmara passava de dezenove graus. Foram embora quarenta queijos.

— Se alguém tivesse me ligado no domingo, eu vinha — disse a Dona Celeste.

O neto dela, o Ravi, olhou para o termômetro de parede. O termômetro sabia a temperatura o tempo todo. Só não tinha como contar para ninguém.

**Para quem é.** Para quem quer entender um sistema de Internet das Coisas inteiro, antes de comprar a primeira peça. **Para ir mais fundo:** [O que há dentro da caixa](/disciplinas/arquitetura-de-computadores/o-que-ha-dentro-da-caixa), sobre as partes de um computador.

## A ideia central: medir, contar, decidir, agir
**Internet das Coisas** (IoT) é o nome dado a objetos com sensor, um pequeno computador e rede. O termo ficou conhecido [a partir de 1999](https://en.wikipedia.org/wiki/Internet_of_things); a mesma página registra um uso anterior, de 1985. A ideia também é antiga: em 1982, uma máquina de refrigerante de uma universidade americana já informava pela rede se havia garrafa e se estava gelada.

Um sistema desses tem quatro camadas, e o problema da Dona Celeste estava na segunda:

| Camada | O que faz | Na queijaria |
|---|---|---|
| **coisa** | mede e age | termômetro, sensor de porta, relé do ventilador |
| **rede** | leva a mensagem | Wi-Fi da casa, um aparelho central (*gateway*) |
| **plataforma** | recebe, guarda e aplica regras | um serviço na nuvem ou um computador na sala |
| **aplicação** | mostra e avisa pessoas | o celular da Dona Celeste |

A pergunta que organiza o projeto inteiro é: **onde a decisão é tomada?** Se for na nuvem, ela enxerga tudo e depende da internet. Se for na coisa, é rápida e funciona sozinha, com menos informação. Fazer a conta perto do aparelho se chama **computação de borda** (*edge*).

Uma regra prática: o que **protege** fica na coisa; o que **compara e avisa** pode ficar na nuvem.

## Exemplo completo: o domingo, de novo
O programa simula o domingo com três montagens. A internet cai junto com a energia, às 14 h, e só volta às 20 h.

```js
const temInternet = (h) => h < 14 || h >= 20;
const simular = ({ avisoNaNuvem = false, regraNaCoisa = false }) => {
  let graus = 11, ventilador = true, avisada = null;
  for (let h = 13; h <= 30; h++) {
    if (h === 14) ventilador = false;
    if (regraNaCoisa && h > 14 && graus > 13) ventilador = true;
    if (avisoNaNuvem && avisada === null && graus > 13 && temInternet(h)) avisada = h;
    if (avisada !== null && h >= avisada + 1) ventilador = true;
    graus += ventilador ? (graus > 11 ? -1 : 0) : 0.5;
  }
  const hora = (h) => (h === null ? 'ninguém' : `${h % 24} h`);
  return `às 6 h: ${graus.toFixed(1)} graus | avisada: ${hora(avisada)}`;
};
console.log('só o termômetro:   ', simular({}));
console.log('aviso pela nuvem:  ', simular({ avisoNaNuvem: true }));
console.log('regra na coisa:    ', simular({ regraNaCoisa: true }));
```
```tela
só o termômetro:    às 6 h: 19.5 graus | avisada: ninguém
aviso pela nuvem:   às 6 h: 10.5 graus | avisada: 20 h
regra na coisa:     às 6 h: 10.5 graus | avisada: ninguém
```

O aviso pela nuvem salvou os queijos, com atraso: a mensagem só saiu quando a internet voltou. A regra dentro da câmara religou o ventilador sem falar com ninguém. O melhor projeto tem **as duas**: a coisa se protege, e a pessoa fica sabendo.

### Quanto custa falar
Cada mensagem gasta energia. Num sensor a pilha, falar pelo rádio costuma gastar muito mais que medir. Os números abaixo são inventados, para mostrar a conta:

```js
const bateria = 2000; // mAh
const dias = (mensagensPorHora) => {
  const dormindo = 0.02;              // mA, o tempo todo
  const falando = 120 * (4 / 3600);   // 120 mA por 4 segundos, em mAh
  return Math.round(bateria / (24 * (dormindo + mensagensPorHora * falando)));
};
for (const m of [60, 12, 4, 1]) console.log(`${m} por hora: ${dias(m)} dias`);
```
```tela
60 por hora: 10 dias
12 por hora: 51 dias
4 por hora: 151 dias
1 por hora: 543 dias
```

De uma mensagem por minuto para uma a cada quinze, a pilha passa de dez dias para cinco meses. Antes de escolher o intervalo, pergunte: **quão depressa isto muda?** A câmara leva horas para esquentar. Um aviso a cada quinze minutos sobra.

## Passo a passo: desenhar antes de comprar
1. Escreva o prejuízo que você quer evitar.
2. Diga o que medir, e a que velocidade isso muda.
3. Diga quem age: a coisa sozinha, uma pessoa ou os dois.
4. Marque o que precisa funcionar **sem internet**.
5. Desenhe as quatro camadas numa folha.
6. Só então escolha sensor, placa e plataforma.

## Para fazer hoje
- [ ] Escolha um objeto da sua casa que "sabe" algo e não conta para ninguém. Desenhe as quatro camadas para ele.

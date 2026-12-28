# A mesma cheia, quatro perguntas

Quatro pessoas abriram a mesma lista de avisos. O voluntário, ainda com a chuva caindo, queria saber para que casa ligar **agora**. As outras três vieram nos dias seguintes. A Nair, por que a Rua do Porto demorou. A associação, se compra um rádio ou um barco. A prefeitura, se o bairro precisa mudar de lugar. Era uma lista só. Nenhuma tela serviria às quatro.

**Para quem é.** Quem vai fazer ou escolher telas e relatórios. Leia antes [O caderno, o rádio e o computador](/disciplinas/sistemas-de-informacao-e-sociedade/o-caderno-o-radio-e-o-computador). **Para ir mais fundo:** o que ERP e CRM perguntam no comércio, em [Um relatório que ninguém usa](/disciplinas/introducao-a-analise-de-sistemas/um-relatorio-que-ninguem-usa).

## A ideia central: o tipo do sistema vem da decisão
Quanto mais perto da rua, mais a decisão é repetida, rápida e com regra. Quanto mais longe, mais ela é rara, lenta e discutida.

| Quem decide | Pergunta | Tipo de sistema | Que dado quer |
|---|---|---|---|
| voluntário | que casa falta avisar? | de **operação** (transações) | cada aviso, na hora |
| Nair | o que está fora do normal nesta semana? | **gerencial** | resumos e exceções |
| associação | e se comprarmos um rádio? | de **apoio à decisão** | modelos, "e se…" |
| prefeitura | o bairro aguenta dez anos? | para a **direção** | tendência, dados de fora |

Uma decisão **estruturada** cabe numa regra: passou de 2 m, avise. Uma **não estruturada** pede julgamento: mudar famílias de lugar. No meio, o sistema faz a conta e a pessoa decide.

Os 2 m são um número do exemplo. Numa enchente de verdade, vale o aviso da Defesa Civil.

As quatro caixas são um mapa, e não uma lei. O mesmo programa pode ter as quatro telas.

## Exemplo completo: uma lista, quatro respostas
```js
const avisos = [
  { casa: 1, rua: 'Baixo', chamado: 0, atendeu: 4 },
  { casa: 2, rua: 'Baixo', chamado: 0, atendeu: 6 },
  { casa: 3, rua: 'Baixo', chamado: 0, atendeu: null },
  { casa: 4, rua: 'Porto', chamado: 0, atendeu: 35 },
  { casa: 5, rua: 'Porto', chamado: 0, atendeu: 45 },
  { casa: 6, rua: 'Porto', chamado: 0, atendeu: null },
];
// 1. operação: quem falta?
console.log('ligar já:', avisos.filter((a) => a.atendeu === null).map((a) => a.casa));
// 2. gerencial: que rua foge do normal?
const espera = (rua) => {
  const t = avisos.filter((a) => a.rua === rua && a.atendeu !== null).map((a) => a.atendeu - a.chamado);
  return t.reduce((s, x) => s + x, 0) / t.length;
};
for (const rua of ['Baixo', 'Porto']) console.log(rua, 'espera média de', espera(rua), 'min');
```
```tela
ligar já: [ 3, 6 ]
Baixo espera média de 5 min
Porto espera média de 40 min
```

As casas 3 e 6 não entram na média, porque não há tempo para somar. Quem lê só "5 minutos" acha que a Rua de Baixo foi bem, e **uma casa em três nunca atendeu**. Todo resumo joga algo fora. Diga ao lado o que ficou de fora. E, se ninguém de uma rua atender, a conta vira 0 ÷ 0 e a tela mostra `NaN`, "não é um número": trate esse caso.

A terceira pergunta usa um **modelo**, com suposições à vista:

```js
// 3. apoio à decisão: e se...
const casas = 60;
const opcoes = [
  { nome: 'ligar, 1 voluntário', minutos: casas * 2 },
  { nome: 'ligar, 4 voluntários', minutos: (casas / 4) * 2 },
  { nome: 'rádio nas 3 esquinas + bater na porta', minutos: 5 + 15 },
];
for (const o of opcoes) console.log(`${o.nome}: ${o.minutos} min`);
```
```tela
ligar, 1 voluntário: 120 min
ligar, 4 voluntários: 30 min
rádio nas 3 esquinas + bater na porta: 20 min
```

Os 2 minutos por ligação, os 5 do rádio e os 15 da porta, com o grupo todo na rua, são palpites. O modelo não prevê o futuro. Troque um palpite por vez: **o que mais muda a resposta** é o que se mede primeiro. A quarta pergunta, a da prefeitura, não sai desta lista: pede anos de cheias, mapas e a opinião de quem mora ali.

## As siglas, traduzidas para o bairro
| Sigla | No mercado | Na rede de avisos |
|---|---|---|
| **ERP** | um cadastro só para compras, estoque e contas | casas, voluntários e materiais numa base única |
| **CRM** | história de cada cliente | cada família: como prefere ser avisada, quem precisa de ajuda para sair |
| **SCM** | do fornecedor até a entrega | cobertor e água: de quem doa até o abrigo |
| **KMS** | guardar o que a equipe sabe | "na cheia passada, a ponte de cima fechou antes" |
| **BI** | olhar os dados e achar padrão | que rua atende menos, e em que horário |

O KMS costuma ser o mais esquecido. O que a Dona Zefa sabe do rio está só na cabeça dela.

## Passo a passo: que tela fazer
1. Escreva o nome de quem vai usar.
2. Complete: "com isto, eu decido se…".
3. A decisão tem regra? Quantas vezes por dia?
4. Escolha o tipo: operação, gerencial, "e se" ou direção.
5. Defina o detalhe: linha a linha, resumo ou tendência.
6. Escreva o que o resumo esconde.

## Para fazer hoje
- [ ] Pegue um painel que você vê sempre e escreva, em uma frase, que decisão ele muda.

# Quanto custa e quem cuida

O serviço de nuvem mandou a primeira conta. A Iolanda leu duas vezes. O armazenamento custava pouco. Quase tudo era o conjunto de máquinas que o Davi ligou na sexta-feira, para um teste de vinte minutos, e esqueceu ligado até segunda.

Na mesma manhã, um vereador pediu "a planilha das leituras, sem os nomes, que aí não tem problema". O Davi abriu a planilha da Lagoa e olhou uma linha: a casa que não gasta água de segunda a sexta. Ele sabia de quem era. E qualquer ladrão também gostaria de saber.

**Para quem é.** Para quem vai propor, pagar ou responder por um projeto de dados.

## A ideia central: dado guardado custa e obriga
Um conjunto de dados tem dois preços. Um vem na fatura; o outro, só quando dá errado.

| Preço | De onde vem | Como diminui |
|---|---|---|
| **guardar** | tamanho × cópias × meses (na nuvem, o preço costuma já incluir as cópias) | apagar, resumir, comprimir |
| **calcular** | máquinas × horas ligadas | ler menos, desligar sozinho |
| **mover** | dado que sai da nuvem | levar a conta até o dado |
| **responder** | vazamento, uso indevido, erro | guardar menos, controlar quem vê |

Na **nuvem**, aluga-se em vez de comprar. É ótimo para trabalho que vem em ondas: cem máquinas por uma hora custam o mesmo que uma máquina por cem horas, se o preço da hora for igual. É ruim para quem esquece de desligar.

## Exemplo completo: a fatura
Os preços abaixo são **inventados**, para mostrar a conta. Os de verdade mudam e estão na página de cada serviço.

```js
const precos = { gbMes: 0.12, maquinaHora: 2.5, gbSaindo: 0.5 };
const reais = (v) => v.toLocaleString('pt-BR', { maximumFractionDigits: 0 }) + ' reais';
const fatura = ({ gb, maquinas, horas, saindo = 0 }) => ({
  guardar: gb * precos.gbMes, calcular: maquinas * horas * precos.maquinaHora, mover: saindo * precos.gbSaindo,
});
const mostrar = (nome, f) => console.log(nome.padEnd(20), Object.entries(f).map(([k, v]) => `${k} ${reais(v)}`).join(' | '),
  '| total', reais(Object.values(f).reduce((s, v) => s + v)));

mostrar('teste de 20 min', fatura({ gb: 168, maquinas: 10, horas: 1 / 3 }));
mostrar('esquecido 64 h', fatura({ gb: 168, maquinas: 10, horas: 64 }));
mostrar('todo dia, 20 min', fatura({ gb: 168, maquinas: 10, horas: 10 }));
mostrar('todo dia, só 1/6', fatura({ gb: 168, maquinas: 10, horas: 10 / 6 }));
```
```tela
teste de 20 min      guardar 20 reais | calcular 8 reais | mover 0 reais | total 28 reais
esquecido 64 h       guardar 20 reais | calcular 1.600 reais | mover 0 reais | total 1.620 reais
todo dia, 20 min     guardar 20 reais | calcular 250 reais | mover 0 reais | total 270 reais
todo dia, só 1/6     guardar 20 reais | calcular 42 reais | mover 0 reais | total 62 reais
```

O teste custou 8 reais de máquina, e o esquecimento, 1.600. A defesa não é "lembrar": é um **desligamento automático** e um **alerta de gasto** configurados antes do primeiro uso.

### Sem o nome ainda é a pessoa
A lei brasileira de proteção de dados, a LGPD, chama de **dado pessoal** a informação ligada a uma pessoa [identificada ou identificável](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html). Tirar o nome não basta, se der para chegar à pessoa por outro caminho. Uma forma de medir esse risco é o [k-anonimato](https://en.wikipedia.org/wiki/K-anonymity): cada combinação de pistas precisa aparecer em pelo menos *k* linhas.

```js
const planilha = [
  { rua: 'das Flores', moradores: 4, piscina: 'não', litros: 510 },
  { rua: 'das Flores', moradores: 4, piscina: 'não', litros: 480 },
  { rua: 'das Flores', moradores: 1, piscina: 'sim', litros: 90 },
  { rua: 'do Cais', moradores: 2, piscina: 'não', litros: 260 },
  { rua: 'do Cais', moradores: 3, piscina: 'não', litros: 400 },
];
const menorGrupo = (linhas, pistas) => {
  const g = {};
  for (const l of linhas) { const k = pistas.map((p) => l[p]).join('/'); g[k] = (g[k] ?? 0) + 1; }
  return Math.min(...Object.values(g));
};
console.log('rua + moradores + piscina: k =', menorGrupo(planilha, ['rua', 'moradores', 'piscina']));
console.log('só a rua: k =', menorGrupo(planilha, ['rua']));
```
```tela
rua + moradores + piscina: k = 1
só a rua: k = 2
```

Com três pistas, há linhas únicas: quem conhece a rua sabe de quem são. Só com a rua, cada linha se esconde entre duas ou três. É pouco. Para o vereador, a resposta segura foi outra: o **total por bairro e por mês**, que responde à pergunta dele e não fala de ninguém. Mesmo assim, confira se não há bairro com três casas.

O k-anonimato também tem limite. Se todas as linhas de um grupo tiverem o mesmo segredo, estar escondido no grupo não protege.

### Quem cuida
**Governança** é o nome comprido para perguntas curtas: quem é o dono deste conjunto, quem pode ver, para que serve, até quando fica? A lei pede [finalidade declarada e o mínimo necessário](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html). Em Serra Clara, ficou assim: leitura de quinze minutos por três meses; depois, só o total do dia; e cada consulta a uma casa deixa registro de quem olhou. Isso muda o que fizemos nos capítulos 3 e 4, onde se guardava tudo. O cru continua sem correção à mão, mas agora tem prazo. O preço é conhecido: depois de três meses, não dá mais para refazer a limpeza nem perguntar pela hora de maior consumo. Os prazos são decisão da nossa história, e não números da lei.

## Passo a passo: antes de ligar as máquinas
1. Estime guardar, calcular e mover, com os preços do dia.
2. Configure desligamento automático e alerta de gasto.
3. Escreva dono, finalidade, prazo e quem pode ver.
4. Guarde o detalhe pelo menor tempo que serve, e depois só o resumo.
5. Antes de entregar uma planilha, procure linhas únicas.
6. Compare o custo do projeto com o que ele evita. Se for maior, volte à planilha.

### Um projeto pequeno para fechar
Junte as peças do curso: escolha um conjunto de dados abertos, guarde o **cru**, limpe contando os recusados, resuma por uma chave, desenhe e escreva **uma** recomendação. Ao lado, ponha a ficha: origem, licença, unidade e data. Cabe no seu computador, e o caminho é o mesmo de Serra Clara.

## Para fazer hoje
- [ ] Escolha um arquivo com dados de pessoas que está com você e responda: para que ele serve, e até quando precisa existir?

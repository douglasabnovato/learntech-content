# Educação fiscal: de onde vem, para onde vai, e como perguntar

**O que é.** Um curso público a distância, de 2013, para multiplicadores de educação fiscal.

**Para quem.** Docentes, estudantes e quem quer entender o orçamento da própria cidade.

**O que foi lido.** Do Caderno 3, *Função social dos tributos* (ESAF, 4ª edição, 2009): financiamento do Estado, princípios, espécies de tributo, obrigação, repartição, documentos fiscais e fundos da infância. Do Caderno 2, o sumário e os trechos sobre democracia e controle social. A orientação do módulo de projetos. **O Caderno é de 2009:** os percentuais daqui vêm da [Constituição em vigor](https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm), conferida em 26/12/2026.

## A ideia central: não é de graça, já foi pago
O Caderno aponta um engano com consequência grande: achar que serviço público é gratuito. Quem pensa assim não reclama do que "ganhou". Quem sabe que pagou **cobra**. E cobrar não é deixar de pagar: é acompanhar, perguntar e participar.

Educação fiscal é ligar três pontas: o que eu pago, quem recebe e o que volta.

## Que cobrança é essa?
Tributo é um pagamento obrigatório, em dinheiro, criado por lei e que **não é castigo**. Multa é castigo: não é tributo.

| Espécie | Você paga porque... | Exemplo |
|---|---|---|
| Imposto | aconteceu algo previsto em lei; o dinheiro não tem serviço certo em troca | IPVA, IPTU, ICMS |
| Taxa | um serviço específico foi prestado ou ficou à disposição, ou houve fiscalização | coleta de lixo, passaporte |
| Contribuição de melhoria | uma obra pública valorizou o seu imóvel | asfalto novo na rua |
| Contribuição especial | custeia um fim definido | previdência |
| Empréstimo compulsório | houve guerra, calamidade ou investimento urgente; tem de ser devolvido | só a União pode criar |

**O teste rápido:** "o que recebo em troca, diretamente?" Se a resposta é um serviço que dá para apontar, é taxa. Se é "a vida em comum", é imposto.

## As travas de quem cobra
A Constituição protege quem paga (art. 150):

- **Legalidade:** sem lei, não há cobrança.
- **Irretroatividade:** a lei nova não alcança o que já passou.
- **Anterioridade:** o aumento não vale no mesmo ano, nem antes de 90 dias. Há exceções no próprio artigo.
- **Igualdade:** quem está na mesma situação paga igual.
- **Sem confisco:** o tributo não pode tomar tudo.

E há a **capacidade econômica** (art. 145, § 1º): sempre que possível, quem pode mais paga mais. Desde 2023, o mesmo artigo diz que as mudanças na lei "buscarão atenuar efeitos regressivos".

## Quem paga mais, afinal?
- **Direto:** quem paga é quem entrega ao governo. Ex.: IPVA.
- **Indireto:** está dentro do preço. A loja só repassa. Ex.: ICMS.
- **Progressivo:** a alíquota sobe com a renda.
- **Regressivo:** pesa mais em quem ganha menos, mesmo com alíquota igual para todos.

Um exemplo de regressivo: 20 reais de imposto num botijão. Para quem ganha 1.500, é **1,33%** da renda. Para quem ganha 15.000, é **0,13%**. Dez vezes menos.

### A escada, em código
Muita gente acha que "mudar de faixa" faz o salário líquido cair. Não faz: cada alíquota vale só para o **pedaço** dentro da faixa.

```js
const FAIXAS = [ // exemplo inventado, não é a tabela oficial
  { ate: 2000, aliquota: 0 },
  { ate: 4000, aliquota: 0.10 },
  { ate: Infinity, aliquota: 0.20 },
];
function impostoProgressivo(renda, faixas = FAIXAS) {
  let imposto = 0, inicio = 0;
  for (const { ate, aliquota } of faixas) {
    if (renda <= inicio) break;
    imposto += (Math.min(renda, ate) - inicio) * aliquota;
    inicio = ate;
  }
  return Math.round(imposto * 100) / 100;
}
```

Quem ganha 4.000 paga 200 e fica com 3.800. Com aumento para 4.100, paga 220 e fica com **3.880**. Subiu.

## Exemplo completo: seguindo o centavo
Lia paga 1.200 de IPVA. Mora numa cidade inventada com 6.000 estudantes na rede municipal.

**1. Quem recebe?** O imposto é do Estado, mas metade fica com o município onde o carro é licenciado (art. 158). São **600** para a cidade.

**2. O que mais chega à cidade?** Do que o Estado arrecada de ICMS, 25% vão para os municípios. Do imposto de renda e do IPI, a União separa 50%. Dentro disso, o Fundo de Participação dos Municípios fica com 22,5% e mais três parcelas de 1%, em julho, setembro e dezembro: **25,5%** ao todo (art. 159). O Caderno de 2009 dizia 48% e 23,5%, porque duas dessas parcelas vieram depois.

**3. Onde foi gasto?** No portal de transparência, Lia acha "merenda: 2.400.000 no ano". É muito ou pouco? Sozinho, o número não responde. Ela divide:

- 2.400.000 ÷ 6.000 estudantes ÷ 200 dias = **2,00 por estudante, por dia**.
- A cidade vizinha gasta menos no total, 1.900.000, mas tem 4.000 estudantes: **2,38** por dia.

A vizinha, que "gasta menos", gasta 19% mais por estudante. **Total não se compara; por pessoa, sim.**

**4. O que perguntar?** Não "por que roubam a merenda?", e sim: "Qual foi o número de refeições servidas por mês em 2026, por escola, e o valor pago a cada fornecedor?". Dá para responder com uma tabela.

**5. E se demorar?** Pela [Lei de Acesso à Informação](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm), o órgão responde na hora ou em até 20 dias, prorrogáveis por mais 10 com justificativa. **Não pode exigir o motivo** do pedido (art. 10, § 3º), e a busca é gratuita, salvo o custo de cópias (art. 12). Se negar, deve informar sobre o recurso.

## Passo a passo: um projeto de uma página
O curso termina com um projeto, e a orientação é boa: ele nasce de um **problema concreto**.

| Pergunta | Exemplo |
|---|---|
| Qual problema? | ninguém do bairro sabe onde ver o orçamento |
| O quê? | oficina "leia o orçamento da sua cidade" |
| Para quem? | 20 pessoas da associação e da escola |
| Quem faz? | duas pessoas, uma delas docente |
| Onde e quando? | biblioteca, dois sábados de manhã |
| Como? | abrir o portal, achar um gasto, dividir por pessoa, escrever uma pergunta |
| Quanto custa? | 60 reais de cópias e café |
| **Como saber se deu certo?** | dez pedidos enviados e cinco respostas lidas em grupo |

A última linha é a que mais falta. "Conscientizar" não se mede.

## Exercícios resolvidos
### 1. Classifique: IPTU; coleta de lixo; multa de trânsito; cobrança pela valorização depois do asfalto

<details>
<summary>Resposta do exercício 1</summary>

Imposto; taxa; **não é tributo**, porque é punição; contribuição de melhoria.

</details>

### 2. Minha rua tem coleta de lixo, mas eu levo o meu para o sítio. Pago a taxa?

<details>
<summary>Resposta do exercício 2</summary>

Sim. Basta o serviço estar **à disposição** (art. 145, II).

</details>

### 3. Com a escada do texto, quanto paga quem ganha 5.000? Qual a alíquota de verdade?

<details>
<summary>Resposta do exercício 3</summary>

0 + 200 + 200 = **400**. 400 ÷ 5.000 = **8%**, e não os 20% da última faixa.

</details>

### 4. Um imposto de 18% é cobrado "por dentro", sobre o preço que já o contém. O produto vale 100 sem ele. Qual o preço?

<details>
<summary>Resposta do exercício 4</summary>

100 ÷ 0,82 = **121,95**. O imposto é 21,95: 18% do preço final e **21,95%** do valor original. A alíquota é ilustrativa.

</details>

### 5. Uma lei publicada em 10/11/2026 aumenta um imposto sem exceção. Quando pode ser cobrado?

<details>
<summary>Resposta do exercício 5</summary>

O ano seguinte começa em 1º de janeiro, mas faltam os 90 dias, que terminam em 8 de fevereiro de 2027. Vale a trava que acaba **por último**: só depois de **8 de fevereiro**.

</details>

### 6. Uma obra de 300.000 valorizou 30 casas. A de Ana ganhou 8.000 de valor. A prefeitura divide por igual e cobra 10.000. Pode?

<details>
<summary>Resposta do exercício 6</summary>

Não. Há dois limites, diz o Caderno: o total não passa do custo da obra, e cada um não paga mais que a própria valorização. O teto de Ana é **8.000**.

</details>

### 7. A União arrecada 1.000 milhões de imposto de renda e IPI. Quanto vai para o fundo dos municípios?

<details>
<summary>Resposta do exercício 7</summary>

25,5%: **255 milhões**.

</details>

### 8. Pedi uma informação em 2 de março. Até quando espero?

<details>
<summary>Resposta do exercício 8</summary>

Em dias corridos: 20 dias, até **22 de março**. Com prorrogação justificada, até **1º de abril**.

</details>

### 9. Melhore o pedido: "quero saber tudo sobre a saúde"

<details>
<summary>Resposta do exercício 9</summary>

"Quantas consultas foram feitas por mês em 2026 em cada posto, e quantas pessoas esperavam em dezembro?" Tem **o quê, onde e quando**.

</details>

### 10. Melhore o objetivo: "conscientizar a comunidade sobre impostos"

<details>
<summary>Resposta do exercício 10</summary>

"Até 30 de junho, 20 pessoas terão achado um gasto no portal, e dez terão enviado um pedido de informação." Tem prazo, número e prova.

</details>

## Para fazer hoje
- [ ] Achei no portal da minha cidade um gasto e dividi por pessoa.
- [ ] Escrevi uma pergunta que se responde com uma tabela.

# Quando o sistema erra com alguém

A carta dizia que o Fausto devia R$ 2.400. Ele tinha recebido ajuda por seis meses, sem renda, depois da cheia. "O sistema cruzou os dados", explicou a moça do balcão. Ele perguntou que dados. Ela virou a tela para ele: havia um número vermelho e nenhum lugar para clicar.

**Para quem é.** Quem faz sistemas que decidem sobre pessoas, e quem recebe a carta. Leia antes [Direitos antes do cadastro](/disciplinas/sistemas-de-informacao-e-sociedade/direitos-antes-do-cadastro). **Para ir mais fundo:** revisar um modelo antes de usar, em [Antes de pôr no ar](/disciplinas/inteligencia-artificial-para-devs/antes-de-por-no-ar); e contraste e leitor de tela, em [Se só funciona para você, não funciona](/disciplinas/interface-humano-computador/se-so-funciona-para-voce-nao-funciona).

## A ideia central: quem decide precisa poder ser contestado
Todo sistema erra. A pergunta é o que acontece **depois**. Uma decisão sobre alguém precisa de cinco coisas:

1. o **motivo**, em palavras comuns;
2. os **dados** usados, com data e origem;
3. um **caminho** para contestar, com prazo;
4. uma **pessoa** com poder de mudar;
5. o que vale **enquanto** se discute.

Falta uma, e o erro vira castigo.

## Exemplo completo: a média que inventou uma dívida
O Fausto, a regra e os valores são inventados. A regra: R$ 400 em cada mês com renda abaixo de R$ 800. O Fausto trabalhou de janeiro a junho, por R$ 3.000, e parou. Recebeu ajuda de julho a dezembro. O programa só tinha a renda **do ano** e dividiu por doze:

```js
const renda = [3000, 3000, 3000, 3000, 3000, 3000, 0, 0, 0, 0, 0, 0];
const recebeu = [0, 0, 0, 0, 0, 0, 400, 400, 400, 400, 400, 400];
const LIMITE = 800;
const divida = (rendaDoMes) => recebeu.reduce((s, v, mes) => s + (rendaDoMes[mes] < LIMITE ? 0 : v), 0);
const media = renda.reduce((s, x) => s + x, 0) / 12;
console.log('renda média:', media);
console.log('dívida pela média      :', divida(renda.map(() => media)));
console.log('dívida mês a mês       :', divida(renda));
```
```tela
renda média: 1500
dívida pela média      : 2400
dívida mês a mês       : 0
```

O Fausto não deve nada. A conta estava certa, e a pergunta, errada: a regra falava do **mês**, e o programa respondeu sobre o ano. Nenhum teste de soma acharia isso. Só um caso de verdade, lido ao lado da regra.

Cuidado com este código: se faltar a renda de um mês, ele conta o mês como dívida ou como renda zero, conforme o jeito de faltar (`undefined` ou `null`). Mês sem dado não é nem uma coisa nem outra. Confira se os doze existem antes de calcular.

Agora, a decisão com as cinco coisas. Repare no que ela **recusa** fazer:

```js
function decidir({ valor, dadosPorMes }) {
  const comum = {
    dados: dadosPorMes ? 'renda por mês, do fisco, de janeiro a dezembro' : 'renda do ano, do fisco',
    contestar: 'no balcão, por telefone ou por carta, em 60 dias',
    quemPodeMudar: 'a equipe de revisão', enquantoIsso: 'nada é cobrado',
  };
  if (!dadosPorMes) return { situacao: 'em análise por uma pessoa', motivo: 'só temos a renda do ano, e a regra é por mês', ...comum };
  if (valor === 0) return { situacao: 'sem dívida', motivo: 'a renda ficou abaixo do limite em cada mês pago', ...comum };
  return { situacao: 'proposta de cobrança', motivo: `a renda não ficou abaixo do limite em meses que somam R$ ${valor}`, ...comum };
}
console.log(decidir({ valor: 2400, dadosPorMes: false }));
console.log(decidir({ valor: 800, dadosPorMes: true }));
```
```tela
{
  situacao: 'em análise por uma pessoa',
  motivo: 'só temos a renda do ano, e a regra é por mês',
  dados: 'renda do ano, do fisco',
  contestar: 'no balcão, por telefone ou por carta, em 60 dias',
  quemPodeMudar: 'a equipe de revisão',
  enquantoIsso: 'nada é cobrado'
}
{
  situacao: 'proposta de cobrança',
  motivo: 'a renda não ficou abaixo do limite em meses que somam R$ 800',
  dados: 'renda por mês, do fisco, de janeiro a dezembro',
  contestar: 'no balcão, por telefone ou por carta, em 60 dias',
  quemPodeMudar: 'a equipe de revisão',
  enquantoIsso: 'nada é cobrado'
}
```

Sem o dado certo, o programa **não decide**. Os 60 dias são uma escolha do exemplo.

## O que a lei daqui oferece
- A [Constituição](https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-publicacaooriginal-1-pl.html) põe a dignidade da pessoa entre os fundamentos do país. Ela garante a todos igualdade perante a lei. Reconhece aos povos indígenas suas línguas, costumes e os **direitos originários**, anteriores a ela, sobre as terras que tradicionalmente ocupam. E diz que o ambiente equilibrado é de todos, inclusive de quem ainda vai nascer.
- A [lei de proteção de dados](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html) deixa a pessoa confirmar, ver e **corrigir** os seus dados. No artigo 20, ela pode pedir a revisão de decisões tomadas só por programa que afetem os seus interesses, e que expliquem os critérios usados, respeitado o segredo do negócio.
- A [lei de inclusão](https://www2.camara.leg.br/legin/fed/lei/2015/lei-13146-6-julho-2015-781174-publicacaooriginal-147468-pl.html) torna obrigatória a acessibilidade nos sites de empresas com sede ou representação no país e nos de órgãos do governo. Uma carta em imagem, que o leitor de tela não lê, impede, na prática, a pessoa de se defender.

Quando a justiça do país não resolve, há instâncias de fora. O caso de [Maria da Penha](https://pt.wikipedia.org/wiki/Lei_Maria_da_Penha) foi à Comissão Interamericana de Direitos Humanos, que apontou, em 2001, a omissão do Brasil diante da violência que ela sofreu. A lei com o nome dela veio em 2006. Contestar um caso melhorou a regra de todos.

Isto é estudo, e não consulta jurídica. Num caso real, procure a Defensoria Pública ou um advogado.

## Passo a passo: publicar uma decisão automática
1. Escreva a regra em português e mostre a quem a criou.
2. Confira se o dado responde à **mesma** pergunta da regra.
3. Teste com casos tortos: renda irregular, nome trocado, mudança de casa.
4. Escreva o motivo que a pessoa vai ler.
5. Crie o caminho para contestar, sem exigir internet.
6. Dê a alguém o poder de corrigir, e tempo para isso.
7. Conte quantas contestações foram aceitas. Se forem muitas, **pare o sistema**.

## Para fazer hoje
- [ ] Ache uma decisão automática que já afetou você. Dava para saber o motivo? Dava para contestar?

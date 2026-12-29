# O formulário pergunta quem você é

O cadastro tinha o campo "cor". Um voluntário, com pressa, preencheu olhando para a pessoa. A moça leu na tela e perguntou, sem levantar a voz: "quem respondeu isso?". O Caio apagou o campo. A Nair pediu para conversar antes: apagar também é uma escolha.

**Para quem é.** Quem desenha formulários, tabelas ou pesquisas com gente dentro. Leia antes [O caderno, o rádio e o computador](/disciplinas/sistemas-de-informacao-e-sociedade/o-caderno-o-radio-e-o-computador). **Para ir mais fundo:** o que proteger e por quê, em [O que vale a pena proteger](/disciplinas/seguranca-da-informacao/o-que-vale-a-pena-proteger).

## A ideia central: identidade se declara, não se adivinha
No Brasil, o Censo trabalha com cinco opções de **cor ou raça**, e quem responde é a pessoa, ou alguém da casa: branca, preta, parda, amarela, indígena. "Parda" é para quem se vê com mistura de origens; "amarela", para quem tem origem no leste da Ásia, como o Japão. Em 2022, [45,3% se declararam pardas, 43,5% brancas, 10,2% pretas e 0,4% amarelas](https://www.gov.br/secom/pt-br/acompanhe-a-secom/noticias/2023/12/pardos-sao-maioria-da-populacao-brasileira-pela-primeira-vez-indica-ibge).

"Raça", aqui, não é uma divisão da biologia. É uma marca **social**: diz como alguém se vê e como costuma ser tratado. Por isso faz sentido perguntar, e não faz sentido um voluntário decidir pela aparência.

O jeito de perguntar também muda quem aparece. Em localidades indígenas, quem não marcava "indígena" ouvia uma [segunda pergunta: "você se considera indígena?"](https://agenciagov.ebc.com.br/noticias/202308/brasil-tem-1-7-milhao-de-indigenas-e-mais-da-metade-deles-vive-na-amazonia-legal). Mais de um quarto dos indígenas do país foi contado por ela. Somando as duas, são 0,8% da população.

| Desenho ruim | Por quê | Desenho melhor |
|---|---|---|
| o atendente preenche | troca a pessoa por um palpite | a própria pessoa responde |
| lista com "outros" | diz a alguém que não coube | as opções do Censo, para comparar |
| sem opção de não responder | força resposta falsa | "prefiro não responder", separada de "não perguntado" |
| campo ao lado do telefone | qualquer um que abre vê | guardado à parte, sem nome |
| sem dizer para quê | gera desconfiança, com razão | uma frase: "para saber se o aviso chega igual a todos" |

O mesmo vale para o **nome**. O [nome social](https://pt.wikipedia.org/wiki/Nome_social) é aquele pelo qual a pessoa se identifica e quer ser chamada, usado sobretudo por pessoas trans e travestis. Num aviso de madrugada, chamar pelo nome certo faz a porta abrir.

## Um povo de muitos povos
As opções do formulário resumem uma história longa. Antes de 1500, viviam aqui muitos povos, com línguas e modos de vida próprios. Não eram "um" povo e não ficaram no passado: em 2022, [1,7 milhão de pessoas foram contadas como indígenas, em 86,7% dos municípios, e a maioria mora fora de terras indígenas](https://agenciagov.ebc.com.br/noticias/202308/brasil-tem-1-7-milhao-de-indigenas-e-mais-da-metade-deles-vive-na-amazonia-legal). "Índio" juntou todos numa palavra só. Prefira "indígena" e, quando souber, o nome do povo.

Depois chegaram os portugueses, que tomaram terras e escravizaram indígenas. Milhões de africanos, também de muitos povos, foram trazidos à força e escravizados. Mais tarde veio gente da Europa, da Ásia e do Oriente Médio. Houve mistura, e boa parte dela sob violência, inclusive contra mulheres indígenas e negras. Contar só a parte bonita deixa sem explicação o que [O que os números contam e escondem](/disciplinas/sistemas-de-informacao-e-sociedade/o-que-os-numeros-contam-e-escondem) mostra em números.

**Cultura** também não é enfeite de sistema. Se a comunidade ribeirinha chama o ponto de encontro de "Porto das Canoas", e o mapa oficial diz "Setor 4", o aviso com "Setor 4" não chega.

## Exemplo completo: saber sem expor
A Nair quer saber se o aviso chega igual a todos. Aqui, uma pessoa respondeu por casa, e os números são inventados. Ela não precisa saber a resposta de quem mora **na casa 12**. Então o sistema **publica** só totais, e esconde grupos pequenos:

```js
const respostas = { parda: 41, branca: 28, preta: 17, indígena: 3, amarela: 0, 'preferiu não responder': 6 };
const MINIMO = 5;
const publicar = (t) => Object.fromEntries(Object.entries(t).map(([k, n]) => [k, n > 0 && n < MINIMO ? 'menos de 5' : n]));
console.log(publicar(respostas));
```
```tela
{
  parda: 41,
  branca: 28,
  preta: 17,
  'indígena': 'menos de 5',
  amarela: 0,
  'preferiu não responder': 6
}
```

Parece resolvido. Mas alguém publica também o total:

```js
const total = Object.values(respostas).reduce((s, n) => s + n, 0);
const visiveis = Object.values(publicar(respostas)).filter((n) => typeof n === 'number');
console.log('total publicado:', total, '; escondido:', total - visiveis.reduce((s, n) => s + n, 0));
```
```tela
total publicado: 95 ; escondido: 3
```

A conta devolve o 3. **Esconder uma célula só não esconde nada** quando o total está ao lado. Esconda uma segunda célula **que não seja pequena**, ou não publique total nenhum. Um total arredondado, como "perto de 100", ainda deixa pista: menos os 92 à vista, sobra pouca gente. Juntar grupos ajuda quando o grupo novo fica grande, mas a tabela deixa de dizer quantos são de cada um; se juntar, escreva quem está ali dentro. E veja o que sobrou à mostra: "amarela: 0" também conta algo sobre as casas do bairro.

## O campo pode proteger e pode ferir
Origem racial ou étnica, religião, opinião política, saúde, vida sexual e biometria estão entre os [dados sensíveis na lei brasileira de proteção de dados](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html), com regras mais apertadas. A razão está na história: a mesma lista que ajuda a corrigir uma injustiça ajuda a cometê-la.

Perguntar tem um risco. **Não perguntar** tem outro: a diferença continua lá, e ninguém consegue mostrar. A saída não é "sempre" nem "nunca". É perguntar com motivo, guardar à parte e apagar depois do uso.

## Passo a passo: antes de criar um campo sobre alguém
1. Escreva para que serve e quem vai usar.
2. Dá para fazer sem ele? Então faça sem.
3. Deixe a própria pessoa responder, com "prefiro não responder".
4. Use categorias conhecidas, para poder comparar.
5. Guarde longe do nome e do contato.
6. Defina quem vê, o mínimo para publicar e a data de apagar.
7. Mostre a primeira versão a quem vai preencher.

## Para fazer hoje
- [ ] Abra um formulário seu e escreva, ao lado de cada campo sobre a pessoa, para que ele serve. Risque o que ficou sem resposta.

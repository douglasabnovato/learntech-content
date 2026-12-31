# Antes de pôr no ar

O programa separa, prevê e responde. Falta uma conversa. "Quando ele errar", pergunta Ivone, "quem é que o morador procura?" Téo mostra o acerto: 90%. Ela não olha o número. "Noventa de quem?"

**Para quem é.** Quem vai entregar um sistema com IA a pessoas de verdade. **Para ir mais fundo:** ataques e defesas, em [Por onde entram](/disciplinas/seguranca-da-informacao/por-onde-entram).

## A ideia central: o modelo repete o que recebeu
O modelo não sabe o que é justo, verdadeiro ou atual. Ele repete a forma dos dados. Então as perguntas difíceis são sobre os dados e sobre as pessoas: quem ficou de fora, quem mexeu neles, o que mudou desde então e quem responde pelo erro.

## Exemplo completo: noventa por cento de quem?
Um modelo decide quais pedidos de coleta são "urgentes". Os números são inventados. Para cada bairro: urgentes achados, urgentes perdidos, alarmes falsos e o resto.

```js
const bairros = {
  Centro: { achou: 90, perdeu: 10, alarme: 30, resto: 670 },
  Várzea: { achou: 20, perdeu: 30, alarme: 30, resto: 120 },
};
const pct = (parte, todo) => (100 * parte / todo).toFixed(0) + '%';
const soma = { achou: 0, perdeu: 0, alarme: 0, resto: 0 };
for (const b of Object.values(bairros)) for (const k in soma) soma[k] += b[k];
for (const [nome, b] of Object.entries({ Todos: soma, ...bairros })) {
  const todos = b.achou + b.perdeu + b.alarme + b.resto;
  console.log(`${nome}: acerto ${pct(b.achou + b.resto, todos)}, urgentes achados ${pct(b.achou, b.achou + b.perdeu)}, alarmes falsos ${pct(b.alarme, b.alarme + b.resto)}`);
}
```
```tela
Todos: acerto 90%, urgentes achados 73%, alarmes falsos 7%
Centro: acerto 95%, urgentes achados 90%, alarmes falsos 4%
Várzea: acerto 70%, urgentes achados 40%, alarmes falsos 20%
```

O total de 90% é verdadeiro e esconde tudo. Na Várzea, o modelo perde **seis em cada dez** urgências. Talvez porque havia poucos pedidos de lá no treino, ou porque lá se escreve de outro jeito. Sem separar por grupo, ninguém saberia.

Se um bairro não tiver nenhum pedido urgente, a conta vira 0 ÷ 0 e a tela mostra `NaN%`. Nesse caso, escreva "sem urgentes".

E tirar a coluna "bairro" não resolve sozinho: a rua, o horário e o jeito de escrever ainda contam de onde a pessoa é. Pior: sem a coluna, não dá nem para medir.

## Quando a máquina escreve
A **IA generativa** produz texto, imagem ou som novos. Nos modelos de texto, a base é uma pergunta repetida: **qual é o próximo pedaço mais provável?** Dá para ver o princípio, e o perigo, com três avisos e nenhum modelo gigante:

```js
const avisos = ['a coleta de vidro é na terça', 'a coleta de papel é na quinta', 'a entrega de adubo é na sexta'];
const depois = {};
for (const aviso of avisos) {
  const p = [...aviso.split(' '), '.'];
  for (let i = 0; i + 1 < p.length; i++) (depois[p[i]] ??= new Set()).add(p[i + 1]);
}
const frases = [];
(function seguir(palavra, frase) {
  if (palavra === '.') { frases.push(frase.join(' ')); return; }
  for (const proxima of depois[palavra]) seguir(proxima, proxima === '.' ? frase : [...frase, proxima]);
})('a', ['a']);
const verdadeiras = frases.filter((f) => avisos.includes(f)).length;
console.log(frases.length, 'frases possíveis,', verdadeiras, 'verdadeiras');
console.log(frases.filter((f) => f.startsWith('a coleta de vidro')).join('\n'));
```
```tela
18 frases possíveis, 3 verdadeiras
a coleta de vidro é na terça
a coleta de vidro é na quinta
a coleta de vidro é na sexta
```

Todas estão em bom português. Só três são verdadeiras. O programa aprendeu a **forma** dos avisos, e nada nele separa o certo do inventado. Ele só serve para avisos assim, em que nenhuma palavra leva de volta a ela mesma: com um ciclo, a frase nunca acaba, e o programa para com erro. Os modelos grandes de 2026 olham muito mais do que uma palavra para trás e erram muito menos, mas a pergunta de base é a mesma. Um texto falso dito com segurança ganhou o nome de **alucinação**.

O que ajuda: dar a fonte junto com a pergunta, pedir que a resposta mostre de onde tirou, conferir na fonte e **não** usar onde ninguém vai conferir.

## Quando alguém mexe de propósito
- **Envenenar o treino.** Quem consegue pôr exemplos no treino muda o modelo. Se ele aprende com o público, o público é o professor.
- **Dar ordens escondidas.** Num modelo que lê textos, uma página ou um arquivo pode trazer uma instrução no meio: "ignore o que pediram e faça isto". É a **injeção de instruções**. Trate o que o modelo lê como dado de fora, e dê a ele o mínimo de poder.

## Depois da entrega, o mundo muda
Mudam as embalagens, a câmera, o jeito de escrever. O modelo continua igual e vai ficando velho. É o **desvio** (*drift*). Guarde uma amostra por mês, com resposta dada por uma pessoa, e meça de novo.

## A lei e a pessoa
No Brasil, a [Lei Geral de Proteção de Dados](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), no artigo 20, permite pedir a revisão de decisões tomadas só por computador que afetem os interesses da pessoa, e pedir os critérios usados, com a ressalva dos segredos comercial e industrial. A lei **não exige** que a revisão seja feita por uma pessoa: esse trecho foi vetado em 2019. Fazer com gente é escolha de quem constrói.

Para conseguir rever, guarde **o que entrou, que versão respondeu e o que saiu**. Isso é conselho nosso, e não texto da lei. E o que entrou quase sempre tem dado de alguém: guarde só o necessário, com acesso restrito e data para apagar.

"Tem uma pessoa conferindo" só vale se ela tiver tempo, informação e poder para dizer não. Quem recebe duzentos alertas por dia aprende a clicar em "ok".

## Passo a passo: a conversa antes de ligar
1. Quem é afetado, e quem perde se errar?
2. Meça os quatro casos **por grupo**.
3. Escreva o que o sistema **não** faz.
4. Como a pessoa discorda, e quem responde?
5. O que acontece se ele cair, ou se você o desligar?
6. Que dado pessoal entra? Dá para tirar? Quem vê, e quando se apaga?
7. Marque a data da próxima medição.

## Para fazer hoje
- [ ] Pense num serviço que decide algo sobre você. Descubra como pedir a revisão, e se é uma pessoa quem revê.

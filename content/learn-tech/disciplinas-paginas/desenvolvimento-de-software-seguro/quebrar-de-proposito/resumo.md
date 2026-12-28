# Quebrar de propósito

O Rui testou o resumo dos recados com "oi", "bom dia" e "parabéns, mãe". Tudo certo. A sobrinha da Dalva, de seis anos, sentou no teclado e bateu com as duas mãos. A página quebrou em quatro segundos. Ela não sabia o que o programa esperava. Era essa a vantagem dela.

**Para quem é.** Quem já escreve testes do caminho feliz.

## A ideia central: teste o que nunca pode acontecer
O teste comum pergunta: "com esta entrada, sai aquela resposta?". O teste de segurança pergunta: "**existe** alguma entrada que faz acontecer o proibido?". Muda o que se escreve: em vez da resposta certa, uma **regra que vale sempre**.

| Jeito | O que faz | Acha bem | Não vê |
|---|---|---|---|
| ler o código (**estático**) | um programa procura formas suspeitas sem rodar | SQL colado, chave esquecida | regra de negócio errada |
| rodar e cutucar (**dinâmico**) | manda pedidos ao sistema no ar | configuração, cabeçalho, rota aberta | o que não alcançou |
| entrada ao acaso (***fuzzing***) | milhares de entradas tortas | travamento, corte no lugar errado | erro que não quebra regra nenhuma |
| pessoa contratada (**invasão autorizada**) | junta pequenas falhas num caminho | o que nenhuma ferramenta imagina | o que não coube no prazo |
| esgotar as possibilidades | visita **todos** os estados de um modelo | ordem estranha de acontecimentos | o que ficou fora do modelo |

Nenhum substitui os outros. E "não achamos nada" quer dizer isso mesmo: não achamos.

## Exemplo completo: a sobrinha em forma de programa
O site mostra os vinte primeiros caracteres do recado, já escapados. A regra que vale sempre: **todo `&` começa um código inteiro, e não sobra `<` nem `>`**.

```js
const TROCAS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapar = (t) => t.replace(/[&<>"']/g, (c) => TROCAS[c]);
const resumo = (t) => escapar(t).slice(0, 20);
const vale = (html) => /^(?:[^&<>]|&(?:amp|lt|gt|quot|#39);)*$/.test(html);

let semente = 7;
const sorteia = (n) => { semente = (Math.imul(semente, 1103515245) + 12345) & 0x7fffffff; return Math.floor((semente / 2147483648) * n); };
const LETRAS = [...'ab &<>"\'é'];
const torto = () => Array.from({ length: sorteia(25) }, () => LETRAS[sorteia(LETRAS.length)]).join('');

function cutucar(funcao, vezes) {
  let falhas = 0, menor = null;
  for (let i = 0; i < vezes; i++) {
    const t = torto();
    if (!vale(funcao(t))) { falhas++; if (menor === null || t.length < menor.length) menor = t; }
  }
  return { falhas, menor };
}
for (const t of ['oi', 'bom dia', 'parabéns, mãe']) console.log(t, '->', vale(resumo(t)));
const achado = cutucar(resumo, 2000);
console.log('falhas em 2000:', achado.falhas);
console.log('a menor:', achado.menor, '->', resumo(achado.menor));
```
```tela
oi -> true
bom dia -> true
parabéns, mãe -> true
falhas em 2000: 986
a menor: '&"" -> &#39;&amp;&quot;&quo
```

Os três testes educados passam. Os tortos mostram o defeito: o corte cai no **meio** de um código. O conserto é trocar a ordem, cortar primeiro e escapar depois:

```js
const resumoCerto = (t) => escapar([...t].slice(0, 20).join(''));
console.log('falhas em 2000:', cutucar(resumoCerto, 2000).falhas);
```
```tela
falhas em 2000: 0
```

Quatro detalhes fazem isso funcionar:

- a **semente** é fixa: a falha de hoje se repete amanhã. Se sortear a semente, anote-a no relatório;
- as **letras** foram escolhidas para incomodar. Sorteio puro quase nunca acertaria um `&`;
- o **sorteio** foi conferido. Com `*` no lugar de `Math.imul`, a conta passa do que o JavaScript guarda com exatidão, e a sequência começa a se repetir cedo;
- guardar a **menor** falha poupa horas. Ela vira um teste comum, para sempre.

## Quando a ordem é o problema
Há uma regra na rádio: **só vai ao ar o texto que a Dalva leu**. O ouvinte pode corrigir o recado enquanto espera. São quatro ações, e elas podem acontecer em qualquer ordem. Em vez de imaginar ordens, visitamos todas:

```js
const acoes = (regra) => ({
  'Dalva abre': (e) => ({ ...e, visto: e.texto, lidos: e.lidos.includes(e.texto) ? e.lidos : e.lidos + e.texto }),
  'Dalva aprova': (e) => (e.visto ? { ...e, ok: regra === 'versão' ? e.visto : 'sim' } : null),
  'ouvinte corrige': (e) => (e.texto === 'A' ? { ...e, texto: 'B', ok: regra === 'nada' ? e.ok : '' } : null),
  'vai ao ar': (e) => ((regra === 'versão' ? e.ok === e.texto : e.ok) ? { ...e, noAr: e.texto } : null),
});
function procurar(regra) {
  const inicio = { texto: 'A', visto: '', lidos: '', ok: '', noAr: '' };
  const vistos = new Set([JSON.stringify(inicio)]), fila = [[inicio, []]];
  while (fila.length) {
    const [estado, passos] = fila.shift();
    if (estado.noAr && !estado.lidos.includes(estado.noAr)) return 'QUEBRA: ' + passos.join(' > ');
    for (const [nome, acao] of Object.entries(acoes(regra))) {
      const novo = acao(estado);
      if (novo && !vistos.has(JSON.stringify(novo))) { vistos.add(JSON.stringify(novo)); fila.push([novo, [...passos, nome]]); }
    }
  }
  return `vale sempre (${vistos.size} estados)`;
}
for (const regra of ['nada', 'limpar', 'versão']) console.log(`${regra}: ${procurar(regra)}`);
```
```tela
nada: QUEBRA: Dalva abre > Dalva aprova > ouvinte corrige > vai ao ar
limpar: QUEBRA: Dalva abre > ouvinte corrige > Dalva aprova > vai ao ar
versão: vale sempre (19 estados)
```

A primeira versão deixava corrigir **depois** da aprovação. O conserto óbvio, limpar a aprovação a cada correção, ainda falha: a Dalva abre, o ouvinte corrige, e ela aprova o que **já não está lá**. Só a terceira vale sempre, neste modelo com uma correção: ela aprova uma **versão**, e só essa versão vai ao ar.

Quase ninguém escreveria um teste para o segundo caso. O programa o achou porque não escolhe ordens "prováveis". Essa família de técnicas chama-se **verificação de modelos**, e faz parte dos métodos formais. Ela garante o **modelo**. Se o código fizer outra coisa, a garantia não vai junto.

## Com licença
Cutucar sistema dos outros sem autorização pode ser crime, mesmo com boa intenção. Autorização boa é escrita: o quê, quando, por quem, até onde, e a quem avisar se algo cair. Nos seus, use uma cópia, sem dados de gente.

## Passo a passo: um teste que tenta quebrar
1. Escolha uma função que recebe texto de fora.
2. Escreva a regra que vale sempre, em uma frase. "Nunca trava" já é uma.
3. Monte um sorteio com as letras que incomodam.
4. Fixe a semente. Rode milhares de vezes.
5. Achou? Guarde a menor entrada como teste comum. Conserte e rode tudo de novo.
6. Para regras de **ordem**, liste estados e ações numa folha. Se couberem em dez linhas, visite todos.

## Para fazer hoje
- [ ] Escolha uma função sua e escreva a frase "não importa a entrada, nunca acontece…". Depois, tente desmentir com mil entradas.

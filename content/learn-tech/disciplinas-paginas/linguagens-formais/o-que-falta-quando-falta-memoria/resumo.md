# O que falta quando falta memória

Todo editor de código avisa: "este parêntese não foi fechado". Parece fácil como o campo de preço do capítulo 1. Não é. **Nenhuma** máquina daquele tipo consegue, com quantos estados você quiser. Este capítulo mostra por quê, e o que basta acrescentar.

**Antes de começar:** estados e tabela, do [capítulo 1](/disciplinas/linguagens-formais/a-maquina-que-le-uma-letra-por-vez). A pilha está em [Estrutura de Dados I, capítulo 7](/disciplinas/estrutura-de-dados-1/pilhas-e-filas).

## A ideia central: com poucas gavetas, duas coisas dividem a mesma
Suponha uma máquina que confere parênteses e tem 5 estados. Dê a ela só aberturas: nenhuma, `(`, `((`, `(((`, `((((`, `(((((`. São **6** situações para 5 estados. Duas delas param no mesmo. É o princípio de [Contar sem listar](/disciplinas/matematica-e-logica/contar-sem-listar): mais pombos que casas.

Digamos que `((` e `(((((` pararam juntas. Agora feche com `))`. Do mesmo estado, com as mesmas letras, a máquina chega ao mesmo fim. Ela aceita as duas ou recusa as duas. Mas `(())` está certo, e `((((())` não está. **Ela erra uma.**

Com mil estados, use mil aberturas a mais. O argumento não muda.

## O lema do bombeamento, sem mistério
A mesma ideia tem nome e virou um jogo:

1. O outro diz que existe uma máquina com *n* estados.
2. Você escolhe um texto da linguagem com *n* letras ou mais.
3. Ele mostra onde está o laço: um pedaço não vazio, nas primeiras *n* letras.
4. Você repete o pedaço. Se o texto sair da linguagem, a máquina não existe.

Para parênteses, escolha *n* aberturas e *n* fechamentos. O laço cai nas aberturas. Repita: sobram aberturas. Você ganhou.

Em uma linha: se L é regular, existe *n* tal que toda palavra de L com *n* letras ou mais se parte em x·y·z, com |xy| ≤ *n*, y ≠ ε, e x·yⁱ·z em L para todo i ≥ 0.

**Cuidado:** o jogo só serve para provar que **não** dá. Perder uma rodada não prova que dá.

## Exemplo completo: uma pilha resolve
Uma **pilha** guarda o que falta fechar. Só se mexe no topo.

```js
function fecha(texto) {                 // a máquina com pilha dos parênteses
  const par = { ')': '(', ']': '[', '}': '{' }, pilha = [];
  for (const [i, c] of [...texto].entries()) {
    if ('([{'.includes(c)) pilha.push({ c, i });
    else if (c in par && pilha.pop()?.c !== par[c]) return `erro na posição ${i}`;
  }
  return pilha.length ? `ficou aberto na posição ${pilha.at(-1).i}` : 'certo';
}
```

| Texto | Resposta |
|---|---|
| `f(a[1])` | certo |
| `(]` | erro na posição 1 |
| `((a)` | ficou aberto na posição 0 |

As posições contam a partir de zero. Guardar a posição junto com o símbolo não ajuda a decidir. Ajuda a **explicar**.

A [demonstração](/laboratorio/o-que-falta-quando-falta-memoria) põe seis textos em cinco estados, confere parênteses com a pilha à vista, aponta dois erros e repete um pedaço de `aaabbbccc`.

## O jogo também vale para a pilha
As linguagens que uma pilha alcança chamam-se **livres de contexto**. Elas também têm limite, e a prova é parecida.

Num texto longo, a árvore da gramática fica alta. Num caminho com mais andares do que nomes, algum **nome se repete**. O pedaço entre as duas vezes pode ser repetido, e ele põe texto **dos dois lados**. É o bombeamento com dois pedaços: há uma janela de no máximo *n* letras, e dentro dela dois pedaços, não os dois vazios, que se repetem **juntos**. Em uma linha: a palavra se parte em u·v·x·y·z, com |vxy| ≤ *n*, vy ≠ ε, e u·vⁱ·x·yⁱ·z na linguagem para todo i ≥ 0.

Jogue com `aaabbbccc` e janela de 3. Ela nunca pega `a` e `c` ao mesmo tempo. Repita os pedaços: no máximo dois tipos de letra crescem, e o terceiro fica para trás. Nenhuma pilha confere três quantidades iguais.

## Contas que não saem da família
| Conta com linguagens | Regulares | Livres de contexto |
|---|---|---|
| uma **ou** outra | continua | continua |
| uma **depois** da outra | continua | continua |
| repetir | continua | continua |
| ler ao contrário | continua | continua |
| as duas **ao mesmo tempo** | continua | **pode sair** |
| o contrário (tudo o que ela recusa) | continua | **pode sair** |
| ao mesmo tempo que uma **regular** | continua | continua |

Por que sai? "Tantos `a` quantos `b`, e depois qualquer número de `c`" usa uma pilha. "Qualquer número de `a`, e depois tantos `b` quantos `c`", também. As duas ao mesmo tempo dão a mesma quantidade dos três, como `aaabbbccc`, que nenhuma pilha confere.

O contrário sai pelo mesmo motivo. "As duas ao mesmo tempo" é o contrário de "ou uma falha, ou a outra falha". Se o contrário sempre continuasse na família, como o **ou** continua, "as duas ao mesmo tempo" também continuaria. E não continua.

A tabela também serve para **provar que não dá**. "Mesma quantidade de `a` e de `b`, em qualquer ordem" é regular? Exija também "todos os `a` antes dos `b`", que é regular. Se a primeira fosse, o resultado seria. Mas ele é `aaabbb`, que são parênteses com outro nome. Logo, não é.

## Então por que o meu editor usa expressão regular?
Porque as expressões das linguagens de hoje passaram do limite. `^(a*)b\1$` exige que os `a` de depois do `b` sejam iguais aos de antes, e nenhuma máquina finita faz isso. O `\1` guarda um pedaço do texto. O preço é a volta atrás do capítulo 2.

A regra prática continua boa: **se há coisas dentro de coisas, sem limite, expressão regular é a ferramenta errada.** HTML, JSON e código têm isso.

## Passo a passo: qual ferramenta?
1. Escreva um texto pequeno, um médio e um com três níveis de coisas dentro de coisas.
2. Existe um limite fixo de níveis? Uma máquina finita serve.
3. Não existe? Precisa de pilha, ou de funções que chamam a si mesmas.
4. Precisa comparar três quantidades, ou dois pedaços iguais? Uma pilha não basta: use um programa comum.
5. Procure se já existe um leitor pronto. Para HTML e JSON, existe.

## Para fazer hoje
Rode a função `fecha` num arquivo de código seu. Se ela acusar erro num arquivo certo, descubra por quê. Dica: parênteses dentro de textos entre aspas.

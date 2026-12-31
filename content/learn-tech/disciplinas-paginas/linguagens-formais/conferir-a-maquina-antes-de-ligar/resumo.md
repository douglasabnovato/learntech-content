# Conferir a máquina antes de ligar

Alguém entrega a descrição de um autômato, e o seu programa precisa rodá-la. Antes de rodar, é preciso saber se ela faz sentido. Conferir parece a parte menos interessante. É a que mais se repete fora da faculdade: quase todo programa lê uma configuração que alguém escreveu à mão.

**Antes de começar:** máquinas com e sem apostas, dos capítulos [1](/disciplinas/linguagens-formais/a-maquina-que-le-uma-letra-por-vez) e [2](/disciplinas/linguagens-formais/seguir-todos-os-caminhos).

## A ideia central: o erro de quem escreve não é o erro de quem usa
Se a tabela aponta para um estado que não existe, a máquina quebra no meio de uma palavra, longe da causa. Quem usa vê um defeito. Quem escreveu não vê nada.

**Validar** é ler a descrição inteira **antes** de rodar, e dizer tudo o que está errado, de uma vez, com o lugar.

## Exemplo completo: cinco erros em uma máquina

```js
const ruim = {
  alfabeto: ['0', '1'], estados: ['a', 'b'], inicial: 'a', finais: ['c'],
  passos: { a: { 0: ['a', 'b'], 1: ['a'] }, b: { 2: ['a'], 1: ['d'] } },
};
```

O validador lê a descrição inteira e junta tudo o que acha:

```js
function validar(a, comApostas = false) {
  const erros = [], existe = (e) => a.estados.includes(e);
  if (!existe(a.inicial)) erros.push(`o estado inicial "${a.inicial}" não existe`);
  for (const f of a.finais) if (!existe(f)) erros.push(`o estado final "${f}" não existe`);
  for (const [de, saidas] of Object.entries(a.passos)) {
    if (!existe(de)) erros.push(`há passo saindo de "${de}", que não existe`);
    for (const [letra, destinos] of Object.entries(saidas)) {
      if (!a.alfabeto.includes(letra)) erros.push(`"${de}" lê "${letra}", que não está no alfabeto`);
      for (const p of destinos) if (!existe(p)) erros.push(`"${de}" com "${letra}" vai para "${p}", que não existe`);
      if (!comApostas && destinos.length > 1) erros.push(`"${de}" com "${letra}" tem ${destinos.length} destinos`);
    }
  }
  if (!comApostas)
    for (const e of a.estados)
      for (const l of a.alfabeto) if (!a.passos[e]?.[l]) erros.push(`falta dizer para onde "${e}" vai com "${l}"`);
  return erros;
}
console.log(validar(ruim).join('\n'));
```

Ele responde:

```tela
o estado final "c" não existe
"a" com "0" tem 2 destinos
"b" com "1" vai para "d", que não existe
"b" lê "2", que não está no alfabeto
falta dizer para onde "b" vai com "0"
```

Repare no que cada linha traz: **onde** e **o quê**. "Autômato inválido" estaria certo, e não ajudaria ninguém.

Nem tudo é erro para todo tipo de máquina. Dois destinos e casa vazia são permitidos quando há apostas. Com essa opção, `validar(ruim, true)`, a lista cai para três. Por isso o validador pergunta **que tipo** de máquina você quis escrever.

## Certa na forma, errada no sentido
O validador garante que a máquina roda. Não garante que faz o que você queria. Para isso há outras perguntas, e todas têm resposta exata:

| Pergunta | Como responder |
|---|---|
| há estado que nunca é alcançado? | ande a partir do inicial e veja quem sobrou |
| ela aceita alguma coisa? | ache a menor palavra que chega a um final |
| duas máquinas fazem o mesmo? | ande com as duas e procure um par em que só uma aceita |
| dá para ter menos estados? | junte os que se comportam igual |

A terceira é a mais útil. A resposta não é só "não". É **a menor palavra em que elas discordam**: um teste pronto.

## Menos estados, a mesma linguagem
Esta máquina aceita textos com quantidade par de zeros, e tem estados demais:

| Estou em | leio 0 | leio 1 |
|---|---|---|
| **a** (inicial e final) | b | c |
| b | c | b |
| **c** (final) | b | a |
| z | z | a |

1. **Tire quem não é alcançado.** Ninguém leva ao z.
2. **Separe em dois grupos:** finais {a, c} e não finais {b}.
3. **Compare dentro do grupo.** Com `0`, a e c vão para b. Com `1`, os dois ficam entre os finais. Nada os separa.
4. **Junte.** Sobram dois estados, e a comparação com a máquina original não acha diferença.

Se no passo 3 algo separasse os dois, o grupo se dividiria, e você repetiria até ninguém mais se separar.

A [demonstração](/laboratorio/conferir-a-maquina-antes-de-ligar) acha os cinco erros um por um, procura a menor diferença entre duas máquinas, junta estados e encontra um beco.

## Passo a passo: validar qualquer configuração
1. Liste o que tem de existir e o que tem de ser único.
2. Confira toda referência: o nome citado foi declarado?
3. Procure o que falta, e não só o que sobra.
4. Junte todos os erros. Não pare no primeiro.
5. Em cada mensagem, diga onde e o quê.
6. Rode na hora de carregar, e nos testes automáticos.

## Para fazer hoje
Pegue um arquivo de configuração de um projeto seu. Escreva três coisas que, erradas, só apareceriam depois de o programa estar rodando.

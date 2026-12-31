# Um balcão na frente, uma caixa dentro da outra

Para emprestar um urso, o voluntário novo precisava abrir o cadastro, o estoque e a agenda, nesta ordem, e depois voltar ao estoque. Esqueceu a volta, e o urso ficou "na prateleira" por três semanas, na casa da Bia. No mesmo dia, chegou uma doação: uma caixa com brinquedos e, dentro dela, outras duas caixas. "Quantas peças vieram?", perguntou a Marta. O programa só sabia contar caixas.

**Para quem é.** Quem repete a mesma sequência de chamadas em vários lugares, ou tem coisas dentro de coisas. **Para ir mais fundo:** a função que chama a si mesma, em [Recursividade](/disciplinas/estrutura-de-dados-1/recursividade).

## A ideia central: esconder a quantidade
Os dois padrões deste capítulo simplificam a vida de quem usa, cada um a seu modo:

| Padrão | O que está atrás | O que quem usa vê |
|---|---|---|
| **fachada** (*facade*) | várias peças **diferentes** | uma porta com o pedido inteiro |
| **composto** (*composite*) | muitas peças **iguais na forma**, umas dentro das outras | uma peça ou mil, do mesmo jeito |

## Exemplo completo: um pedido, uma porta
```js
const estoque = { urso: 'prateleira' };
const cadastro = { bia: { nome: 'Bia', emDia: true }, rui: { nome: 'Rui', emDia: false } };
const agenda = [];

const recepcao = {
  emprestar(codigo, brinquedo, volta) {
    const pessoa = cadastro[codigo];
    if (!pessoa) return 'não achei o cadastro';
    if (!pessoa.emDia) return `${pessoa.nome} precisa devolver antes`;
    if (estoque[brinquedo] !== 'prateleira') return `${brinquedo} não está na prateleira`;
    agenda.push({ brinquedo, codigo, volta });
    estoque[brinquedo] = 'emprestado';
    return `${brinquedo} com ${pessoa.nome} até ${volta}`;
  },
};
console.log(recepcao.emprestar('rui', 'urso', 'sexta'));
console.log(recepcao.emprestar('bia', 'urso', 'sexta'));
console.log(recepcao.emprestar('bia', 'urso', 'sábado'));
console.log(agenda.length, 'na agenda; urso:', estoque.urso);
```
```tela
Rui precisa devolver antes
urso com Bia até sexta
urso não está na prateleira
1 na agenda; urso: emprestado
```

A ordem certa ficou escrita **uma vez**. O voluntário chama `emprestar`, e o urso não se perde mais.

A fachada não tranca as peças. O Davi ainda abre o estoque direto quando precisa consertar algo. Ela é o caminho comum, e não o único.

E tem um limite: ela **combina**, e não decide tudo. Se a recepção começar a calcular multa, sortear brinde e escrever carta, virou o programa inteiro com outro nome. A regra da multa mora com o empréstimo; a recepção só pergunta.

## Uma caixa dentro da outra
Na doação, há brinquedos soltos e caixas, e caixas têm brinquedos e caixas. O composto dá a todos **a mesma pergunta**:

```js
const brinquedo = (nome, pecas) => ({ nome, contar: () => pecas });
const caixa = (nome, ...dentro) => ({ nome, dentro, contar: () => dentro.reduce((s, x) => s + x.contar(), 0) });

const doacao = caixa('doação',
  brinquedo('urso', 1),
  caixa('jogos', brinquedo('dominó', 28), brinquedo('damas', 24)),
  caixa('vazia'));
console.log('peças na doação:', doacao.contar());

const listar = (x, recuo = '') => {
  console.log(recuo + x.nome, x.contar());
  for (const y of x.dentro ?? []) listar(y, recuo + '  ');
};
listar(doacao);
```
```tela
peças na doação: 53
doação 53
  urso 1
  jogos 52
    dominó 28
    damas 24
  vazia 0
```

Quem chama `contar` não pergunta "você é caixa ou brinquedo?". A caixa soma o que tem dentro; o brinquedo responde por si. A caixa vazia responde zero, sem caso especial.

Em Java, as duas classes seguem uma interface só:

> **Java não compilado aqui.**

```java
interface Parte { int contar(); }

record Brinquedo(String nome, int pecas) implements Parte {
    public int contar() { return pecas; }
}
record Caixa(String nome, List<Parte> dentro) implements Parte {
    public int contar() {
        return dentro.stream().mapToInt(Parte::contar).sum();
    }
}
```

## Onde fica o `guardar`?
Uma caixa aceita `guardar(x)`. Um urso, não. Há duas escolhas, e nenhuma é de graça:

- **Pôr `guardar` só na caixa.** Em Java, o erro aparece já ao compilar. Quem monta precisa saber que tem uma caixa na mão.
- **Pôr em todos**, e o brinquedo recusa. Quem monta trata todos igual, e o erro só aparece rodando.

Para quem só **lê** a árvore, tanto faz. Em geral, prefira a primeira: é melhor não oferecer um botão que sempre dá erro.

E um perigo: uma caixa dentro dela mesma. `contar` nunca terminaria. Quem guarda precisa recusar a própria caixa e qualquer caixa que já contenha o destino, em qualquer profundidade.

## Passo a passo: abrir um balcão
1. Ache a sequência de chamadas que se repete em três lugares.
2. Dê a ela o nome do **pedido** (`emprestar`), e não o da técnica.
3. Escreva os casos de recusa antes de mudar qualquer coisa.
4. Mude os três lugares, um por vez.
5. Deixe as peças acessíveis para quem precisa do caso raro.
6. Todo mês, olhe o tamanho do balcão. Regra nova dentro dele? Leve-a para a peça dona do assunto.
7. Há coisas dentro de coisas? Escreva a pergunta comum e responda nos dois tipos.

## Para fazer hoje
- [ ] Ache três chamadas que você sempre faz juntas. Escreva a função com o nome do pedido inteiro.

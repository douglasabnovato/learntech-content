# Procurar descendo

A lista em ordem é ótima para procurar. Mas, toda vez que chega uma caixa nova, é preciso empurrar as outras para abrir lugar. Com cem mil caixas, uma no começo empurra cem mil. Renan pergunta: dá para ter a busca rápida **e** a entrada rápida?

**Para quem é.** Quem entendeu a [busca que joga metade fora](/disciplinas/algoritmos-e-complexidade/jogar-metade-fora). **Para ir mais fundo:** a remoção passo a passo e a versão em C++, em [Árvores](/disciplinas/estrutura-de-dados-1/arvores).

## A ideia central: guardar a pergunta do meio
Na busca do capítulo 4, cada olhada decide: esquerda ou direita. E se essas decisões ficarem **gravadas**? A caixa do meio aponta para a do meio da esquerda e para a do meio da direita, e assim por diante. Isso é uma **árvore binária de busca**:

> Em todo nó, o que está à esquerda é menor, e o que está à direita é maior. Vale para **todos** os de cada lado, e não só para os filhos.

Para pôr uma caixa nova, basta descer até um lugar vazio. Ninguém é empurrado.

## Exemplo completo: o código das caixas
```js
function inserir(no, codigo) {
  if (no === null) return { codigo, esq: null, dir: null };
  if (codigo < no.codigo) no.esq = inserir(no.esq, codigo);
  else if (codigo > no.codigo) no.dir = inserir(no.dir, codigo);
  return no;
}
function procurar(no, codigo) {
  const caminho = [];
  while (no !== null) {
    caminho.push(no.codigo);
    if (codigo === no.codigo) return { achou: true, caminho };
    no = codigo < no.codigo ? no.esq : no.dir;
  }
  return { achou: false, caminho };
}
let raiz = null;
for (const c of [50, 20, 70, 10, 35, 60, 90, 40]) raiz = inserir(raiz, c);
console.log(procurar(raiz, 40));
console.log(procurar(raiz, 65));
```
```tela
{ achou: true, caminho: [ 50, 20, 35, 40 ] }
{ achou: false, caminho: [ 50, 70, 60 ] }
```

O desenho desta árvore:

```
            50
        /        \
      20          70
     /  \        /  \
   10    35    60    90
           \
            40
```

A busca do 65 parou no 60, à direita, onde não há nada. É exatamente o lugar em que o 65 entraria. **Procurar e inserir são a mesma descida.**

## Três jeitos de passar por todos
Passar por todos os nós é um **percurso**. O que muda é *quando* se cuida do nó: antes dos filhos, entre eles ou depois.

```js
function percorrer(no, quando, saida = []) {
  if (no === null) return saida;
  if (quando === 'antes') saida.push(no.codigo);
  percorrer(no.esq, quando, saida);
  if (quando === 'entre') saida.push(no.codigo);
  percorrer(no.dir, quando, saida);
  if (quando === 'depois') saida.push(no.codigo);
  return saida;
}
for (const quando of ['antes', 'entre', 'depois']) console.log(quando, percorrer(raiz, quando).join(' '));
```
```tela
antes 50 20 10 35 40 70 60 90
entre 10 20 35 40 50 60 70 90
depois 10 40 35 20 60 90 70 50
```

| Percurso | Nome | Bom para |
|---|---|---|
| antes | pré-ordem | copiar: quem lê e insere nessa ordem refaz a mesma árvore |
| entre | ordem simétrica | listar **em ordem** |
| depois | pós-ordem | somar pesos, apagar: os filhos antes do pai |

Todos passam uma vez por nó: são da ordem de n.

## A mesma lista, outra árvore
O custo da busca é a **altura**: quantos nós há no caminho mais comprido. E a altura depende da ordem de chegada:

```js
const altura = (no) => (no === null ? 0 : 1 + Math.max(altura(no.esq), altura(no.dir)));
const montar = (codigos) => codigos.reduce(inserir, null);
console.log(altura(montar([50, 20, 70, 10, 35, 60, 90, 40])));
console.log(altura(montar([10, 20, 35, 40, 50, 60, 70, 90])));
```
```tela
4
8
```

As mesmas oito caixas. Quando chegam já em ordem, cada uma entra à direita da anterior, e a árvore vira uma **fila**. Procurar volta a custar n.

> Isso não quer dizer que a árvore "não é melhor que uma lista bagunçada". Quer dizer que, no **pior caso**, ela não promete mais do que isso. Com códigos em ordem sorteada, a altura costuma ficar na casa de log n. Para prometer sempre, é preciso [impedir que ela entorte](/disciplinas/algoritmos-e-complexidade/a-arvore-que-nao-entorta).

## Tirar uma caixa
Três situações:

1. **Sem filhos:** tira, e pronto.
2. **Um filho:** ele sobe para o lugar do pai.
3. **Dois filhos:** no lugar dela entra a **menor da direita**. É a próxima em ordem, e por isso a regra continua valendo. Essa menor não tem filho à esquerda, e tirá-la de onde estava cai num dos dois casos fáceis.

Se sair o 20, quem ocupa o lugar é o 35, e o 40 sobe.

## Passo a passo: escolher onde guardar
1. Só procura pelo valor exato? Um `Map` resolve.
2. Precisa de "o próximo", "entre tal e tal" ou "em ordem"? Pense em lista ordenada ou árvore.
3. Os dados quase não mudam? Lista ordenada, com busca pela metade.
4. Entra e sai o tempo todo? Árvore que se equilibra, de uma biblioteca.
5. Já está num banco? Peça um índice a ele.
6. Teste com os dados chegando **em ordem**.

## Para fazer hoje
- [ ] Desenhe a árvore das idades da sua família, na ordem em que você lembrar das pessoas. Que altura deu?

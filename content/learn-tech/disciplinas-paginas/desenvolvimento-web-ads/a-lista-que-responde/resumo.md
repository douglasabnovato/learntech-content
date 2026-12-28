# A lista que responde

O mural tem avisos. A pessoa digita "guarda", e a lista encolhe a cada letra. Para isso, os dados moram num **vetor**, e a tela é só o retrato dele.

A linguagem, os eventos e o DOM estão em [JavaScript](/fundamentos-da-web/javascript). Conferir um formulário no navegador está em [Um formulário que reage](/disciplinas/desenvolvimento-web-if/um-formulario-que-reage).

## A ideia central: mude os dados, redesenhe a tela

1. O vetor guarda a verdade.
2. O evento muda o vetor, ou o que se procura.
3. Uma função desenha a lista de novo.

Quem lê a tela para saber os dados acaba com duas verdades.

| Quero | Muda o vetor original | Devolve outro |
|---|---|---|
| pôr no fim | `push` | `[...lista, novo]` |
| pôr no começo | `unshift` | `[novo, ...lista]` |
| tirar do fim ou do começo | `pop`, `shift` | `slice` |
| tirar do meio | `splice` | `filter` |
| ordenar | `sort` | `[...lista].sort()` |

Na dúvida, use a coluna da direita: a lista antiga continua lá, para comparar ou desfazer. Os avisos dentro das duas são os mesmos: para mudar um, copie-o também, como no exercício 3.

## Exemplo completo: procurar e mostrar
```js
const avisos = [
  { id: 1, nome: 'Guarda-chuva azul', lugar: 'Praça', dia: '2026-05-10', devolvido: false },
  { id: 2, nome: 'Chaves', lugar: 'Padaria', dia: '2026-05-12', devolvido: false },
  { id: 3, nome: 'Óculos de sol', lugar: 'Praça', dia: '2026-05-02', devolvido: true },
];
const simples = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
const procurar = (lista, texto) =>
  lista.filter((a) => simples(`${a.nome} ${a.lugar}`).includes(simples(texto)));
const maisNovos = (lista) => [...lista].sort((a, b) => b.dia.localeCompare(a.dia));

console.log(procurar(avisos, ' OCULOS ').map((a) => a.id));
console.log(maisNovos(procurar(avisos, 'praca')).map((a) => a.nome));
console.log(procurar(avisos, '').length, procurar(avisos, 'bola').length);
```
```tela
[ 3 ]
[ 'Guarda-chuva azul', 'Óculos de sol' ]
3 0
```

A pessoa digita sem acento, em maiúsculas, com espaço sobrando, e acha.

Desenhar, na página:

```js
function desenhar(lista) {
  const itens = lista.map((a) => {
    const li = document.createElement('li');
    const nome = document.createElement('h2');
    nome.textContent = a.nome;
    const onde = document.createElement('p');
    onde.textContent = `${a.lugar} · ${a.devolvido ? 'Devolvido' : 'Esperando o dono'}`;
    li.append(nome, onde);
    return li;
  });
  document.querySelector('#avisos').replaceChildren(...itens);
}
```

O `textContent` escreve **texto**. Se um aviso vier com `<b>` no nome, aparecem os sinais, e nada é executado. Com `innerHTML`, o texto de um estranho viraria parte da sua página.

## O que se digita é texto
O valor de um campo chega como texto, mesmo quando parece número:

```js
const [a, b] = ['2', '3'];
console.log(a + b, Number(a) + Number(b), a * b);
console.log(Number(''), Number('2 reais'), parseInt('2 reais', 10));
```
```tela
23 5 6
0 NaN 2
```

O `+` junta textos; o `*` converte sozinho. Converta você, logo na entrada, e recuse o vazio antes: ele vira 0.

## O vazio também se desenha

| Situação | Mostre |
|---|---|
| nenhum aviso no mural | "O mural está vazio. Achou algo? Avise aqui." |
| a busca não achou | "Nada com 'bola'. Tente uma palavra só." |
| achou | "2 avisos" |

## Passo a passo
1. Escreva três dados de exemplo, com acento e com um caso estranho.
2. Faça a função de busca, sem página, e teste.
3. Faça a função que desenha, com `textContent`.
4. Ligue o campo: a cada `input`, procurar e desenhar.
5. Escreva o texto do vazio.
6. Experimente com mil itens inventados.

## Para fazer hoje
- [ ] Escrevi uma busca que acha "óculos" quando se digita "OCULOS".

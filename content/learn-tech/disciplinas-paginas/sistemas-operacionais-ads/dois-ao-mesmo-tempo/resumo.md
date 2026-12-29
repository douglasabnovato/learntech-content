# Dois ao mesmo tempo

A associação tinha 10 cadeiras no estoque. Ana registrou a chegada de 5. No mesmo segundo, Beto registrou a saída de 3. O certo seria 12. O sistema mostra 7. Ninguém errou a conta.

**Para quem é.** Primeira leitura, para quem já escreveu um programa pequeno. Para ir mais fundo: [Um mais um deu um](/disciplinas/sistemas-operacionais/um-mais-um-deu-um), em que todas as ordens são testadas.

## A ideia central: ler, calcular e gravar são três passos
"Somar 5 ao estoque" parece uma coisa só. São três, e outra pessoa cabe no meio:

| Instante | Ana | Beto | Estoque |
|---|---|---|---|
| 1 | lê 10 | | 10 |
| 2 | | lê 10 | 10 |
| 3 | calcula 15 | calcula 7 | 10 |
| 4 | grava 15 | | 15 |
| 5 | | grava 7 | **7** |

A entrada de 5 cadeiras sumiu. Quando o resultado depende de quem chega primeiro, há uma **condição de corrida**. O trecho que não pode ser dividido é a **região crítica**.

## Exemplo completo: todas as ordens possíveis
Em vez de torcer para o defeito aparecer, listamos todos os encaixes. Cada pessoa tem três passos, na ordem.

```js
function encaixes(a, b) {
  if (!a.length || !b.length) return [[...a, ...b]];
  return [...encaixes(a.slice(1), b).map((r) => [a[0], ...r]), ...encaixes(a, b.slice(1)).map((r) => [b[0], ...r])];
}
const passos = (quem, mudanca) => [
  (m) => { m[quem] = m.estoque; },
  (m) => { m[quem] += mudanca; },
  (m) => { m.estoque = m[quem]; },
];
const contagem = {};
for (const ordem of encaixes(passos('ana', 5), passos('beto', -3))) {
  const m = { estoque: 10 };
  for (const passo of ordem) passo(m);
  contagem[m.estoque] = (contagem[m.estoque] ?? 0) + 1;
}
console.log(contagem);
```
```tela
{ '7': 9, '12': 2, '15': 9 }
```

São 20 encaixes, e só 2 dão 12: os que fazem um inteiro antes do outro. Isso não quer dizer que o defeito aparece em 90% das vezes. Na vida real, os três passos são rápidos, e os encaixes ruins são raros. **É o que torna o erro cruel:** passa em todos os testes e aparece no dia de movimento.

## A tranca
A solução é fazer dos três passos um só, do ponto de vista dos outros. Quem chega primeiro tranca; quem chega depois espera.

```js
const ana = [(m) => passos('ana', 5).forEach((p) => p(m))];
const beto = [(m) => passos('beto', -3).forEach((p) => p(m))];
const comTranca = encaixes(ana, beto).map((ordem) => { const m = { estoque: 10 }; ordem.forEach((p) => p(m)); return m.estoque; });
console.log(comTranca);
```
```tela
[ 12, 12 ]
```

Uma boa tranca cumpre quatro condições:
1. nunca há dois dentro;
2. não depende da velocidade nem do número de processadores;
3. quem está fora da região não atrapalha quem quer entrar;
4. ninguém espera para sempre.

## O semáforo conta vagas
A tranca tem uma vaga. O **semáforo** tem quantas você quiser. A sala tem 3 computadores e 5 alunos:

```js
let vagas = 3;
const espera = [];
const entrar = (nome) => { if (vagas > 0) { vagas--; return `${nome} entrou`; } espera.push(nome); return `${nome} espera`; };
const sair = (nome) => { const proximo = espera.shift(); if (!proximo) vagas++; return `${nome} saiu` + (proximo ? `, ${proximo} entrou` : ''); };
console.log(['Ana', 'Beto', 'Caio', 'Duda', 'Eva'].map(entrar).join('; '));
console.log(sair('Beto'));
console.log(sair('Ana'), '| vagas:', vagas);
```
```tela
Ana entrou; Beto entrou; Caio entrou; Duda espera; Eva espera
Beto saiu, Duda entrou
Ana saiu, Eva entrou | vagas: 0
```

| Nome nos livros | No Linux | Faz |
|---|---|---|
| *down* | `sem_wait` | tira uma vaga; se não há, espera |
| *up* | `sem_post` | devolve uma vaga; se alguém espera, acorda |

O **monitor** é a mesma ideia embutida na linguagem: em Java, `synchronized` tranca e destranca sozinho, até quando dá erro no meio.

## Uma tranca feita com uma pasta
Criar pasta é um passo só: ou você criou, ou ela já existia. Serve de tranca entre dois comandos:

```bash
pegar() { if mkdir trava 2>/dev/null; then echo "$1 pegou"; else echo "$1 espera"; fi; }
pegar Ana
pegar Beto
rmdir trava
pegar Beto
```
```tela
Ana pegou
Beto espera
Beto pegou
```

Perguntar "a pasta existe?" e **depois** criá-la não serviria: voltariam a ser dois passos.

## Cuidado com o que se lê por aí
Dois tropeços comuns, para não decorar trocado:
- **`sem_wait` tira; `sem_post` devolve.** Há apostila que inverte. O [manual](https://man7.org/linux/man-pages/man3/sem_wait.3.html) diz que `sem_wait` diminui o valor, e que quem encontra zero fica bloqueado.
- **Um só processador não protege.** Basta o sistema trocar de tarefa entre o ler e o gravar.

## Passo a passo: achar uma corrida
1. Que dado é escrito por mais de um?
2. Entre ler e gravar, cabe outro?
3. Junte os passos: um comando só do banco, uma operação indivisível ou uma tranca.
4. Deixe a tranca pelo menor tempo possível. Nada de esperar a rede com ela na mão.
5. Teste com muitos ao mesmo tempo, e force uma pausa entre ler e gravar.

## Para fazer hoje
- [ ] Achei no meu código um "ler, mudar, gravar" e escrevi quem cabe no meio.

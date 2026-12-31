# Do modelo ao projeto

O modelo do [capítulo 4](/disciplinas/modelagem-de-sistemas-em-uml/do-pedido-ao-modelo) ficou bonito, e a turma da horta aprovou. Falta uma pergunta que ninguém fez: quando alguém aperta "emprestar", **quem** confere o atraso? E quem confere o lote?

**Antes de começar:** o capítulo 4, e quem deve fazer cada conta, em [Modelagem de Sistemas, capítulo 6](/disciplinas/modelagem-de-sistemas/quem-faz-a-conta).

## A ideia central: a análise nomeia, o projeto distribui
Na análise, "o empréstimo segue a regra R3" bastava. No projeto, a regra precisa de **dono**: um objeto que tem o dado e responde pela conta.

| Regra | Dado de que precisa | Dono |
|---|---|---|
| R1, atraso | dia, prazo e o que já voltou | o **Empréstimo** diz se está atrasado; a **Casa** olha todos |
| R2, limite | a soma do pedido | a **Casa**, antes de existir empréstimo |
| R3, lote bom | estado, validade e quantidade | o **Lote** |
| R4, dobro | os itens | o **Empréstimo** |
| R5, lote novo | o que chegou | a **Casa** cria |

A classe Casa não estava na análise. Ninguém a citou, porque ela é o próprio lugar. Ela aparece no projeto porque alguém precisa receber o pedido e coordenar.

## Exemplo completo: emprestar, objeto por objeto
### 1. A sequência
| Ordem | De | Para | Mensagem |
|---|---|---|---|
| 1 | Página | Casa | `emprestar(socio, itens, hoje)` |
| 2 | Casa | cada Empréstimo do sócio | `atrasado(hoje)` |
| 3 | Casa | ela mesma | a soma vai de 1 a 3? |
| 4 | Casa | o Lote de cada item | `podeSair(quantos, hoje)` |
| 5 | Casa | o Lote de cada item | `retirar(quantos, hoje)` |
| 6 | Casa | Empréstimo | cria |
| 7 | Casa | Página | responde: o empréstimo, com `devidos` |

A [demonstração](/laboratorio/do-modelo-ao-projeto) segue essas mensagens uma a uma.

Repare: **pergunta a todos** os lotes antes de retirar de qualquer um. É o "nada foi baixado", do desvio 4b, virando ordem de mensagens. Falta um cuidado, que está no exercício 5: dois itens do mesmo lote precisam ser juntados antes. E cada quantidade tem de ser 1 ou mais.

### 2. As classes, agora completas
```classe
Casa
---
+ emprestimos: Emprestimo[]
+ lotes: Lote[]
---
+ emprestar(socio, itens, hoje): Emprestimo
+ devolver(emprestimo, variedade, quantos, vence): Lote
```

```classe
Emprestimo
---
+ socio: Socio
+ itens: Item[]
+ dia: int
- devolvidos: int
+ /devidos: int
+ /aberto: boolean
---
+ atrasado(hoje): boolean
+ receber(quantos)
```

```classe
Lote
---
+ variedade: String
- estado: String
- pacotes: int
- vence: int
---
+ testar(germinacao)
+ podeSair(quantos, hoje): boolean
+ retirar(quantos, hoje)
```

A barra em `/devidos` e em `/aberto` quer dizer: calculado, e não guardado.

O `-` quer dizer privado: ninguém de fora lê nem escreve ali. No programa, o estado e os pacotes do lote podem ser lidos por fora, mas só mudam por `testar` e `retirar`. Assim, a regra tem uma porta só.

Sócio e Item continuam como no capítulo 4. No programa, para caber, o sócio é só um nome.

E `devidos` não é guardado: é 2 vezes os pacotes levados, calculado. Um número guardado que se pode calcular é um número que um dia discorda.

### 3. O programa
As três classes têm menos de 50 linhas, e o programa inteiro está mais abaixo. O coração:

```js
emprestar(socio, itens, hoje) {
  if (this.emprestimos.some((e) => e.socio === socio && e.atrasado(hoje))) throw new Error('sócio com devolução atrasada');
  const total = itens.reduce((s, i) => s + i.quantos, 0);
  if (total < 1 || total > LIMITE) throw new Error('de 1 a 3 pacotes por vez');
  if (!itens.every((i) => i.lote.podeSair(i.quantos, hoje))) throw new Error('lote não pode sair');
  itens.forEach((i) => i.lote.retirar(i.quantos, hoje));
  const e = new Emprestimo(socio, itens, hoje);
  this.emprestimos.push(e); return e;
}
```

Compare com a sequência: é a mesma lista, na mesma ordem.

### 4. A história de Rute, rodada
| Dia | O que ela faz | O que a casa responde |
|---|---|---|
| 40 | leva 2 de feijão | deve 4 |
| 100 | pede 1 de milho, em teste | lote não pode sair |
| 100 | leva 1 de feijão | deve mais 2, 6 ao todo |
| 280 | pede 1 de feijão | leva: é o último dia do prazo |
| 281 | pede 1 de feijão | sócio com devolução atrasada |
| 281 | devolve os 4 do primeiro | nasce um lote em teste |
| 281 | pede 1 de feijão | leva |

O programa inteiro, para rodar em casa, com essa história no fim:

```js
const LIMITE = 3, PRAZO = 240, MINIMO = 60;
class Lote {
  #estado = 'em teste'; #pacotes; #vence;
  constructor(variedade, pacotes, vence) { this.variedade = variedade; this.#pacotes = pacotes; this.#vence = vence; }
  get estado() { return this.#estado; }
  get pacotes() { return this.#pacotes; }
  testar(germinacao) {
    if (this.#estado !== 'em teste') throw new Error('este lote já foi testado');
    this.#estado = germinacao >= MINIMO ? 'disponível' : 'reprovado';
  }
  podeSair(quantos, hoje) { return this.#estado === 'disponível' && hoje <= this.#vence && quantos <= this.#pacotes; }
  retirar(quantos, hoje) {
    if (!this.podeSair(quantos, hoje)) throw new Error('lote não pode sair');
    this.#pacotes -= quantos;
    if (this.#pacotes === 0) this.#estado = 'esgotado';
  }
}
class Emprestimo {
  #devolvidos = 0;
  constructor(socio, itens, dia) { this.socio = socio; this.itens = itens; this.dia = dia; }
  get devidos() { return 2 * this.itens.reduce((s, i) => s + i.quantos, 0); }
  get aberto() { return this.#devolvidos < this.devidos; }
  atrasado(hoje) { return this.aberto && hoje > this.dia + PRAZO; }
  receber(quantos) {
    if (quantos > this.devidos - this.#devolvidos) throw new Error('devolução maior que a dívida');
    this.#devolvidos += quantos;
  }
}
class Casa {
  emprestimos = []; lotes = [];
  emprestar(socio, itens, hoje) {
    if (this.emprestimos.some((e) => e.socio === socio && e.atrasado(hoje))) throw new Error('sócio com devolução atrasada');
    const total = itens.reduce((s, i) => s + i.quantos, 0);
    if (total < 1 || total > LIMITE) throw new Error('de 1 a 3 pacotes por vez');
    if (!itens.every((i) => i.lote.podeSair(i.quantos, hoje))) throw new Error('lote não pode sair');
    itens.forEach((i) => i.lote.retirar(i.quantos, hoje));
    const e = new Emprestimo(socio, itens, hoje);
    this.emprestimos.push(e); return e;
  }
  devolver(emprestimo, variedade, quantos, vence) {
    emprestimo.receber(quantos);
    const lote = new Lote(variedade, quantos, vence);
    this.lotes.push(lote); return lote;
  }
}

const casa = new Casa(), feijao = new Lote('feijão', 10, 900), milho = new Lote('milho', 4, 900);
feijao.testar(80);
const tenta = (dia, acao) => { try { console.log('dia', dia + ':', acao()); } catch (erro) { console.log('dia', dia + ':', erro.message); } };
const pede = (dia, lote, quantos) => tenta(dia, () => 'leva, e por este deve ' + casa.emprestar('Rute', [{ lote, quantos }], dia).devidos);
pede(40, feijao, 2);
pede(100, milho, 1);
pede(100, feijao, 1);
pede(280, feijao, 1);
pede(281, feijao, 1);
tenta(281, () => 'nasce um lote ' + casa.devolver(casa.emprestimos[0], 'feijão', 4, 1200).estado);
pede(281, feijao, 1);
console.log('sobram', feijao.pacotes, 'pacotes do primeiro lote');
```
```tela
dia 40: leva, e por este deve 4
dia 100: lote não pode sair
dia 100: leva, e por este deve 2
dia 280: leva, e por este deve 2
dia 281: sócio com devolução atrasada
dia 281: nasce um lote em teste
dia 281: leva, e por este deve 2
sobram 5 pacotes do primeiro lote
```

### 5. Cruzar tudo
Um programa pequeno compara os requisitos, os casos, as mensagens e as classes. O modelo tem também as sequências de Devolver e de Testar, que não estão aqui. Ele acusa:

```tela
R6 não aparece em nenhum caso de uso
Lote.descartar existe, e ninguém chama
```

**R6, o aviso.** Todos leram a regra, e ninguém desenhou quem avisa. Não há pessoa apertando botão: quem começa é o **relógio**. Na UML, o tempo pode ser um ator. Falta o caso "Avisar do prazo", e a peça `Aviso`, do [capítulo 2](/disciplinas/modelagem-de-sistemas-em-uml/trocar-sem-abrir). Ele é escrito no [capítulo 6](/disciplinas/modelagem-de-sistemas-em-uml/cinco-perguntas-antes-de-mexer).

**Descartar.** Uma versão do desenho trazia essa operação no lote, e ninguém a tinha pedido. Ou se apaga, ou se pergunta: "o que vocês fazem com o lote reprovado?". A turma respondeu: vira ração das galinhas, e querem anotar quanto. É uma regra nova.

Um achado era um esquecimento, e o outro, uma pergunta boa. O programa não sabe a diferença. Ele só garante que alguém olhe.

### 6. Onde cada parte mora
| Classe | Pacote | Máquina |
|---|---|---|
| Casa, Emprestimo | empréstimos | servidor, e o balcão, pela N1 |
| Lote | catálogo | servidor, e o balcão |
| Página | telas | navegador |

A exigência N1, funcionar sem internet, só aparece **aqui**. Nenhuma destas três classes mudou por ela. Mudou onde os arquivos ficam, e falta uma peça: a que anota no balcão e manda depois. Por isso o estudo termina no desenho de implantação, do [capítulo 3](/disciplinas/modelagem-de-sistemas-em-uml/onde-isso-roda).

## Passo a passo: do modelo ao projeto
1. Para cada regra, ache o dado, e dele o dono.
2. Desenhe a sequência do caso mais importante. Depois, a do pior desvio.
3. Leve cada mensagem para a classe que a recebe.
4. Marque o que é privado: tudo, menos o que alguém chama.
5. Programe na ordem da sequência.
6. Rode uma história com dias e nomes.
7. Cruze: requisito, caso, mensagem, classe, teste.
8. Leve os achados a quem pediu.

## Para fazer hoje
Escolha uma regra de um sistema seu. Quem é o dono dela no código? Há mais de um?

**Referência.** Conteúdo criado a partir do estudo da disciplina de Modelagem de Sistemas em UML do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.

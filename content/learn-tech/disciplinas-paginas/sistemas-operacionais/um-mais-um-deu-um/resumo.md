# Um mais um deu um

Duas linhas de execução somam 1 ao mesmo total, um milhão de vezes cada. O esperado é 2.000.000. Em três rodadas de um teste nosso, deu **1.845.537**, **1.277.549** e **1.010.021**. Nenhum erro na tela. Este capítulo explica o sumiço, e como evitá-lo.

**Primeira leitura:** [Dois ao mesmo tempo](/disciplinas/sistemas-operacionais-ads/dois-ao-mesmo-tempo). Aqui a corrida acontece de verdade, e entram os três fios, o `Atomics` e a fila entre quem produz e quem consome.

**Antes de começar:** a diferença entre processo e linha de execução, do [capítulo 1](/disciplinas/sistemas-operacionais/pedir-ao-dono-da-casa).

## A ideia central: uma linha de código são três passos
`total += 1` parece uma coisa só. São três: **ler** o total, **somar** à parte, **gravar** de volta. Entre um passo e outro, a outra linha pode entrar.

| Linha 1 | Linha 2 | Total |
|---|---|---|
| lê 0 | … | 0 |
| … | lê 0 | 0 |
| soma: 1 | … | 0 |
| … | soma: 1 | 0 |
| grava 1 | … | 1 |
| … | grava 1 | **1** |

Duas somas, resultado 1. Chama-se **condição de corrida**: o resultado depende de quem chega primeiro.

## Exemplo completo: todas as ordens possíveis
Testar algumas vezes não prova nada: a ordem ruim pode não aparecer. Um programa nosso tenta **todas**.

| \ | Ordens | Resultado certo |
|---|---|---|
| duas linhas | 20 | **2** |
| três linhas | 1.680 | **6** |

Das 20 ordens, só 2 estão certas: uma inteira e depois a outra. Na prática, os passos são tão rápidos que o acaso ajuda, e o defeito aparece "de vez em quando". É o pior tipo.

## A tranca
Antes de ler, **pegue a tranca**. Depois de gravar, **solte**. Quem chega e a encontra presa, espera. O trecho entre as duas é a **região crítica**.

Com a tranca, sobram 2 ordens, e as duas dão 2.

Três regras:

- **Todos** os que mexem no dado usam a **mesma** tranca. Um que esqueça estraga tudo.
- A região crítica é curta. Nada de esperar rede com a tranca na mão.
- Solte também quando der erro.

Para uma soma simples, o processador tem uma instrução que faz os três passos sem que ninguém escreva no meio. Em JavaScript, é o [`Atomics.add`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics/add). Com ele, as três rodadas deram 2.000.000.

A [demonstração](/laboratorio/um-mais-um-deu-um) segue uma ordem ruim, repete com a tranca, enche a fila de 3 lugares e mostra o aviso que chega tarde.

## Ler e gravar também correm
O defeito não precisa de duas linhas na mesma máquina:

> O estoque é 1. Dois pedidos leem "tem 1". Os dois vendem.

É a mesma tabela, com o banco no lugar da memória. A conferência e a mudança têm de ser **uma coisa só**:

```sql
UPDATE produto SET estoque = estoque - 1
WHERE id = 7 AND estoque > 0;
```

Se nenhuma linha mudou, não havia estoque.

## Produzir e consumir
Uma linha põe tarefas numa fila de 3 lugares; outra tira. Duas esperas são necessárias:

- a que põe espera quando a fila está **cheia**;
- a que tira espera quando está **vazia**.

O **semáforo** é um contador para isso: diminuir espera se estiver em zero; aumentar acorda alguém. Usam-se dois: lugares livres, começando em 3, e tarefas prontas, começando em 0. E uma tranca para a fila.

A ordem importa: primeiro o semáforo, depois a tranca. Ao contrário, quem espera por lugar segura a tranca, e ninguém consegue tirar nada.

## O monitor: a tranca que vem junto
Com semáforos, trocar duas linhas de lugar trava tudo. O **monitor** põe a tranca **dentro** do objeto: os dados são privados, e só um por vez entra nas funções dele. Quem usa não pega nem solta nada.

Para esperar, há filas com nome. A mesma fila de tarefas, em um trecho de um programa nosso. O `m` é o monitor, e `dentro` cuida da porta:

```js
    por: (x) => m.dentro(async () => {
      while (itens.length === lugares) await m.esperar('tem lugar');
      itens.push(x); m.avisar('tem tarefa');
      return itens.length;
    }),
    tirar: () => m.dentro(async () => {
      while (itens.length === 0) await m.esperar('tem tarefa');
      const x = itens.shift(); m.avisar('tem lugar');
      return x;
    }),
```

`esperar` faz duas coisas **juntas**: solta a porta e dorme. Se não soltasse, ninguém entraria para avisar.

Um aviso sem ninguém esperando **se perde**. No semáforo, não: o aumento fica contado. Por isso se confere a condição antes de dormir.

**Quem entra depois do aviso?** Há duas regras. Na de **Hoare**, o acordado entra na hora, e quem avisou espera. Na de **Mesa**, a do Python, do Java e do nosso programa, quem avisou segue, e o acordado volta para a fila da porta. O `while` serve às duas.

**O erro clássico,** na regra de Mesa: usar `if`. Enquanto o acordado está na fila, outro pode passar. Duas linhas tiram, e só uma tarefa chega:

| Ao acordar | A que chegou depois | A que dormia |
|---|---|---|
| confere **de novo** (`while`) | pão | continua esperando |
| segue direto (`if`) | pão | **nada!** |

A documentação do Python pede o [mesmo cuidado](https://docs.python.org/3/library/threading.html). Acordar é uma **dica**, e não uma promessa.

## Sem memória em comum: mensagens
Semáforo e monitor supõem que todos veem o mesmo dado. Entre processos separados, ou entre máquinas, troca-se **mensagem**: `enviar` e `receber`. Há escolhas a fazer:

- **para quem?** Direto a um processo, pelo nome; ou a uma **caixa postal**, de onde qualquer um de um grupo pode tirar;
- **e se não há nada?** Quem recebe **dorme** até chegar; ou volta na hora com "nada ainda", e vai fazer outra coisa.

A fila de 3 lugares fica assim, sem semáforo nenhum:

1. Quem consome envia 3 mensagens vazias a quem produz.
2. Quem produz só **envia** depois de receber uma vazia. Enche e devolve.
3. Quem consome recebe uma cheia, usa e devolve a vazia.

As vazias são os lugares. Nunca há mais de 3 cheias no caminho. Um programa nosso visitou todas as situações com 5 tarefas: **49**, e nenhuma travada.

Se a caixa não guarda nada, quem envia espera quem recebe: é um **encontro**. Mais simples, e um anda no passo do outro. Entre computadores, a mensagem pode se perder, e o assunto continua em [Deixe recado](/disciplinas/sistemas-distribuidos/deixe-recado).

## Passo a passo: caçar uma corrida
1. Liste os dados que mais de um pode mudar.
2. Para cada um, ache todos os pontos que leem e depois gravam.
3. Dá para não dividir? Dê uma cópia a cada um e junte no fim.
4. Se não dá, use operação única, transação ou tranca.
5. Escreva ao lado do dado qual tranca o protege.
6. Teste com pausas postas de propósito entre ler e gravar.

## Para fazer hoje
Na demonstração, siga a ordem ruim até o fim e diga em que passo a soma se perdeu. Depois ache no seu projeto um "ler, decidir, gravar".

# Cinco perguntas antes de mexer

A regra R6 ficou sem dono: avisar o sócio 15 dias antes do prazo. Alguém escreve uma classe que faz tudo, e ela funciona. Um mês depois, a turma quer o aviso também no mural da horta. Para acrescentar um mural, mexe-se na conta dos dias.

**Antes de começar:** o programa da casa, no [capítulo 5](/disciplinas/modelagem-de-sistemas-em-uml/do-modelo-ao-projeto), e o combinado `avisar`, no [capítulo 2](/disciplinas/modelagem-de-sistemas-em-uml/trocar-sem-abrir). Quem deve fazer cada conta é a pergunta do GRASP, em [De quem é esta tarefa](/disciplinas/padroes-de-projeto-em-java/de-quem-e-esta-tarefa).

## A ideia central: o que uma mudança obriga a abrir
**SOLID** é uma sigla para [cinco princípios](https://en.wikipedia.org/wiki/SOLID) de desenho de classes. Robert C. Martin os reuniu em 2000, e Michael Feathers deu o nome por volta de 2004. Cada letra vira uma pergunta:

| Letra | Princípio | A pergunta |
|---|---|---|
| **S** | responsabilidade única | por quantos motivos esta classe mudaria? |
| **O** | aberto e fechado | dá para acrescentar sem abrir o que já funciona? |
| **L** | substituição de Liskov | a filha serve em todo lugar onde a mãe serve? |
| **I** | interface separada | recebo só o que uso? |
| **D** | inversão de dependência | dependo do combinado, ou da peça? |

As cinco medem a mesma coisa: quando algo muda, **quanto se precisa abrir**.

## Exemplo completo: o aviso, antes e depois
O primeiro desenho era uma classe só. Aqui o sócio já é um objeto, com nome e telefone:

```js
rodar(casa, hoje) {
  for (const e of casa.emprestimos) {
    if (!e.aberto || e.dia + PRAZO - hoje !== ANTES) continue;
    const texto = `${e.socio.nome}, seu prazo termina no dia ${e.dia + PRAZO}.`;
    if (e.socio.telefone) this.enviados.push(texto);
    else this.fila.push(texto);
  }
}
```

### S · quantos motivos?
Três. A turma muda os 15 dias. Alguém melhora a frase. Chega um jeito novo de entregar. São três pessoas diferentes pedindo, e todas abrem o mesmo arquivo. Divida pelos **motivos**: `perto` escolhe, `escrever` faz a frase, e o aviso entrega.

"Uma responsabilidade" não é "uma função". `Lote` tem três operações e um motivo só: a regra do que pode sair.

### O · acrescentar sem abrir
O `if` do telefone é uma lista de jeitos escrita no meio da conta. O mural seria mais um `else if`. Depois da divisão, o mural é um objeto novo, com `avisar`, e só muda uma linha antiga: a da partida, que escolhe a peça.

Não dá para fechar tudo. Escolha onde a mudança **já apareceu**. Se nunca houve um segundo jeito de entregar, o `if` é mais simples.

### L · a filha serve?
A horta quer um pote de mostra, que nunca sai. Alguém escreve `LoteDeMostra extends Lote` e faz `retirar` dar erro. Parece seguro. Agora Ivo pede um pacote de feijão e um do pote:

1. a Casa pergunta aos dois, e `podeSair`, herdado da mãe, diz **sim**;
2. o feijão baixa um pacote;
3. o pote quebra.

O feijão perdeu um pacote, e não há empréstimo. O "nada foi baixado" valia para todo lote, e a filha o desmentiu. O conserto é não mexer em `retirar`, e responder a verdade em `podeSair`: **não**. A mãe já podia dizer não, e a Casa sabe o que fazer.

A regra, em português: a filha pode exigir **menos** e prometer **mais**. Nunca o contrário. O princípio leva o nome de Barbara Liskov, que [o apresentou em 1987](https://en.wikipedia.org/wiki/Liskov_substitution_principle). O teste do [capítulo 2](/disciplinas/modelagem-de-sistemas-em-uml/trocar-sem-abrir), que faz os mesmos pedidos a cada peça, é o jeito prático de conferir.

### I · só o que uso
A classe antiga recebia a **Casa** inteira. Com ela, o aviso poderia emprestar sementes. A nova recebe a lista de empréstimos, e mais nada. Para testar, basta uma lista.

### D · o combinado, e não a peça
Quem avisa do prazo não conhece mensagem, nem papel. Conhece `Aviso`, o combinado, e recebe a peça pronta:

```js
rodar(emprestimos, hoje) {
  return perto(emprestimos, hoje).map((e) => `${e.socio.nome}: ${this.aviso.avisar(e.socio, escrever(e))}`);
}
```

No desenho, as setas mostram a inversão. A regra não aponta para o detalhe. Os dois apontam para o combinado:

Na tabela, cada linha é uma seta do desenho:

| Quem | Faz o quê | Com quem |
|---|---|---|
| `AvisoDoPrazo` | usa | `Aviso`, o combinado |
| `Mensagem` | cumpre | `Aviso` |
| `Papel` | cumpre | `Aviso` |
| `Mural` | cumpre | `Aviso` |

Na UML, como `AvisoDoPrazo` guarda a peça, “usa” é uma linha contínua, com ponta aberta. Se só dependesse dela, seria a tracejada do capítulo 1. “Cumpre” é uma linha tracejada, com um triângulo vazio na ponta. As quatro apontam para o combinado.

### Rodando
Rute tem telefone e levou feijão no dia 40. Bia não tem, e levou no mesmo dia. O prazo das duas é o dia 280, e o aviso sai no **265**:

```tela
dia 264, mensagem: ninguém
dia 265, mensagem: Rute: entregue; Bia: na fila
dia 265, mural: Rute: na fila; Bia: na fila
```

A terceira linha usa a peça que chegou depois. No mural, "na fila" quer dizer: esperando alguém pregar o papel. Para avisar nos dois, a partida roda o aviso duas vezes, uma com cada peça. Um teste confere que a versão antiga e a nova avisam as mesmas pessoas. Com este caso no modelo, a R6 sai dos achados do capítulo 5.

## Quando a resposta é "deixe como está"
Cada divisão custa um nome, um arquivo e um salto a mais para quem lê.

| Sinal | O que fazer |
|---|---|
| a classe muda toda semana, por pedidos diferentes | divida |
| há um `if` por tipo, repetido em três lugares | uma peça para cada tipo |
| uma interface com uma peça só, sem nem uma falsa para o teste | apague a interface |
| 20 linhas que ninguém abre há um ano | não toque |

São conselhos para mudar com menos medo, e não uma lista de pontos a ganhar.

## Passo a passo: antes de dividir uma classe
1. Olhe as últimas mudanças dela. Quem pediu cada uma?
2. Escreva um teste do que ela faz hoje.
3. Separe **um** motivo. Rode o teste.
4. Se há peças trocáveis, escreva o combinado e o teste dele.
5. Passe a peça de fora para dentro, no construtor.
6. Leia de novo. Ficou mais fácil de explicar? Se não, volte.

## Para fazer hoje
Ache a classe que mais mudou no seu projeto. Escreva, ao lado de cada mudança, quem pediu.

**Referência.** Conteúdo criado a partir do estudo da disciplina de Modelagem de Sistemas em UML do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.

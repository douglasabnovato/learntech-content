# De quem é esta tarefa

"Onde eu ponho a conta do atraso?" O Davi tinha quatro classes abertas e a mesma pergunta de sempre. Pôs na tela, porque era a que estava na frente. Depois o recado de cobrança precisou da mesma conta, e ele copiou. Quando a Marta mudou a tolerância, só a tela ficou certa. Nenhum dos 23 padrões responde a essa pergunta. Há outros nove que respondem.

**Para quem é.** Quem sabe escrever classes e trava na hora de decidir onde vai cada coisa. **Para ir mais fundo:** separar o que muda por motivos diferentes, em [Do pedido ao desenho](/disciplinas/engenharia-de-software-ads/do-pedido-ao-desenho); objetos que dividem o trabalho, em Java, em [Objetos que trabalham juntos](/disciplinas/orientacao-a-objetos/objetos-que-trabalham-juntos).

## A ideia central: a tarefa vai para quem tem o que ela precisa
**GRASP** reúne nove princípios para [distribuir responsabilidades](https://en.wikipedia.org/wiki/GRASP_%28object-oriented_design%29) entre objetos, publicados por Craig Larman no livro *Applying UML and Patterns*. A sigla vem do inglês, *General Responsibility Assignment Software Patterns*. Os padrões GoF são desenhos prontos; estes são perguntas que se faz **antes** do desenho.

| Princípio | A pergunta | A resposta |
|---|---|---|
| **especialista** na informação | quem calcula isto? | quem já tem os dados |
| **criador** | quem dá o `new`? | quem contém, registra ou tem os dados iniciais |
| **controlador** | quem recebe o clique? | um objeto fora da tela, que coordena |
| **acoplamento fraco** | quantos eu preciso conhecer? | o mínimo |
| **coesão alta** | esta classe tem um assunto? | um só |
| **polimorfismo** | há um `if` por tipo? | cada tipo responde por si |
| **indireção** | os dois precisam se conhecer? | ponha alguém no meio |
| **variações protegidas** | o que vai mudar? | cerque com uma interface estável |
| **invenção pura** | ninguém serve? | crie uma classe só para isso |

Um aviso sobre o nome: em [Inteligência Computacional](/disciplinas/inteligencia-computacional/um-pouco-de-sorte-de-proposito), GRASP é outra coisa, um método de busca de soluções. A sigla é igual por acaso.

## Exemplo completo: quem sabe os dias de atraso?
```js
const TOLERANCIA = 1;
class Emprestimo {
  constructor(brinquedo, crianca, venceNoDia) { Object.assign(this, { brinquedo, crianca, venceNoDia }); }
  atraso(hoje) { return Math.max(0, hoje - this.venceNoDia - TOLERANCIA); }          // especialista
}
class Livro {
  #abertos = [];
  emprestar(brinquedo, crianca, hoje) {                                             // criador
    const novo = new Emprestimo(brinquedo, crianca, hoje + 7);
    this.#abertos.push(novo);
    return novo;
  }
  atrasados(hoje) { return this.#abertos.filter((e) => e.atraso(hoje) > 0); }
}
class Recepcao {                                                                   // controlador
  constructor(livro, mandar) { this.livro = livro; this.mandar = mandar; }
  cobrar(hoje) {
    const lista = this.livro.atrasados(hoje);
    for (const e of lista) this.mandar(e.crianca, `${e.brinquedo}: ${e.atraso(hoje)} dia(s) além da tolerância`);
    return lista.length;
  }
}
const livro = new Livro();
livro.emprestar('urso', 'Bia', 1);
livro.emprestar('pipa', 'Rui', 5);
const recepcao = new Recepcao(livro, (quem, texto) => console.log(`para ${quem} → ${texto}`));
for (const dia of [9, 10, 14]) console.log('dia', dia, '| recados:', recepcao.cobrar(dia));
```
```tela
dia 9 | recados: 0
para Bia → urso: 1 dia(s) além da tolerância
dia 10 | recados: 1
para Bia → urso: 5 dia(s) além da tolerância
para Rui → pipa: 1 dia(s) além da tolerância
dia 14 | recados: 2
```

Siga as perguntas:

- **Quem sabe o atraso?** O empréstimo tem a data. A conta fica nele, uma vez só. A tela e o recado perguntam.
- **Quem cria o empréstimo?** O livro, que guarda todos eles.
- **Quem recebe "cobrar"?** A recepção. Ela coordena e não calcula. Se tivesse a conta do atraso dentro, seria a tela de novo, com outro nome.
- **Quem manda o recado?** Nem o livro nem o empréstimo. O `mandar` chega de fora: é a indireção que protege o resto quando o meio mudar.

## Os dois que medem
Acoplamento fraco e coesão alta não dizem o que fazer. Eles servem para **comparar** duas escolhas.

O **acoplamento** mede de quantos outros uma classe depende. Dá para contar. Se `Emprestimo` mandasse o próprio recado, precisaria conhecer telefone, mensagem e horário. Uma troca de operadora mexeria no empréstimo.

A **coesão** mede se as partes tratam do mesmo assunto. O teste é tentar dizer o que a classe faz **sem usar "e"**. "Guarda os empréstimos" passa. "Guarda os empréstimos e formata recados e calcula o troco" são três classes.

Os dois puxam para lados diferentes. Uma classe única não depende de ninguém, e faz de tudo. Cinquenta classes minúsculas têm um assunto cada, e todas se conhecem. O bom desenho fica no meio, e varia com o projeto.

## Quando o especialista não serve
O empréstimo tem todos os dados para se gravar no banco. Pelo especialista, ele mesmo deveria se gravar. Só que assim ele passaria a conhecer o banco, e a coesão cairia.

É a hora da **invenção pura**: uma classe que não existe no mundo da brinquedoteca, como `GuardaEmprestimos`, criada só para esse trabalho. É por isso que quase todo sistema tem uma classe assim, com o nome de *repositório*.

As ligações com os outros capítulos aparecem aqui: o criador leva às [fábricas](/disciplinas/padroes-de-projeto-em-java/quem-cria-o-brinquedo); o controlador lembra a [fachada](/disciplinas/padroes-de-projeto-em-java/um-balcao-na-frente); a indireção está no [mediador](/disciplinas/padroes-de-projeto-em-java/um-de-cada-vez) e no procurador; e as variações protegidas são o motivo da [ponte](/disciplinas/padroes-de-projeto-em-java/separar-para-nao-multiplicar).

## Passo a passo: dar dono a uma tarefa
1. Escreva a tarefa com um verbo: "calcular o atraso".
2. Liste os dados de que ela precisa.
3. Quem já tem a maior parte? Esse é o candidato.
4. Com a tarefa, ele passaria a conhecer alguém novo? Conte.
5. Ainda dá para descrevê-lo sem "e"?
6. Se piorou nos dois, invente uma classe para a tarefa.
7. Escreva o motivo em uma linha, no código ou no pedido de mudança.

## Para fazer hoje
- [ ] Escolha uma conta que aparece em dois lugares do seu programa. Quem tem os dados dela?

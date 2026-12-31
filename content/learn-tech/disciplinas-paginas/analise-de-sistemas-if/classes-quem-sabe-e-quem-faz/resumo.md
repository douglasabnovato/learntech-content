# Classes: quem sabe e quem faz

Um jeito conhecido de achar classes é sublinhar os substantivos do texto. Funciona para começar, e engana logo depois. Neste capítulo, a lista de treze palavras vira três classes que rodam.

**Antes de começar:** use as regras do [capítulo 1](/disciplinas/analise-de-sistemas-if/a-pergunta-que-faltou). Uma **classe** é o molde, e cada **objeto** é uma peça feita com ele: a classe Encomenda, e a encomenda da padaria. No código deste capítulo, o nome que começa com `#` é **privado**: só a própria classe mexe nele.

## A ideia central: responsabilidade, e não substantivo
Uma classe boa responde a duas perguntas: **o que ela sabe?** e **o que ela faz com o que sabe?** Se só sabe guardar, talvez seja um dado de outra.

| Substantivo do texto | Destino | Por quê |
|---|---|---|
| encomenda | **classe** | tem regra própria: sinal, preço, situação |
| agenda | **classe** | é a única que sabe quais dias estão cheios |
| cliente | **classe** | existe antes e depois da encomenda |
| altura, largura, frase, cor | atributos da placa | sozinhos, não decidem nada |
| preço | calculado | sai das medidas e da tabela |
| saldo | calculado | preço menos o que foi pago |
| sinal | atributo da encomenda | é o valor recebido |
| recibo | saída | é um retrato da encomenda no papel |
| balcão, caderno | fora | são do lugar, e não do sistema |

"Agenda" quase escapou. Ninguém falou essa palavra na conversa: falaram "quatro por dia". **Uma regra sem dono é sinal de classe faltando.**

## Exemplo completo: o desenho
Num desenho de classes, cada classe é uma caixa com o nome em cima, o que ela sabe no meio e o que ela faz embaixo. As três da oficina sabem isto:

| Classe | O que sabe |
|---|---|
| **Cliente** | nome, telefone |
| **Encomenda** | placa, preço, entrega |
| **Agenda** | quantas vagas por dia |

E fazem isto:

**Cliente**

- `encomendar(placa)`: abre uma encomenda.
- `podeSerExcluido`: diz se não há nada em aberto.

**Encomenda**

- `sinalMinimo`: calcula o menor sinal aceito.
- `saldo`: calcula o que falta pagar.
- `confirmar(sinal)`: aceita o sinal e reserva a data, ou recusa.
- `concluir()`: marca a placa como pronta.
- `entregar(valor)`: recebe o resto e entrega.
- `cancelar()`: registra a desistência.

**Agenda**

- `reservar(hoje)`: acha o primeiro dia com vaga.
- `liberar(dia)`: devolve a vaga.

Os três sem parênteses são calculados na hora em que alguém pergunta.

Entre as caixas, uma linha com seta diz quem fala com quem, e quantos há de cada lado:

| De | Ligação | Para | Quantos |
|---|---|---|---|
| Cliente | faz | Encomenda | 1 cliente, 0 ou mais encomendas |
| Encomenda | reserva vaga | Agenda | o desenho não marca |

Leia a primeira ligação nos dois sentidos: um cliente faz nenhuma ou várias encomendas; uma encomenda é de um cliente só. O "nenhuma" importa. Ele diz que dá para cadastrar alguém que ainda não comprou.

O desenho tem ainda dois losangos, para quando uma coisa é **parte** de outra. O vazio (**agregação**): a parte existe sem o todo, como a pessoa e a equipe. O cheio (**composição**): a parte só faz sentido ali dentro, como a linha de um pedido. Na dúvida, pergunte: se eu apagar o todo, a parte ainda serve para alguém? Quando usar cada um está em [Modelagem de Sistemas, capítulo 4](/disciplinas/modelagem-de-sistemas/e-ou-esta-sendo).

## Do desenho ao código
O programa inteiro é o `encomendas.mjs`. O preço nasce com a encomenda e não muda mais:

```js
  constructor(placa, tabela = TABELA) {
    this.placa = placa;
    this.preco = calcularPreco(placa, tabela);
  }
```

É a resposta 5 do capítulo 1 em código. Se a tabela subir amanhã, a placa de hoje continua com o preço combinado.

Já o saldo **não** é guardado. Ele é calculado quando alguém pergunta:

```js
  get saldo() { return this.preco - this.#pago; }
```

| Guardar ou calcular? | Pergunta que decide |
|---|---|
| guardar o preço | se os dados de origem mudarem, este valor deve **continuar** igual? Sim |
| calcular o saldo | ele deve **acompanhar** os outros? Sim |

E a agenda esconde a sua conta. De fora, ninguém marca um dia à força:

```js
  reservar(hoje) {
    let dia = proximoDia(hoje);
    while ((this.#ocupacao.get(dia) ?? 0) >= this.porDia) dia = proximoDia(dia);
    this.#ocupacao.set(dia, (this.#ocupacao.get(dia) ?? 0) + 1);
    return dia;
  }
```

Com nove placas reservadas na segunda-feira, 2 de março de 2026, a décima sai na **quinta, dia 5**: quatro na terça, quatro na quarta e a segunda vaga da quinta. A conta ingênua, sem olhar a fila, prometeria a terça.

## A classe que só guarda
Se toda regra morar fora, em funções que mexem nos dados dos outros, a encomenda vira um saco de campos. Fowler chama isso de [modelo anêmico](https://martinfowler.com/bliki/AnemicDomainModel.html). O sintoma no dia a dia: qualquer tela consegue gravar um sinal de um centavo, porque ninguém está de guarda.

Aqui, o guarda está dentro. `confirmar` recusa sinal menor que a metade, venha de qual tela vier.

## Passo a passo
1. Sublinhe os substantivos e jogue fora os que são do lugar.
2. Para cada regra do capítulo 1, pergunte: **quem tem os dados para decidir?** A regra mora ali.
3. Regra sem dono? Procure a classe que falta.
4. Ligue as classes e escreva quantos de cada lado, com o mínimo também.
5. Marque o que é calculado, para ninguém guardar duas vezes.
6. Escreva uma classe em código. O desenho que não vira código em dez minutos costuma estar errado.

## Para fazer hoje
Pegue o caso de uso da biblioteca e ache o dono de cada regra. Uma delas vai ficar sem dono: dê um nome a essa classe.

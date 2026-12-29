# A forma do prédio inteiro

Trocar a cor da parede leva uma tarde. Trocar uma coluna de lugar pede obra. Em software também há paredes e colunas. **Arquitetura** são as escolhas que custam caro para desfazer: quais são as partes grandes, quem fala com quem e onde moram os dados. Este capítulo mostra cinco formas conhecidas e um jeito de escolher com número, e não por moda.

**Antes de começar:** camadas, MVC e o registro de decisão, em [Do pedido ao desenho](/disciplinas/engenharia-de-software-ads/do-pedido-ao-desenho). O [capítulo 6](/disciplinas/engenharia-de-software/solucoes-com-nome-proprio) trata de peças pequenas; aqui é o conjunto.

## A ideia central: a forma decide o que será fácil
Nenhuma forma é a melhor. Cada uma facilita algumas mudanças e dificulta outras. O estudo que deu nome a várias é o de [Garlan e Shaw](https://www.cs.cmu.edu/afs/cs/project/able/ftp/intro_softarch/intro_softarch.pdf), de 1994. As que usam várias máquinas estão em [Muitos que parecem um](/disciplinas/sistemas-distribuidos/muitos-que-parecem-um):

| Forma | As partes | Fica fácil | Fica difícil |
|---|---|---|---|
| **camadas** | cada uma usa a de baixo | trocar a tela ou o banco | um campo novo atravessa todas |
| **cliente e servidor** | um pede, o outro responde | muitos aparelhos, um dado só | trabalhar sem rede |
| **dados no centro** | todos leem e gravam no mesmo lugar | juntar informações | mudar o formato: todos sentem |
| **acontecimentos** | um avisa, quem quiser escuta | acrescentar quem reage | saber o que acontece, e em que ordem |
| **tubos e filtros** | cada um transforma e passa adiante | trocar ou inserir uma etapa | conversar com uma pessoa no meio |

Um sistema de verdade **mistura**. O site da rede de ferramentas é cliente e servidor por fora, tem camadas por dentro e um tubo que fecha o mês.

## Exemplo completo: tubos e filtros no fim do mês
Cada balcão manda uma lista de ferramenta e dias de uso, digitada à mão:

```text
 Furadeira ; 3
Escada;2
furadeira;4
Serrote;dois
Lixadeira;1
```

São quatro filtros, e cada um faz uma coisa: limpar, separar, validar e somar. Este é o terceiro:

```js
export function* validos(itens) { for (const i of itens) if (i.nome && i.dias > 0) yield i; }
```

Montados em fila, dão:

```text
furadeira 7
escada 2
lixadeira 1
```

Tire o primeiro filtro, e "Furadeira" e "furadeira" viram duas ferramentas. Tire o terceiro, e o "dois" do serrote estraga a soma. **Cada filtro se testa sozinho**, e nenhum sabe quem vem antes.

Há um ganho escondido. O `function*` entrega **um item por vez**, quando o próximo pede. Quem quer só as duas primeiras válidas lê 2 linhas, e não o arquivo todo. Um arquivo enorme passa sem caber na memória. Só o `somar` precisa esperar o fim.

A ideia é a da barra `|` do terminal, que [Douglas McIlroy](https://en.wikipedia.org/wiki/Pipeline_%28Unix%29) defendia desde 1964, e que entrou no Unix em 1973.

O serrote sumiu calado. Num sistema de verdade, a linha recusada vai para uma lista, e alguém a olha.

## Exemplo completo: em fila ou com aviso?
Uma ferramenta volta. Quatro partes trabalham. Os números são inventados:

| Parte | Demora | De pé |
|---|---|---|
| gravar | 40 ms | 99% |
| multa | 30 ms | 99% |
| e-mail | 200 ms | 99% |
| painel | 30 ms | 99% |

Na primeira forma, uma chama a outra, e a pessoa no balcão espera todas. Na segunda, ela espera só gravar e multa; as outras duas escutam um aviso e trabalham depois:

| Forma | A pessoa espera | Chance de dar certo na hora |
|---|---|---|
| **em fila** | 300 ms | 96,1% |
| **com aviso** | 70 ms | 98,0% |

A chance é o produto das partes, se elas falham sem ligação entre si. Com dez partes em fila, cai a 90,4%, embora cada uma esteja de pé 99% do tempo.

E o preço? O e-mail pode sair um minuto depois. O aviso precisa ser **guardado**, ou some se o e-mail estiver fora. E pode chegar duas vezes. Isso é assunto de [Deixe recado](/disciplinas/sistemas-distribuidos/deixe-recado).

A [demonstração](/laboratorio/a-forma-do-predio-inteiro) passa as linhas do balcão pelos quatro filtros, mostra a soma sem validar e compara a fila com o aviso.

## Escolher por medida
"Tem de ser rápido" não escolhe nada. Escreva uma **cena**, com número. O nome completo é [cenário de atributo de qualidade](https://en.wikipedia.org/wiki/Architecture_tradeoff_analysis_method):

> No sábado às 10h, com 50 pessoas no balcão, uma devolução feita no sistema do balcão é confirmada em até 1 segundo, em 95 de cada 100 vezes.

Uma cena completa tem seis partes:

| Parte | Aqui |
|---|---|
| quem provoca | 50 pessoas |
| o que acontece | uma devolução |
| em que parte do sistema | o do balcão |
| em que situação | sábado às 10h, cheio |
| o que ele faz | confirma |
| a medida | até 1 segundo, em 95 de 100 |

Agora dá para testar, e uma forma pode **perder**. Faça três a cinco cenas: velocidade, queda, mudança, segurança. Uma cena de mudança: "trocar o serviço de e-mail toca um arquivo só".

As cenas brigam. Conferir a permissão em cada camada protege mais e demora mais. A escolha da arquitetura é dizer **qual cena ganha**, e registrar o porquê.

## Uma peça ou várias?
Num **monolito**, tudo é entregue junto. Em **microsserviços**, cada parte tem o seu banco e a sua entrega. Martin Fowler observou que quase todos os casos de sucesso com microsserviços que conhecia [começaram com um monolito](https://martinfowler.com/bliki/MonolithFirst.html) que cresceu demais e foi dividido.

O motivo é simples: no começo, não se sabe onde cortar. Dentro de um programa, mover a fronteira é mudar arquivos. Entre serviços, é mudar rede, banco e equipe. Comece com **um**, bem dividido por dentro: o **monolito modular**.

Há quem discorde, no mesmo site: Stefan Tilkov escreveu [não comece com um monolito](https://martinfowler.com/articles/dont-start-monolith.html). O argumento é que as partes de um monolito se grudam, e depois não se consegue cortar. Os dois concordam no que importa: conheça bem o assunto antes de traçar as fronteiras.

## Passo a passo: escolher a forma
1. Escreva de três a cinco cenas, com número.
2. Liste as mudanças que você **espera** para o próximo ano.
3. Desenhe duas formas. Só caixas e setas, numa folha.
4. Passe cada cena e cada mudança pelas duas. Quantas caixas ela toca?
5. Faça de verdade a cena mais arriscada, só ela, e meça.
6. Registre a escolha, a forma que perdeu e o motivo.
7. Marque o sinal que faria você rever: "se passar de 500 devoluções por dia".

## Para fazer hoje
Desenhe o seu sistema em até sete caixas, com setas. Depois pegue a última mudança que você fez: quantas caixas ela tocou?

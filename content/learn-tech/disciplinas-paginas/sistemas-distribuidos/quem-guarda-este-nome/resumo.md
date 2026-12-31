# Quem guarda este nome?

Nove computadores guardam as fichas de um milhão de livros. Não há catálogo central, e ninguém sabe a lista inteira. Mesmo assim, em poucos passos, qualquer um acha quem guarda "Capitães da Areia". O truque: combinar uma conta **antes**.

**Antes de começar:** o custo de perguntar a todos, no [capítulo 1](/disciplinas/sistemas-distribuidos/muitos-que-parecem-um).

## A ideia central: nome, identificador e endereço são três coisas
| \ | O que é | Pode mudar? |
|---|---|---|
| **nome** | como as pessoas chamam: "Iracema" | pode, e pode se repetir |
| **identificador** | um para cada coisa, e nunca reaproveitado: exemplar 40.117 | não |
| **endereço** | onde a coisa está **agora**: Centro, estante 3 | muda sempre |

Usar o endereço como nome dá errado no dia da mudança. O link quebrado é isso: alguém guardou o endereço. Guarde o identificador, e pergunte o endereço na hora.

## Exemplo completo: um anel de nomes
O anel tem 64 casas, de 0 a 63. Uma conta embaralha cada nome e dá uma casa, sempre a mesma. Os nove computadores ocupam as casas **3, 8, 15, 22, 30, 37, 41, 52 e 59**. A regra: quem guarda o nome é o **primeiro computador da casa dele em diante**.

| Livro | Casa | Quem guarda |
|---|---|---|
| Iracema | 18 | 22 |
| O Cortiço | 37 | 37 |
| Capitães da Areia | 45 | 52 |
| Vidas Secas | 56 | 59 |
| Dom Casmurro | 58 | 59 |

Depois da 63 vem a 0: um nome na casa 61 fica com o 3.

**Achar de vizinho em vizinho.** O 8 procura a casa 45. Se cada um só conhece o seguinte, o caminho é 8, 15, 22, 30, 37, 41, 52: seis passos.

**Achar com atalhos.** Cada um guarda também quem cuida das casas a 1, 2, 4, 8, 16 e 32 de distância. A lista do computador 8:

| Distância | Casa | Quem guarda |
|---|---|---|
| 1 | 9 | 15 |
| 2 | 10 | 15 |
| 4 | 12 | 15 |
| 8 | 16 | 22 |
| 16 | 24 | 30 |
| 32 | 40 | 41 |

Ele pula para o mais longe que **não passe** da casa 45: o 41. O 41 sabe que o seguinte, o 52, guarda a 45. O caminho é 8, 41, 52: **dois** passos.

Testando todas as casas a partir de todos os computadores, a média foi de **2,06** passos, contra **4** de vizinho em vizinho. Com mil computadores e um anel maior, a média foi de **5,9**, em 3.000 buscas. Cada pulo corta boa parte do que falta. É a ideia do [Chord](https://pdos.csail.mit.edu/papers/ton:chord/paper-ton.pdf), e o nome geral é **tabela de espalhamento distribuída** (DHT).

A [demonstração](/laboratorio/quem-guarda-este-nome) procura a casa 45 de vizinho em vizinho e com atalhos, e tira um computador do anel.

## Alguém sai, alguém entra
O 52 saiu. As casas 42 a 52 passam para o 59. São 11 das 64, e as outras não mudam.

Agora compare com a conta mais óbvia: "casa dividida por 9, e o resto diz o computador". Com 8 computadores, a divisão muda, e **56 das 64** casas trocam de dono. Quase tudo viaja pela rede.

Na vida real há mais dois cuidados. O 52 pode cair **sem avisar**: por isso cada ficha tem cópias nos seguintes. E os atalhos ficam velhos: cada um confere os seus de tempos em tempos. Atalho errado deixa a busca lenta. Vizinho errado deixa a busca **errada**.

## Outros jeitos para nomes simples
O identificador 40.117 não diz nada sobre o lugar. Além do anel:

- **Gritar.** "Quem tem o 40.117?" Funciona numa sala, e não numa cidade.
- **Deixar bilhete.** O exemplar mudou para o Norte e deixou "fui para o Norte". Depois de dez mudanças, são dez bilhetes, e basta um se perder. Quem achar deve **encurtar** o caminho.
- **Ter casa fixa.** O Centro sempre sabe onde o exemplar está. Cada mudança avisa a casa. O preço: perguntar ao Centro mesmo que o livro esteja ao lado.
- **Árvore de regiões.** Pergunte no bairro. Não sabe? Na região. Não sabe? Na cidade. Quem está perto é achado perto.

## Nomes com estrutura
`acervo/infantil/fabulas` é um caminho: cada pedaço é procurado dentro do anterior. Juntar o acervo de outra biblioteca é **montar** a árvore dela num galho da sua.

Quem procura os pedaços? Há dois jeitos:

- **iterativo:** você pergunta ao primeiro, que responde "não sei, pergunte àquele". Você pergunta àquele. Cada um só dá uma resposta curta;
- **recursivo:** você pergunta ao primeiro, e **ele** procura até o fim. Você espera uma resposta só.

No recursivo, quem está no caminho guarda as respostas e serve a todos. Mas segura um pedido aberto por pessoa. Por isso a raiz, que atende o mundo inteiro, só faz o iterativo, e um servidor perto de você costuma fazer o recursivo.

Um segundo nome para a mesma coisa pode apontar para a coisa ou guardar **outro nome**. No segundo caso, se o nome original some, sobra um apontador para o nada.

O maior exemplo é o que transforma `www.example.com` em número. Está explicado, com a viagem completa, em [Redes e Segurança, capítulo 4](/disciplinas/redes-e-seguranca/quem-sabe-onde-fica-esse-nome). Aqui, só a comparação: lá, a árvore tem donos em cada galho; no anel, a **conta** decide o dono, e ninguém escolhe.

## Procurar pelo que a coisa é
"Um livro infantil, no Norte." Não há nome nenhum: há **atributos**. O serviço de diretório guarda fichas com campos, e a busca é um filtro. No [LDAP](https://www.rfc-editor.org/rfc/rfc4515.txt), muito usado para pessoas e máquinas de uma empresa, o filtro tem esta cara:

```text
nome=Iracema tipo=romance bairro=Centro
nome=Fabulas tipo=infantil bairro=Norte
nome=Cantigas tipo=infantil bairro=Centro audio=sim
nome=Contos tipo=romance bairro=Norte
```

| Filtro | Acha |
|---|---|
| `(tipo=infantil)` | Fabulas, Cantigas |
| `(&(tipo=infantil)(bairro=Norte))` | Fabulas |
| `(!(bairro=Norte))` | Iracema, Cantigas |
| `(audio=*)` | Cantigas |

O sinal vem **antes**: `&` é "todos", `|` é "algum", `!` é "não".

O preço: um anel acha um **nome exato**, e não um atributo. "Todos os do Norte" obriga a perguntar a cada computador ou a manter um índice por campo, que é outra coisa para atualizar.

## Passo a passo: dar nome às coisas
1. Dê um identificador que não diz nada: nem lugar, nem ano, nem tipo.
2. Nunca reaproveite o de algo apagado.
3. Guarde o identificador nas ligações, e não o endereço.
4. Quem responde "onde está"? E se ele cair?
5. Por quanto tempo vale a resposta guardada?
6. A busca é por nome exato ou por atributo? São estruturas diferentes.
7. Mudou o endereço de uma página? Deixe um redirecionamento.

## Para fazer hoje
Olhe os identificadores do seu projeto. Algum conta onde a coisa está?

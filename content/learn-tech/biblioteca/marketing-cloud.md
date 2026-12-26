# Marketing Cloud: o que existe por trás de um e-mail que chega na hora certa

**O que é.** Um artigo de introdução à automação de marketing, com o Marketing Cloud Engagement, da Salesforce, como caso.

**Para quem.** Quem programa e ouviu "a gente usa Marketing Cloud" numa vaga ou numa reunião.

**O que foi lido.** A anotação original tem uma linha: fazer a formação "Marketing Cloud Essentials". Este texto partiu dela e de duas unidades do Trailhead, o site de estudo da Salesforce, lidas em 26/12/2026.

## Em uma frase
O [Marketing Cloud Engagement](https://trailhead.salesforce.com/content/learn/modules/mrkt_cloud_basics/mrkt_cloud_basics_get_started) é um conjunto de ferramentas para uma empresa falar com muitos clientes por e-mail, celular e anúncio, com uma mensagem diferente para cada situação.

| Peça | O que faz |
|---|---|
| Email Studio | cria e envia e-mails |
| Mobile Studio | SMS, aviso no celular e aplicativos de conversa |
| Advertising Studio | anúncios a partir dos dados de clientes |
| Journey Builder | a sequência: o que enviar, quando e para quem |
| Marketing Cloud Personalization | ajusta a experiência no momento da visita; antes se chamava Interaction Studio |
| Marketing Cloud Intelligence | junta dados e relatórios; antes se chamava Datorama |

Os nomes mudam com frequência. Ao ler um curso antigo ou uma vaga, procure o nome atual.

## A ideia central: três perguntas em ordem
**Quem → pode? → o quê, e quando.**

1. **Quem:** uma tabela de contatos com os campos que importam. Na ferramenta, ela se chama *data extension*; o assunto está no [módulo de gestão de contatos](https://trailhead.salesforce.com/content/learn/modules/marketing-cloud-contact-management).
2. **Pode?** A pessoa aceitou receber? Pediu para sair? O endereço existe?
3. **O quê, e quando:** a jornada. Começa com um acontecimento, espera, decide e envia.

Quem pula a segunda aprende da pior forma: reclamação, bloqueio e um domínio marcado como spam.

## Exemplo completo: a livraria que dá as boas-vindas
Uma livraria quer receber bem quem se cadastra. A jornada:

| Passo | Quando | Regra |
|---|---|---|
| 1. boas-vindas | na hora | para todos que podem receber |
| 2. três indicações | dia 3 | só para quem ainda não comprou |
| 3. cupom | dia 7 | só para quem ainda não comprou |
| fim | na compra | quem compra sai da jornada |

A última linha é a que mais se esquece. Sem ela, quem comprou ontem recebe hoje um desconto do mesmo livro.

**Os contatos:**

| id | e-mail | aceitou | saiu | cadastro | comprou |
|---|---|---|---|---|---|
| 1 | ana@exemplo.com | sim | não | dia 0 | não |
| 2 | Ana@Exemplo.com | sim | não | dia 0 | não |
| 3 | beto@exemplo.com | não | não | dia 0 | não |
| 4 | caio@exemplo.com | sim | sim | dia 0 | não |
| 5 | duda@exemplo.com | sim | não | dia 0 | dia 2 |

```js
function podemReceber(contatos) {
  const chave = (c) => c.email.trim().toLowerCase();
  const sairam = new Set(contatos.filter((c) => c.saiu).map(chave));
  const vistos = new Set();
  return contatos.filter((c) => {
    if (!c.aceitou || sairam.has(chave(c)) || vistos.has(chave(c))) return false;
    vistos.add(chave(c));
    return true;
  });
}

const PASSOS = [[0, 'boas-vindas'], [3, 'indicações'], [7, 'cupom']];

function mensagemDoDia(contato, hoje) {
  if (contato.comprou !== null && contato.comprou <= hoje) return null;
  const passo = PASSOS.find(([dia]) => contato.cadastro + dia === hoje);
  return passo ? passo[1] : null;
}
```

**No dia 0**, recebem dois contatos: 1 e 5. O 2 é a mesma pessoa que o 1, o 3 não aceitou, e o 4 saiu.
**No dia 3**, só o contato 1: a Duda comprou no dia 2.
**No dia 7**, o contato 1 recebe o cupom, se ainda não tiver comprado.

Repare na ordem: o pedido de saída vale para o **endereço**, e não para a linha. Se a mesma pessoa está duas vezes na tabela e saiu em uma, saiu das duas.

## Permissão não é detalhe
- **Aceite separado.** "Quero receber novidades" é uma caixa desmarcada, à parte da compra.
- **Guarde a prova:** data, texto que a pessoa leu e página.
- **Sair é um clique,** sem senha e sem "tem certeza?" três vezes.
- **Peça só o que vai usar.** Data de nascimento para mandar parabéns é um motivo. "Pode ser útil" não é.

A lei brasileira de proteção de dados pede finalidade e permite retirar o consentimento. Aviso de pedido enviado é outra coisa: faz parte da compra.

## Ler os números sem se enganar
Mil envios, na ordem em que as pessoas vão sumindo:

| Etapa | Pessoas | Conta | Taxa |
|---|---|---|---|
| enviados | 1.000 | | |
| entregues | 960 | 960 ÷ 1.000 | 96% |
| abriram | 240 | 240 ÷ 960 | 25% |
| clicaram | 48 | 48 ÷ 960 | 5% |
| compraram | 12 | 12 ÷ 960 | 1,25% |

**Desconfie da abertura.** Ela é medida por uma imagem invisível. Alguns programas carregam a imagem sozinhos, e outros a bloqueiam. Clique e compra são mais firmes.

**Compare com quem não recebeu.** Se 1% compraria de qualquer jeito, o e-mail trouxe 0,25 ponto, e não 1,25. Deixe um grupo pequeno sem a mensagem para saber.

## Preciso dessa ferramenta?
| Situação | Caminho |
|---|---|
| 200 contatos, um aviso por mês | um serviço simples de lista |
| loja com carrinho e três mensagens | o recurso de e-mail da própria loja |
| muitos canais, dados em vários sistemas, equipe dedicada | aqui ela faz sentido |

Para aprender, o Trailhead é aberto e mostra as telas. A ferramenta em si pede uma conta de cliente.

## Passo a passo
1. Desenhe a jornada no papel, com o ponto de saída.
2. Escreva quem **não** deve receber.
3. Liste os campos necessários e apague os outros.
4. Teste com cinco contatos inventados, um para cada caso.
5. Envie para você e abra no celular.
6. Mande para um grupo pequeno antes de mandar para todos.

## Exercícios resolvidos
### 1. O contato 3 aceitou no dia 5. Ele recebe as boas-vindas?

<details>
<summary>Resposta do exercício 1</summary>

Pela regra acima, não: ela conta do cadastro. O certo é contar do dia do **aceite**.

</details>

### 2. 2.000 envios, 100 não chegaram, 95 clicaram. Qual a taxa de clique?

<details>
<summary>Resposta do exercício 2</summary>

95 ÷ 1.900 = **5%**. Sobre os enviados seriam 4,75%. Diga sempre qual das duas.

</details>

### 3. Título A: 5 cliques em 100. Título B: 6 em 100. O B é melhor?

<details>
<summary>Resposta do exercício 3</summary>

Não dá para dizer. É uma pessoa de diferença, e o acaso faz isso toda hora. Mande para mais gente.

</details>

### 4. A Duda devolveu o livro. Volta para a jornada?

<details>
<summary>Resposta do exercício 4</summary>

Decisão da loja, mas não por acidente. Escreva a regra: em geral, um atendimento vale mais que um cupom.

</details>

### 5. O cupom vence no dia 7, e a mensagem sai no dia 7, à noite. O que há de errado?

<details>
<summary>Resposta do exercício 5</summary>

A pessoa abre no dia 8 um cupom morto. Conte a validade a partir do envio.

</details>

### 6. Alguém está em três jornadas e recebeu quatro e-mails hoje. Como evitar?

<details>
<summary>Resposta do exercício 6</summary>

Com um limite por pessoa, que vale para todas as jornadas: por exemplo, um por dia, e o mais importante ganha.

</details>

### 7. Posso comprar uma lista de 10.000 e-mails?

<details>
<summary>Resposta do exercício 7</summary>

Não. Ninguém ali aceitou falar com você, e as reclamações prejudicam também as mensagens para quem aceitou.

</details>

### 8. Mil envios dão 12 compras de R$ 40. O envio custou R$ 90. Valeu?

<details>
<summary>Resposta do exercício 8</summary>

12 × 40 = R$ 480 de venda. Se 10 comprariam sem o e-mail, ele trouxe 2 × 40 = **R$ 80**, menos que o custo.

</details>

## Para fazer hoje
- [ ] Minha jornada tem um ponto de saída.
- [ ] Escrevi quem não recebe.
- [ ] Sei dizer sobre qual total calculei cada taxa.

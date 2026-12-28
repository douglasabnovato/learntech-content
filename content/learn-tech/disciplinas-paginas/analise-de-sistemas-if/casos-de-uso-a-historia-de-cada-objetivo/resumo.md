# Casos de uso: a história de cada objetivo

As regras da oficina estão claras. Agora falta contar quem faz o quê, e o que acontece quando dá errado. É na segunda metade que mora o trabalho.

**Antes de começar:** use as seis respostas do [capítulo 1](/disciplinas/analise-de-sistemas-if/a-pergunta-que-faltou).

## A ideia central: um objetivo, contado do começo ao fim
Um **caso de uso** é um objetivo que alguém alcança com o sistema. Quem está do lado de fora se chama **ator**: uma pessoa num papel, ou outro sistema.

Um teste simples: **a pessoa pararia para tomar um café depois disso?**

| Frase | É caso de uso? | Por quê |
|---|---|---|
| Registrar encomenda | sim | o cliente vai embora satisfeito |
| Digitar o telefone | não | é um passo de outro |
| Calcular o preço | depende | sozinho, se alguém só quer um orçamento |
| Usar o sistema | não | grande demais para ter fim |

O desenho com bonecos e elipses é só o índice. Martin Fowler, que escreve sobre projeto de software, diz que [o valor está no texto](https://martinfowler.com/bliki/UseCase.html), e pouco no diagrama.

## Exemplo completo: registrar encomenda

| \ | |
|---|---|
| **Ator** | quem atende no balcão |
| **Objetivo** | deixar uma placa encomendada, com preço, sinal e data |
| **Antes** | a tabela de preços está preenchida |
| **Depois** | a encomenda está confirmada, a vaga na fila está reservada e o cliente leva o recibo |

**Caminho principal**
1. Quem atende procura o cliente pelo telefone.
2. O sistema mostra o cliente.
3. Quem atende informa altura, largura, frase e cores.
4. O sistema mostra o preço e o sinal mínimo.
5. Quem atende informa o sinal recebido.
6. O sistema confirma a encomenda, reserva a vaga e mostra a data de entrega.
7. O sistema emite o recibo.

**Outros caminhos**
- **2a. O telefone não existe no cadastro.** O sistema pede o nome, cadastra e volta ao passo 3.
- **3a. Altura ou largura zerada.** O sistema aponta o campo e continua no passo 3, **sem apagar** o que já foi digitado.
- **4a. O cliente só queria saber o preço.** A encomenda fica como orçada, sem vaga na fila. Fim.
- **5a. O sinal é menor que a metade.** O sistema diz o mínimo e volta ao passo 5.

Leia o número antes da letra: "5a" é o que pode acontecer no lugar do passo 5. Assim, nenhum desvio fica solto.

## O passo que diz "o quê", e não "onde clicar"
| Preso à tela | Livre |
|---|---|
| clica no botão verde "Salvar" | confirma a encomenda |
| escolhe a cor na lista suspensa | informa a cor |
| o sistema abre a tela 4 | o sistema mostra o preço |

A coluna da direita continua certa quando a tela mudar, ou quando o pedido chegar por mensagem.

## "Cadastrar, consultar, alterar, excluir" são quatro casos?
Quase nunca. Para um cadastro simples, um caso só, "manter clientes", resolve. Vale separar quando a regra muda. **Excluir** costuma merecer atenção: um cliente com encomenda em aberto não pode sumir.

## Passo a passo
1. Liste os atores. Pergunte também quem é avisado e quem confere.
2. Para cada um, liste os objetivos, começando com verbo.
3. Escolha o mais importante e escreva o caminho em que tudo dá certo. De cinco a nove passos.
4. Volte ao passo 1 e pergunte, em cada linha: **"e se não?"**
5. Para cada desvio, diga para onde ele volta, ou onde termina.
6. Leia em voz alta para quem trabalha lá.

## Para fazer hoje
Escreva o caso de uso de "devolver um livro à biblioteca". Só vale parar quando houver mais desvios do que você esperava.

# Acessível desde o primeiro rabisco

A página do posto ficou pronta em junho. Em julho, chegou o relatório de acessibilidade, com 140 defeitos. Em agosto, alguém perguntou: "Dá para deixar para a versão 2?". Os 140 eram quatro erros, repetidos em 35 telas. Os quatro nasceram na primeira semana.

**Antes de começar:** contraste, teclado e leitor de tela, em [Interface Humano-Computador, capítulo 7](/disciplinas/interface-humano-computador/se-so-funciona-para-voce-nao-funciona). Lá se confere **uma** tela. Aqui é o projeto inteiro.

## A ideia central: a barreira está no caminho, e não na pessoa
Uma pessoa surda usa boa parte da página do posto, até o aviso ser "ligue para confirmar". A barreira foi posta ali, e pode ser tirada.

O autor brasileiro Romeu Sassaki separou a acessibilidade em **seis dimensões**. Aqui, cada uma no posto:

| Dimensão | O que ela tira do caminho | A barreira no posto |
|---|---|---|
| **arquitetônica** | o obstáculo no espaço | o degrau na porta |
| **comunicacional** | o obstáculo entre pessoas | confirmar só por ligação; texto longo em português, sem Libras, para quem tem a Libras como primeira língua |
| **metodológica** | o jeito único de fazer | a orientação dada só numa palestra |
| **instrumental** | a ferramenta que não serve | o totem sem saída de som |
| **programática** | a regra escrita que exclui | "a marcação só é aceita pelo próprio paciente, em pé na fila" |
| **atitudinal** | o preconceito | a atendente que fala só com o acompanhante |

A página da internet mexe com três ou quatro destas. Se a regra e o balcão continuam iguais, a página perfeita não resolve.

E não é favor. A [Lei Brasileira de Inclusão](https://www2.camara.leg.br/legin/fed/lei/2015/lei-13146-6-julho-2015-781174-publicacaooriginal-147468-pl.html), no artigo 63, obriga à acessibilidade os sítios de órgãos de governo e de empresas com sede ou representação no país.

## Sete peças, uma corrente
O W3C, que cuida dos padrões da web, lista [o que precisa funcionar junto](https://www.w3.org/WAI/fundamentals/components/):

| Peça | No caso do mapa do posto |
|---|---|
| 1. o **conteúdo** | a imagem do mapa e o texto que a descreve |
| 2. o **navegador** | entrega o texto a quem pede |
| 3. a **tecnologia assistiva** | o leitor de tela fala o texto |
| 4. o que a **pessoa** sabe | os comandos para ouvir a imagem |
| 5. quem **faz** a página | escreve uma descrição que serve |
| 6. a **ferramenta de escrever** | tem um campo para a descrição, e pede |
| 7. a **ferramenta de avaliar** | avisa quando falta |

Falhou uma, o mapa pode não chegar, ou só chega com o trabalho extra de alguém. E a peça 6 é a mais esquecida: se o editor de notícias do posto não tem lugar para a descrição, nenhum treinamento vai fazê-la aparecer.

## Exemplo completo: o que o verificador não vê
Um pedaço da página, e um verificador pequeno:

```html
<h1>Marcar consulta</h1>
<img src="posto.jpg">
<img src="mapa.png" alt="mapa.png">
<input id="nome" placeholder="Nome">
<label for="fone">Telefone</label><input id="fone">
<div onclick="enviar()">Enviar</div>
<a href="/ajuda">clique aqui</a>
```

Ele responde:

```tela
imagem sem alt: <img src="posto.jpg">
campo sem label: nome
div fazendo papel de botão
```

São três. Uma pessoa acha **cinco**:

- o `alt` do mapa existe e diz "mapa.png". Para o programa, está preenchido. Para quem ouve, não há mapa;
- "clique aqui", lido fora da frase, não diz aonde vai.

Um verificador maior acharia mais. Mas o limite é do tipo, e não do tamanho: o próprio W3C avisa que as ferramentas [ajudam a avaliar, e não decidem](https://www.w3.org/WAI/test-evaluate/tools/selecting/). Zero defeito automático não quer dizer acessível.

## Em cada etapa, uma pergunta
O W3C orienta a [avaliar cedo e sempre](https://www.w3.org/WAI/planning-and-managing/implement/), e a repartir a tarefa pela equipe. Na prática:

| Etapa | Quem | O que faz | O defeito que evita |
|---|---|---|---|
| **pedido** | quem decide | escreve a meta: "a tarefa inteira só com teclado, e com leitor de tela" | ninguém ter prazo para isso |
| **conversa** | quem pesquisa | inclui pessoas com deficiência entre as entrevistadas | supor o que elas querem |
| **desenho no papel** | quem desenha | confere a ordem e o nome dos campos no papel, e o contraste das cores antes de programar | 35 telas com a cor errada |
| **texto** | quem escreve | descreve imagens, dá nome aos links, simplifica | "clique aqui" |
| **código** | quem programa | usa as peças do navegador | o `<div>` que finge ser botão |
| **conferência** | todos | verificador a cada mudança; teclado e leitor nas tarefas principais | o defeito voltar |
| **uso** | quem atende | tem um canal para avisar de barreira, com prazo de resposta | não saber |

Os quatro erros do começo eram: a cor do botão, o campo sem nome, o `<div>` e a janela sem saída pelo teclado. Dois eram do desenho, e dois, da peça de código que todas as telas copiaram. Consertar **a peça** resolve as 35 telas de uma vez. Consertar tela por tela são 4 × 35 = 140 consertos.

## Passo a passo: quando a página já existe
1. Escolha a tarefa mais importante. No posto, marcar a consulta.
2. Faça-a só com o teclado. Travou? É o primeiro conserto.
3. Rode um verificador e **agrupe** os defeitos por causa.
4. Conserte na peça comum.
5. Ofereça outro caminho enquanto isso: telefone **e** mensagem.
6. Chame quem usa leitor de tela, e pague pelo trabalho.
7. Publique o que ainda falta, e até quando.

## Para fazer hoje
Desligue o mouse e tente concluir a tarefa principal de uma página sua. Anote onde parou.

**Referência.** Conteúdo criado a partir do estudo da disciplina de Engenharia de Usabilidade do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.

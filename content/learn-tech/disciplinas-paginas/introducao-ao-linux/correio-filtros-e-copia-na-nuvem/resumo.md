# Correio, filtros e cópia na nuvem

Em 2012, o curso ensinava a guardar arquivos no Ubuntu One. Em junho de 2014, o serviço fechou, e as pessoas tiveram dois meses para buscar o que era delas. Quem tinha só aquela cópia aprendeu do pior jeito. Este capítulo é sobre deixar o computador arrumar a correspondência e nunca depender de um lugar só.

**Antes de começar:** numa conexão cifrada, quem está no caminho não consegue ler o que passa. O porquê está em [Combinar um segredo em voz alta](/disciplinas/redes-de-computadores/combinar-um-segredo-em-voz-alta).

## A ideia central: a cópia é sua ou é dela?
Um **programa de correio**, como o Thunderbird, busca as mensagens de uma ou várias contas e mostra num lugar só. Funciona sem abrir o site, e deixa ler o que já baixou sem internet. É livre, e existe para Linux, Windows e Mac.

Há duas maneiras de receber:

| \ | IMAP | POP |
|---|---|---|
| Onde mora | no **servidor** | em geral, no seu computador |
| Dois aparelhos | mostram o mesmo | cada um com a sua cópia |
| Apagou aqui | apaga **lá também** | depende da opção |
| Bom para | quase todo mundo | guardar fora do servidor |

E o **SMTP** é o caminho de **enviar**. Por isso às vezes chega e não sai: são dois serviços.

## Configurar a conta
1. Nome, endereço e senha. O programa tenta achar os servidores sozinho.
2. Muitos serviços abrem uma **página deles** para você entrar. É melhor: o programa não fica com a senha.
3. Alguns pedem uma **senha de aplicativo**, feita só para isso, que pode ser cancelada.
4. Escolha IMAP, na dúvida.
5. A conexão tem de ser **cifrada**: SSL/TLS ou STARTTLS.
6. Mande um e-mail para você mesmo.

## Exemplo completo: filtros que se atropelam
Um **filtro** tem três partes: **quando** roda, **que condição**, **que ação**. "Se o assunto contém fatura, mova para Contas."

Três filtros, de cima para baixo:

1. remetente termina em @loja.example → mover para **Promoções**, e **parar**;
2. assunto contém "fatura" → mover para **Contas**, e **parar**;
3. remetente termina em @escola.example → marcar com **estrela**.

Chegam quatro mensagens:

| Remetente | Assunto | Pasta | Estrela |
|---|---|---|---|
| avisos@loja.example | Oferta da semana | Promoções | não |
| avisos@loja.example | Sua fatura chegou | **Promoções** | não |
| secretaria@escola.example | Reunião de pais | Entrada | sim |
| secretaria@escola.example | Fatura de março | Contas | **não** |

A fatura da loja sumiu entre as ofertas. **A ordem decide.** Suba o filtro da fatura para o primeiro lugar, e ela vai para Contas. E a última perdeu a estrela porque o filtro 2 mandou parar.

A [demonstração](/laboratorio/correio-filtros-e-copia-na-nuvem) passa cada mensagem pelos filtros, um por vez.

**Três cuidados:**

- nunca comece com a ação **apagar**. Mova para uma pasta, e olhe por um mês;
- "contém" pega mais do que parece: "conta" também está em "contato";
- filtro do programa só roda com o programa **aberto**. Para valer sempre, crie no site do correio.

O **anti-spam** é outra coisa: aprende com o que você marca. Marque de verdade, e olhe a pasta de vez em quando.

## Nuvem: sincronizar não é copiar
**Sincronizar** é manter duas pastas **iguais**. É ótimo para continuar em outro computador. E é por isso que não protege: apagou aqui, some lá.

| Dia | O que aconteceu | Pasta sincronizada | Cópia de segunda-feira |
|---|---|---|---|
| segunda | tese.odt com 40 páginas | 40 | 40 |
| terça | cresceu para 45 | 45 | 40 |
| quarta | alguém apagou o texto e salvou | **0** | 40 |

Muitos serviços guardam versões antigas por um tempo. Descubra **quanto** tempo, antes de precisar.

**A regra 3-2-1:** três cópias, em dois tipos de lugar, uma longe de casa. É regra de bolso, e boa.

**Antes de confiar numa nuvem, pergunte:**

1. Como tiro **tudo** de lá? Teste.
2. O que acontece se eu parar de pagar, ou se ela fechar?
3. Quem mais pode ler? Papéis sensíveis, só cifrados antes.
4. A conta tem segundo fator?

**Compartilhar** é dar uma chave. Prefira pessoas a "qualquer um com o link", leitura a edição, e revise a lista a cada semestre.

## O navegador, em três ajustes
Um **perfil** para o trabalho e outro para você. **Extensões**, poucas: cada uma pode ler as páginas que você abre. E a sincronização do navegador leva junto as **senhas**: proteja essa conta mais que as outras.

## Passo a passo: uma tarde de arrumação
1. Conta no programa, por IMAP.
2. Três pastas: responder, esperar, guardar.
3. Dois ou três filtros. Do mais específico para o mais geral.
4. Confira no dia seguinte onde caiu cada coisa.
5. Uma pasta sincronizada, só para o que está em uso.
6. Uma cópia, em outro lugar, com data.
7. **Abra** um arquivo da cópia.

## Para fazer hoje
Escolha um arquivo que você não pode perder. Em quantos lugares ele está? Abra um deles.

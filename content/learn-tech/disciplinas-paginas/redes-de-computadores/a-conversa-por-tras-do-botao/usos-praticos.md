# A conversa por trás do botão: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O número que explica a carta devolvida
O Google publica a lista de respostas do Gmail. O padrão do capítulo está todo lá. `450 4.2.1`: a conta recebe cartas depressa demais, tente mais tarde. `550 5.1.1`: esse endereço não existe. `552 5.3.4`: a mensagem passou do tamanho.

Quem mantém um sistema que envia cartas guarda esse número junto do pedido. Com ele, a resposta a "não recebi" leva um minuto.

**Fonte:** [Google, erros de SMTP do Gmail](https://knowledge.workspace.google.com/admin/support/troubleshooting/gmail-smtp-errors-and-codes), em inglês

## 2. O assunto com duas linhas
**Exemplo nosso.** O formulário de contato punha no assunto o que a pessoa digitava. Alguém digitou uma quebra de linha e, embaixo, `Bcc:` com cem endereços. O site virou carteiro de propaganda. Hoje o campo recusa quebra de linha.

## 3. O gráfico que mentia
**Exemplo nosso.** O painel lia o contador do roteador a cada 5 minutos, e mostrava pouco uso numa linha lotada. A 1 gigabit, o contador de 32 bits dá a volta em 34 segundos. Trocaram pelo de 64 bits, e o gráfico encheu.

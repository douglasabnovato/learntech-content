# Assinar um assunto: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A leitura que pode se perder
O documento do MQTT sugere o nível 0, no máximo uma vez, para leituras de sensores no ambiente. Perder uma não importa, porque a próxima já vem.

**O que fazer:** use o nível 0 em tudo o que se repete sozinho. Guarde os níveis mais caros para o que acontece uma vez só.

**Fonte:** [OASIS, MQTT versão 3.1.1](https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html)
## 2. A cobrança que não pode repetir
O mesmo documento sugere o nível 2, exatamente uma vez, para cobrança: mensagem perdida ou repetida daria valor errado.

**O que fazer:** lembre que a promessa vale entre cada aparelho e o intermediário. Se há dinheiro na conta, ponha também um número seu em cada evento e ignore os já vistos.

**Fonte:** [OASIS, MQTT versão 3.1.1](https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html)
## 3. O intermediário aberto
**Exemplo nosso:** uma instalação de teste fica na internet sem senha. Quem achar o endereço assina # e lê tudo. Pode também publicar ordens.

**O que fazer:** exija senha e conversa cifrada desde o primeiro teste. Dê a cada aparelho só os assuntos dele.

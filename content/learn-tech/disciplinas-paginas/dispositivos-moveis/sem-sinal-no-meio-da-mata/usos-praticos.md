# Sem sinal no meio da mata: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Três jeitos de gravar
O guia do Android separa as gravações: as que só valem com rede, as que entram numa fila e as que gravam primeiro no aparelho e depois avisam a rede. O último jeito, ele diz, pode criar conflitos quando o app volta a ter rede.

**O que fazer:** para cada botão de salvar, escolha um dos três. Pagar costuma ser do primeiro; anotar, do último.

**Fonte:** [Android, apps que funcionam sem rede](https://developer.android.com/topic/architecture/data-layer/offline-first)
## 2. O comando que não separa o valor
O manual do SQLite no Expo avisa que o `execAsync` não trata os valores e pode abrir caminho para injeção de SQL. Os comandos preparados recebem o valor à parte.

**O que fazer:** use o `execAsync` só para comandos fixos, escritos por você. O que a pessoa digitou vai sempre como valor.

**Fonte:** [Expo, SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
## 3. O vendedor na estrada
**Exemplo nosso:** o vendedor visita sítios sem antena. O app antigo pedia sinal para salvar, e ele anotava no papel e digitava à noite, com erro. Na versão nova, o pedido fica no celular e sobe no hotel.

**O que fazer:** siga alguém num dia de trabalho e marque os lugares sem sinal. O app precisa funcionar neles.

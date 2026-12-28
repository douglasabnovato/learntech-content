# Mostrar cedo, corrigir cedo: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O código do protótipo não vai direto para o ar
O manual do governo britânico avisa: o código de um protótipo não precisa ser seguro nem aguentar muita gente. Por isso, não deve ser copiado como está para o serviço final.

**O que fazer:** escreva “protótipo” no nome da pasta. Quando a ideia passar no teste, decida com calma o que será refeito.

**Fonte:** [GOV.UK, como fazer protótipos](https://www.gov.uk/service-manual/design/making-prototypes)
## 2. Quando vale arrumar antes
Martin Fowler faz a conta da dívida técnica. Uma mudança levaria quatro dias num código limpo, e leva seis no confuso. Arrumar custa cinco. Para uma mudança só, não compensa. Se vêm mais duas parecidas, compensa arrumar primeiro.

**O que fazer:** antes de arrumar, pergunte quantas mudanças ainda vão passar por aquele pedaço. Arrume o que está no caminho.

**Fonte:** [Martin Fowler, *Technical Debt*](https://martinfowler.com/bliki/TechnicalDebt.html)
## 3. O pedido por mensagem
**Exemplo nosso:** a dona da padaria queria um aplicativo com escolha de horário. Antes, recebeu pedidos por um formulário, durante duas semanas. O horário era opcional, e ninguém o preencheu. Foi uma tela a menos.

**O que fazer:** escolha a parte mais cara do seu projeto e invente um jeito de testá-la sem programar.

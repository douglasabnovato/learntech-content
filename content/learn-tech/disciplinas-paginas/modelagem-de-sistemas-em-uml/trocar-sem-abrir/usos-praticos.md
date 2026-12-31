# Trocar sem abrir: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O mesmo encaixe para vários bancos
Em Python, quem escreve a ligação com um banco de dados segue um documento comum, a PEP 249. Ela foi feita para os módulos se parecerem, e para o código passar de um banco a outro com menos trabalho.

**O que fazer:** antes de escolher uma biblioteca, veja se ela segue o combinado comum da linguagem. E leia o que o combinado deixa em aberto: ali, até o sinal que marca um valor no SQL pode mudar.

**Fonte:** [Python, PEP 249 (em inglês)](https://peps.python.org/pep-0249/)
## 2. O número que avisa da quebra
No Versionamento Semântico, a versão tem três números. O primeiro sobe quando a mudança é incompatível, o segundo quando chega algo novo sem quebrar, e o terceiro quando se corrige uma falha.

**O que fazer:** o combinado da sua peça mudou? Pergunte se quem já usa precisa mexer em alguma coisa. Se precisa, suba o primeiro número e escreva o que fazer.

**Fonte:** [Versionamento Semântico 2.0.0](https://semver.org/lang/pt-BR/)
## 3. A peça falsa de sexta-feira
**Exemplo nosso, inventado:** a equipe queria testar o lembrete sem gastar mensagens. Escreveu uma peça que só anota o texto numa lista. O teste passou a rodar em um segundo, e achou um nome errado.

**O que fazer:** para cada serviço pago, tenha uma peça falsa que cumpra o mesmo combinado. Rode nela o mesmo teste que você roda na verdadeira.

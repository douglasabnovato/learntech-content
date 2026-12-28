# O segredo não mora no aplicativo: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O segredo que saiu no relatório
O manual de segurança do React Native alerta para o vazamento sem querer: dados sensíveis de um formulário guardados junto com o estado, ou códigos de sessão mandados ao serviço que registra erros.

**O que fazer:** abra o último erro registrado pelo seu app e leia tudo o que foi junto. Tire o que identifica ou autoriza alguém.

**Fonte:** [React Native, segurança](https://reactnative.dev/docs/security)
## 2. Um roteiro para revisar
O MASVS, do OWASP, divide a segurança de um app em grupos, como guarda dos dados, criptografia, entrada, rede e privacidade. Serve a quem projeta, a quem programa e a quem testa.

**O que fazer:** faça uma tabela com os grupos e escreva uma frase do seu app em cada um. O grupo sem frase é por onde começar.

**Fonte:** [OWASP, MASVS](https://mas.owasp.org/MASVS/)
## 3. O desconto na tela
**Exemplo nosso:** o app da papelaria calcula o desconto e manda o preço final ao servidor. Um cliente curioso troca o número no caminho e compra uma mochila por um real. O servidor aceitou porque confiou na conta do app.

**O que fazer:** mande ao servidor só o código do produto e a quantidade. O preço e o desconto saem de lá.

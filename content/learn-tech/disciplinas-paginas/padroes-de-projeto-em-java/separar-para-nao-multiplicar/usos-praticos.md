# Separar para não multiplicar: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O número que engana no teste
Em Java, `Integer.valueOf` reaproveita os objetos de −128 a 127 e pode reaproveitar outros. Com 100, `==` dá certo; com 1.000, pode dar errado.

**O que fazer:** compare objetos `Integer` com `equals`. No teste, use um número grande também: o pequeno esconde o defeito.

**Fonte:** [Java 21, Integer (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html)
## 2. O programa de um lado, o banco do outro
O `DriverManager` do Java cuida de um conjunto de *drivers*, as peças que falam com cada banco. O programa e os *drivers* crescem separados. Hoje, o manual prefere que a conexão venha de um `DataSource`.

**O que fazer:** deixe o nome do banco e do *driver* na configuração. No resto do código, use só as formas comuns, como `Connection`.

**Fonte:** [Java 21, DriverManager (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/java/sql/DriverManager.html)
## 3. Cinco mil pontos, um ícone
**Exemplo nosso, inventado:** um mapa guardava o desenho do ícone em cada uma das 5.000 paradas de ônibus. Passou a guardar um desenho só, e cada parada ficou com a posição e o nome.

**O que fazer:** meça a memória primeiro. Se ela for o problema, separe o que se repete do que é de cada um.

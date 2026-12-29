# Um balcão na frente, uma caixa dentro da outra: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Um só para o cliente chamar
O tutorial do Jakarta EE sugere um componente de sessão com estado quando ele fica entre o cliente e as outras peças e mostra uma visão simplificada. É a ideia da fachada, sem o nome.

**O que fazer:** se a tela chama três serviços para um pedido só, crie uma função com o nome do pedido. A tela passa a chamar uma coisa.

**Fonte:** [Jakarta EE, o que é um EJB (em inglês)](https://jakarta.ee/learn/docs/jakartaee-tutorial/current/entbeans/ejb-intro/ejb-intro.html)
## 2. Pastas dentro de pastas
O Java percorre uma árvore de pastas por você. O seu código é chamado antes de cada pasta, em cada arquivo e depois de cada pasta. Pasta dentro de pasta é um composto.

**O que fazer:** para somar o tamanho de uma pasta, some no aviso de cada arquivo. Não escreva o vai e vem entre as pastas à mão.

**Fonte:** [Java 21, FileVisitor (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/FileVisitor.html)
## 3. O balcão que virou o programa
**Exemplo nosso, inventado:** a classe `Atendimento` começou com um método e, dois anos depois, tinha 40, com regra de multa e de sorteio. Toda mudança passava por ela.

**O que fazer:** uma vez por mês, leia os métodos da sua fachada. Se um deles faz conta, leve a conta para a peça dona do assunto.

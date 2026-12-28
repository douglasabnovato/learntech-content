# Objetos no banco de dados

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- O **JDBC** é o contrato do Java para falar com qualquer banco relacional. Cada banco traz o seu **driver**.
- Você manda o SQL com **lugares vazios** e preenche os valores à parte.
- O **DAO** junta todo o SQL sobre um assunto numa classe só.
- O **JPA** escreve quase todo o SQL por você, a partir de marcas na classe. O banco continua lá.

## Os quatro objetos do JDBC
| Objeto | Papel |
|---|---|
| `Connection` | a conversa com o banco, e também a transação |
| `PreparedStatement` | um comando SQL com lugares para os valores |
| `ResultSet` | a resposta, lida linha por linha |
| `SQLException` | o que vem quando algo falha |

Repare: os três primeiros são **interfaces**, do [capítulo 4](/disciplinas/orientacao-a-objetos/classes-abstratas-e-interfaces). O seu programa conhece o contrato. Quem o cumpre é o driver, um `.jar` do fabricante do banco.

```java
try (Connection conexao = DriverManager.getConnection(endereco, usuario, senha)) {
    AlunoDao alunos = new AlunoDaoJdbc(conexao);
    …
}
```
- O endereço diz qual banco: `jdbc:postgresql://localhost/escola`, por exemplo.
- O driver precisa estar junto do programa. O Java o acha sozinho. Código antigo tem uma linha `Class.forName("…")` para isso, e hoje ela costuma sobrar.
- A senha não vai no código. Ela vem de uma configuração que não é publicada.

## Consultar
```java
try (PreparedStatement comando = conexao.prepareStatement(
        "SELECT matricula, nome, entrada FROM aluno WHERE matricula = ?")) {
    comando.setString(1, matricula);
    try (ResultSet linhas = comando.executeQuery()) {
        while (linhas.next()) {
            String nome = linhas.getString("nome");
        }
    }
}
```
- Os lugares são contados a partir de **1**.
- O `ResultSet` começa **antes** da primeira linha. O `next` anda e diz se havia mais uma.
- Uma coluna vazia no banco é `NULL`. O `getInt` devolve 0 nesse caso. Para separar o zero do vazio, pergunte `linhas.wasNull()` logo depois.

Para mudar dados, use `executeUpdate`. Ele devolve **quantas linhas** mudaram. Zero não é erro: quer dizer que ninguém combinou com o `WHERE`.

### Nunca cole o valor no comando
```java
"… WHERE nome = '" + nome + "'"   // errado
```
Se o nome vier com uma aspa, o texto vira SQL. É a **injeção de SQL**: uma busca por nome pode devolver a tabela inteira. Com `?`, o valor nunca é lido como comando. E um nome como D'Ávila deixa de quebrar o programa.

O `?` só serve para valores. Se quem usa escolhe a coluna da ordenação, compare a escolha com uma lista sua de nomes permitidos.

## Tudo ou nada
Por padrão, cada comando é confirmado sozinho, na hora. Quando duas mudanças só fazem sentido juntas, abra uma **transação**:
```java
conexao.setAutoCommit(false);
try {
    // várias mudanças
    conexao.commit();
} catch (SQLException | RuntimeException e) {
    conexao.rollback();
    throw e;
}
```
- `commit` confirma todas. `rollback` desfaz todas.
- Não feche com algo pendente. A documentação avisa que o resultado depende do banco.
- Transação curta: não espere uma resposta de quem usa no meio dela.

## DAO: o SQL num lugar só
DAO quer dizer objeto de acesso a dados. É uma interface com o que o programa pode pedir:
```java
public interface AlunoDao {
    void incluir(Aluno aluno);
    Optional<Aluno> buscar(String matricula);
    List<Aluno> listar();
    boolean alterar(Aluno aluno);
    boolean excluir(String matricula);
}
```
O que se ganha:
- Mudou uma coluna? Um arquivo para mexer.
- O resto do programa não vê `ResultSet` nem `SQLException`. O DAO troca por uma exceção nossa, com a causa dentro.
- Nos testes, dá para usar outro que cumpra a mesma interface.

## De linha para objeto, e de volta
| No banco | No programa |
|---|---|
| tabela | classe |
| linha | objeto |
| coluna | campo |
| chave primária | o que diz que dois objetos são o mesmo aluno |
| chave estrangeira | uma referência, ou uma lista |

As duas primeiras são fáceis. O resto dá trabalho: uma lista não cabe numa coluna, e herança não existe em tabela. Essa tradução se chama **mapeamento objeto-relacional**.

O `Mapeador` do capítulo mostra o começo da ideia. Ele lê as marcas da classe e escreve o comando:
```java
@Tabela("aluno")
public record Aluno(@Chave String matricula, String nome, int entrada) { }

new Mapeador<>(Aluno.class).buscar();
// SELECT matricula, nome, entrada FROM aluno WHERE matricula = ?
```

## JPA
O JPA, hoje com o nome de Jakarta Persistence, é o contrato do Java para isso. Quem o cumpre é uma biblioteca, como o Hibernate ou o EclipseLink.
```java
@Entity
@Table(name = "aluno")
public class Aluno {
    @Id
    private String matricula;
    private String nome;

    protected Aluno() { }   // o JPA precisa deste
    …
}
```
A classe precisa de um construtor sem parâmetros. Por isso, e porque os campos vão mudar, um `record` não serve de entidade.

| Quero | Com o `EntityManager` |
|---|---|
| incluir | `em.persist(aluno)` |
| buscar pela chave | `em.find(Aluno.class, "A1")` |
| alterar | mude o objeto dentro da transação |
| excluir | `em.remove(aluno)` |
| perguntar | `em.createQuery("select a from Aluno a where a.entrada = :ano", Aluno.class)` |

A linha do **alterar** é a que mais surpreende. O `EntityManager` acompanha os objetos que entregou. Na confirmação, ele vê o que mudou e escreve o `UPDATE`.

A pergunta usa os nomes das **classes** e dos **campos**, e não os da tabela. E `:ano` é o `?` com nome: a regra contra a injeção é a mesma.

### O cuidado: consultas que você não vê
Uma turma tem uma lista de alunos. O JPA pode buscá-la só quando você tocar nela. Num laço por 100 turmas, isso vira 101 consultas. No seu computador, passa. Com o banco do outro lado da rede, a tela demora.

Peça para ver o SQL que ele escreve enquanto desenvolve, e traga junto o que vai usar, com `join fetch`.

### Qual usar?
| Situação | Caminho |
|---|---|
| poucas consultas, ou consultas difíceis | JDBC com DAO |
| muitas telas de cadastro sobre muitas tabelas | JPA |
| um relatório pesado num sistema com JPA | SQL direto, só nele |

Nos três, saber SQL continua sendo preciso.

A [demonstração](/laboratorio/objetos-no-banco-de-dados) mostra a consulta, a transação e os erros mais comuns.

## Para conferir se entendeu
1. Por que trocar de banco não obriga a reescrever o programa inteiro?
2. O `executeUpdate` devolveu 0. O que aconteceu?
3. Num sistema com JPA, alguém mudou o nome de um aluno e nunca chamou um método de gravar. O nome mudou no banco?

<details>
<summary>Respostas</summary>

1. O programa usa as interfaces do JDBC, e o driver novo as cumpre. Ainda assim, confira o SQL: cada banco tem as suas diferenças.
2. O comando rodou e nenhuma linha combinou com a condição.
3. Mudou, se o objeto veio do `EntityManager` e a mudança foi dentro de uma transação confirmada.

</details>

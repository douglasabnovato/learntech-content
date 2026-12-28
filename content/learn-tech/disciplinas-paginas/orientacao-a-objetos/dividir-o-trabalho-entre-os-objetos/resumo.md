# Dividir o trabalho entre os objetos

Os exemplos estão em Java.

## A ideia do capítulo em quatro linhas
- **Delegar** é pedir a outro objeto a parte do trabalho que é dele.
- **Coesão** mede o quanto as partes de uma classe servem para a mesma coisa. Queremos muita.
- **Acoplamento** mede o quanto uma classe depende das outras. Queremos pouco.
- As três ideias respondem à mesma pergunta: **quem deve fazer isto?**

## O problema
Uma loja aluga bicicletas. A primeira versão tem uma classe só, a `Loja`. Ela calcula o preço, guarda o dinheiro, escreve o aviso e envia a mensagem.

Funciona. Mas mudar o preço, trocar o jeito de avisar ou acertar o caixa são mudanças na mesma classe. E ninguém consegue testar o preço sem mandar mensagem para um cliente.

## Delegação
```java
public class Aluguel {
    private final int horas;
    private Tarifa tarifa;

    public int valor() {
        return tarifa.valor(horas);
    }
}
```
O aluguel recebe o pedido e **passa adiante** a parte que não é dele. Quem pediu não fica sabendo.

São duas coisas juntas: o aluguel **tem** uma tarifa num campo, como no [capítulo 2](/disciplinas/orientacao-a-objetos/objetos-que-trabalham-juntos), e pede a ela pelo contrato, como no [capítulo 4](/disciplinas/orientacao-a-objetos/classes-abstratas-e-interfaces).

### Trocar a peça
```java
Tarifa c = new ComTeto(new PorHora(8), 40);
a.trocar(c);
```
O aluguel é o mesmo objeto, e passou a cobrar de outro jeito. Com herança isso não dá: a classe de um objeto é escolhida no `new` e não muda mais.

A `ComTeto` também delega. Ela pede a conta à tarifa de dentro e só cuida do limite. Assim, regras pequenas se juntam sem uma classe para cada combinação.

### Delegar ou herdar?
| \ | Herdar | Delegar |
|---|---|---|
| A frase | a filha **é um** tipo da mãe | o objeto **tem** alguém que faz |
| Quem usa enxerga | todos os métodos públicos da mãe | só o que você escolher |
| Trocar com o programa rodando | não | sim |
| Quanto escrever | pouco | um método para cada pedido repassado |
| Depende de como o outro é por dentro | sim, muitas vezes | não |

A última linha engana muita gente. Um caderno tem `anotar` e `anotarTodas`. Uma filha quer contar as anotações e soma nos dois métodos. O resultado sai dobrado, porque o `anotarTodas` da mãe chama `anotar`, e quem roda é o da filha. O código dela só fica certo para quem leu a mãe por dentro.

Com delegação, o caderno de dentro usa os métodos dele, e a conta sai certa.

**O outro lado:** a peça não chama de volta. Se o objeto de fora muda um método, os outros métodos da peça continuam usando o original. A demonstração mostra os dois casos.

## Coesão
Uma classe é **coesa** quando tudo nela trata do mesmo assunto. Três perguntas ajudam:
1. **O nome diz tudo?** Se só dá para explicar com "e também", são duas.
2. **Por que ela mudaria?** Um motivo é bom. Preço, dinheiro e mensagem são três.
3. **Quem usa quais campos?** Ligue cada método aos campos que ele usa. Se sobram grupos que não se falam, há duas classes numa só.

| Método | Campos que usa |
|---|---|
| `receber` | `gaveta`, `entradas` |
| `avisar` | `remetente`, `senha` |

São dois grupos. Daí saem `Caixa` e `Avisador`.

A terceira pergunta é uma pista, e não uma sentença. Uma classe que só guarda dados, com um método para cada campo, dá vários grupos e pode estar certa.

## Acoplamento
Uma classe depende de outra quando usa o nome dela. Alguma dependência sempre existe: objetos que não se falam não fazem nada juntos. O que importa é **de quem** e **de quanto**.

| Como a `Loja` usa o aviso | O que a obriga a mudar |
|---|---|
| mexe nos campos do objeto | qualquer mudança por dentro dele |
| cria com `new AvisoNaTela()` | trocar o jeito de avisar |
| recebe um `Avisador` no construtor | só a mudança do contrato |

A tabela vai do pior para o melhor. No último jeito, a loja **recebe** a peça pronta, e quem monta o programa escolhe qual. Isso se chama **injeção de dependência**. No teste, entra um avisador que só guarda os textos.

### Fale com o vizinho
Imagine um caixa que guarda o dinheiro num objeto `Gaveta` e entrega a gaveta a quem pedir.
```java
caixa.getGaveta().tirar(5);   // ruim
caixa.pagar(5);               // melhor
```
Na primeira linha, quem chama precisa saber que o caixa tem uma gaveta, e que ela tem um `tirar`. Pior: o registro de saídas do caixa não muda, e as contas deixam de bater. Na segunda, o caixa acerta os dois lados.

A regra tem nome: **lei de Demeter**. Peça ao objeto que você conhece, e não ao que está dentro dele. Ela não proíbe todo ponto seguido de ponto: em `texto.trim().toLowerCase()`, cada resposta é um texto novo, e ninguém mexe por dentro de ninguém.

### Dois que dependem um do outro
Se `Aluguel` conhece `Loja` e `Loja` conhece `Aluguel`, não dá para usar, testar ou mudar uma sem a outra. Quase sempre basta um dos lados: a loja recebe o aluguel, e o aluguel nem sabe que existe loja.

## Um cuidado: não divida demais
Cada classe nova é mais um nome para aprender e mais um arquivo para abrir. Uma classe que só repassa todos os pedidos, sem acrescentar nada, pode sair.

Divida quando há um motivo: duas partes que mudam por razões diferentes, uma peça que você quer trocar ou algo que você quer testar sozinho.

A [demonstração](/laboratorio/dividir-o-trabalho-entre-os-objetos) mostra os pedidos passando de um objeto para outro, e os três erros deste capítulo.

## Para conferir se entendeu
1. Em `return tarifa.valor(horas);`, quem delega e quem faz a conta?
2. Uma classe com muita coesão pode ter muito acoplamento?
3. Por que receber o `Avisador` no construtor ajuda a testar?

<details>
<summary>Respostas</summary>

1. O aluguel delega. A tarifa faz a conta.
2. Pode. Ela trata de um assunto só, mas cria e conhece muitas classes para isso. São duas medidas diferentes.
3. Porque o teste entrega um avisador que guarda o texto, e nada é enviado.

</details>

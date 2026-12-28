# Dividir o trabalho entre os objetos: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

## Delegação

### 1. Quem faz a conta?
**Enunciado.** Um aluguel de 4 horas tem uma tarifa `PorHora(9)`. Quanto vale? Diga também que objeto recebe cada pedido.

**Resolução.** O pedido `valor()` chega ao aluguel. Ele chama `tarifa.valor(4)`. A tarifa faz 9 · 4.

**Resposta:** 36 reais. O aluguel recebe o pedido, e a tarifa faz a conta.

### 2. Um teto por cima
**Enunciado.** A tarifa é `new ComTeto(new PorHora(9), 50)`. Quanto custam 4, 5, 6 e 10 horas? E se essa tarifa entrar em outra, com teto 30, quanto custam 4 horas?

**Resolução.** Sem o teto, seriam 36, 45, 54 e 90. O que passa de 50 vira 50. No segundo caso, a de dentro responde 36, e a de fora corta em 30.

**Resposta:** 36, 45, 50 e 50. Com o segundo teto, 30.

### 3. A conta dobrada
**Enunciado.** Num `CadernoHerdado` vazio, rodam `anotar("a")` e depois `anotarTodas(List.of("b", "c", "d"))`. Quantas linhas ele tem, e quanto diz `getAnotadas()`?

**Resolução.** O `anotar` soma 1. O `anotarTodas` soma 3 e chama o da mãe, que chama `anotar` 3 vezes. Como o objeto é da filha, cada chamada soma mais 1. Dá 1 + 3 + 3.

**Resposta:** 4 linhas, e a conta diz 7.

### 4. Consertar sem conhecer a mãe
**Enunciado.** Alguém consertou o exercício 3 tirando a soma do `anotarTodas` da filha. Agora a conta dá certo. O que ainda pode dar errado?

**Resolução.** O conserto conta com um detalhe: o `anotarTodas` da mãe chama `anotar`. Se um dia a mãe puser as linhas direto na lista, por ser mais rápido, a filha deixa de contar, e ninguém mexeu nela.

**Resposta.** Continua preso ao que a mãe faz por dentro. Com delegação, como no `CadernoContado`, isso não importa.

### 5. A peça que não chama de volta
**Enunciado.** Um `Gritado` guarda um `Caderno` e escreve tudo em maiúsculas. O `anotar` está certo, mas o que chega por `anotarTodas` sai em minúsculas. Conserte.
```java
void anotar(String s) { caderno.anotar(s.toUpperCase()); }
void anotarTodas(List<String> n) { caderno.anotarTodas(n); }
```
**Resolução.** O caderno de dentro usa o `anotar` dele, e não conhece o `Gritado`. Quem precisa trocar as letras é o objeto de fora:
```java
void anotarTodas(List<String> n) {
    for (String s : n) {
        anotar(s);
    }
}
```
**Resposta.** O `anotarTodas` passa cada linha pelo `anotar` do próprio `Gritado`.

## Coesão

### 6. Achar os grupos
**Enunciado.** Uma classe `Boletim` tem quatro métodos. `somar` e `media` usam o campo `notas`. `imprimir` usa `fonte` e `margem`. `ajustar` usa `margem`. Quantas classes há aqui?

**Resolução.** `somar` e `media` se ligam por `notas`. `imprimir` e `ajustar` se ligam por `margem`. Entre os dois grupos não há nada em comum.

**Resposta:** duas. Uma cuida das notas, e a outra, da impressão.

### 7. Um grupo que parece dois
**Enunciado.** Numa classe `Painel`, `entrar` usa o campo `fila`, `chamar` usa `fila` e chama o método `tocar`, e `tocar` usa `volume`. São dois grupos?

**Resolução.** Os campos sozinhos dariam dois grupos: `fila` e `volume`. Mas `chamar` chama `tocar`, e isso também liga os dois.

**Resposta:** um grupo só. Mesmo assim, vale a segunda pergunta: a fila e o som mudam por motivos diferentes? Se sim, `chamar` pode delegar o som a outro objeto.

### 8. O nome entrega
**Enunciado.** Que problema os nomes `Utilidades`, `GerenteGeral` e `ClienteEImpressao` sugerem?

**Resposta.** Nenhum diz um assunto só. `Utilidades` vira gaveta de tudo. `GerenteGeral` tende a fazer o trabalho dos outros. `ClienteEImpressao` já confessa que são duas classes. O nome não prova nada, mas é o primeiro lugar para olhar.

## Acoplamento

### 9. O new escondido
**Enunciado.** Esta loja sempre manda mensagem, até no teste. Conserte.
```java
class Loja {
    private final Avisador avisador = new AvisoPorCelular();
}
```
**Resolução.** A loja pede um `Avisador`, mas escolhe a classe sozinha. A escolha tem de vir de fora:
```java
class Loja {
    private final Avisador avisador;

    Loja(Avisador avisador) {
        this.avisador = avisador;
    }
}
```
**Resposta.** O programa cria `new Loja(new AvisoPorCelular())`, e o teste cria `new Loja(new AvisoGuardado())`.

### 10. A corrente de pontos
**Enunciado.** O que há de ruim nesta linha, e como fica melhor?
```java
aluguel.getCliente().getCarteira().tirar(aluguel.valor());
```
**Resolução.** Quem escreveu conhece três classes e mexe na carteira de outra pessoa. Se o cliente passar a pagar com cartão, esta linha quebra. O cliente é quem sabe como paga.

**Resposta.** `aluguel.getCliente().pagar(aluguel.valor());`, ou um método `cobrar()` no aluguel, que faz esse pedido ao cliente.

### 11. Herdar ou delegar?
**Enunciado.** Escolha para cada caso: (a) uma `BicicletaEletrica` e a `Bicicleta`; (b) um `Aluguel` que precisa somar horas e a classe `Calculadora`; (c) uma `FilaDeEspera` e o `ArrayList`.

**Resolução.** Faça a frase do capítulo 3: um é um tipo do outro?

**Resposta.** (a) Herdar pode servir: ela é uma bicicleta em qualquer situação. (b) Delegar: um aluguel não é uma calculadora. (c) Delegar: numa fila ninguém entra no meio, e o `ArrayList` deixa.

### 12. O que só repassa
**Enunciado.** Esta classe deve ficar?
```java
class GerenteDeTarifa {
    private final Tarifa tarifa;
    GerenteDeTarifa(Tarifa tarifa) { this.tarifa = tarifa; }
    int valor(int horas) { return tarifa.valor(horas); }
}
```
**Resolução.** Ela repassa o único pedido e não acrescenta nada. Quem tem o gerente podia ter a tarifa.

**Resposta.** Não. A `ComTeto` tem a mesma forma, mas acrescenta o limite, e por isso se paga.

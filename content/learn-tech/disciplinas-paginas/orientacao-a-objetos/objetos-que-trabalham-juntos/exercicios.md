# Objetos que trabalham juntos: exercícios resolvidos

Algumas respostas citam uma classe ou um método pelo nome. O código inteiro deles entra nesta página quando terminar de ser compilado e testado.

Nos exercícios, `Sol 200` quer dizer: a faixa Sol, com 200 segundos.

## Vetores

### 1. Contar o que foi criado
**Enunciado.** Quantos objetos existem depois destas linhas? Conte o vetor também, e não conte os textos.
```java
Faixa[] v = new Faixa[5];
v[0] = new Faixa("Sol", 200);
v[1] = v[0];
```
**Resposta.** Dois: o vetor e a faixa Sol. Os lugares 0 e 1 chegam na mesma faixa, e os outros três valem `null`.

### 2. O limite do laço
**Enunciado.** O vetor tem 10 lugares, e `quantas` vale 4. Qual laço visita só as faixas que existem?
- a) `i < v.length`
- b) `i <= quantas`
- c) `i < quantas`

**Resolução.** As faixas estão nas posições de 0 a 3. O (a) vai até a 9, e o (b) vai até a 4. Os dois encontram `null`.

**Resposta:** c.

### 3. Adicionar com cuidado
**Enunciado.** Escreva o `adicionar` para um vetor de tamanho fixo. Ele responde se coube.

**Resolução.**
```java
public boolean adicionar(Faixa f) {
    if (quantas == v.length) {
        return false;
    }
    v[quantas] = f;
    quantas++;
    return true;
}
```
**Resposta.** O limite é `v.length`, e não um número repetido no código. Se o tamanho mudar, o método continua certo.

## Listas

### 4. Seguir as posições
**Enunciado.** Que faixas ficam, e em que ordem?
```java
faixas.add(sol);
faixas.add(mar);
faixas.add(lua);
faixas.remove(0);
faixas.add(0, eco);
faixas.set(1, sol);
```
**Resolução.**

| Depois de | Lista |
|---|---|
| três `add` | Sol, Mar, Lua |
| `remove(0)` | Mar, Lua |
| `add(0, eco)` | Eco, Mar, Lua |
| `set(1, sol)` | Eco, Sol, Lua |

**Resposta:** Eco, Sol, Lua.

### 5. O recorde esquecido
**Enunciado.** A lista é Lua 240, Sol 200, Mar 90. O programa compara com `recorde`, que começa em 0, e nunca muda o `recorde`. Que faixa ele responde?

**Resolução.** Toda faixa tem mais de 0 segundos. Então cada uma toma o lugar da anterior.

**Resposta:** Mar, a última. Se a mais longa estivesse no fim, o erro não apareceria. Por isso, teste com o maior em posições diferentes.

### 6. Tirar as curtas
**Enunciado.** A lista é Mar 90, Eco 60, Sol 200, Fim 30. O laço vai de `i = 0` para a frente e tira as menores que 100, sem corrigir o `i`. O que sobra?

**Resolução.**

| i | Lista antes | O que faz |
|---|---|---|
| 0 | Mar, Eco, Sol, Fim | tira a Mar |
| 1 | Eco, Sol, Fim | a Sol fica |
| 2 | Eco, Sol, Fim | tira a Fim |

**Resposta:** Eco e Sol. A Eco devia ter saído. Um conserto é andar de trás para a frente: assim, quem muda de posição já foi olhado.

### 7. Procurar sem achar
**Enunciado.** O que há de errado aqui?
```java
System.out.println(p.buscar("Vento").getSegundos());
```
**Resposta.** Se a faixa não existir, `buscar` responde `null`, e o programa para com `NullPointerException`. Guarde a resposta numa variável e confira antes de usar.

## Objetos juntos

### 8. A mesma faixa em duas listas
**Enunciado.** `viagem` tem Sol 200 e Mar 90. `festa` tem a **mesma** Sol. Faça `sol.renomear("Sol 2")` e depois `viagem.remover("Sol 2")`. O que cada uma tem?

**Resolução.** O título muda no objeto, que é um só. A remoção tira a referência da `viagem`.

**Resposta:** `viagem` tem Mar. `festa` tem Sol 2.

### 9. Comparar duas playlists
**Enunciado.** `viagem` tem Sol 200 e Mar 90. `festa` tem Lua 240. Qual dura mais, e quanto?

**Resolução.** `viagem.duracao()` devolve 290. `festa.duracao()` devolve 240.

**Resposta:** a `viagem`, por 50 segundos. Só dá para subtrair porque o método **devolve** o total.

### 10. Onde mora o método?
**Enunciado.** O sistema precisa dizer se uma faixa é curta, com menos de 100 segundos. O método `ehCurta()` fica na `Faixa` ou na `Playlist`?

**Resposta.** Na `Faixa`, porque a resposta só depende dela. Se cada playlist pudesse ter o seu limite, o limite seria um dado da playlist, e o método ficaria nela.

### 11. Agregação ou composição?
**Enunciado.** Classifique: a) uma turma e os alunos; b) um pedido e as linhas do pedido; c) uma biblioteca e os livros.

**Resposta.** a) Agregação: o aluno existe sem a turma e pode estar em várias. b) Composição: a linha não faz sentido fora daquele pedido. c) Em geral, agregação. A resposta depende do sistema, e o importante é saber justificar.

### 12. A cópia protege tudo?
**Enunciado.** `getFaixas()` devolve `List.copyOf(faixas)`. Quem recebe ainda consegue mudar alguma coisa da playlist?

**Resposta.** Não consegue pôr nem tirar faixas. Mas as faixas são as mesmas: `p.getFaixas().get(0).renomear("X")` muda o título dentro da playlist. Para impedir isso, a `Faixa` precisaria não ter métodos que a mudam.

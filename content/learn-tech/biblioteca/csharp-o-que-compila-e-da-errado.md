# C#: quatro armadilhas que compilam e dão errado

**O que é.** Quatro linhas de C# que o compilador aceita e que não fazem o que parecem, com um exemplo que evita todas.

**Para quem.** Quem conhece lógica e quer entrar em C#.

**O que foi lido.** A primeira parte de um treinamento de .NET de 2013, até as condições. Nada foi copiado: as explicações, o exemplo e os exercícios são nossos.

## A ideia central: compilar não é acertar
C# exige que cada variável tenha um tipo. Isso evita muitos erros, mas não todos. O compilador confere se a conta **pode** ser feita, e não se é a conta que você queria. O resto é com você: rodar, olhar o resultado e testar o limite.

## Quatro armadilhas
### Somar ou juntar?
```csharp
int x = 2, y = 3;
Console.WriteLine("x + y = " + x + y);   // x + y = 23
Console.WriteLine("x + y = " + (x + y)); // x + y = 5
```

O `+` é lido da esquerda para a direita. Depois de um texto, ele junta. Use parênteses.

### A condição impossível
"Avise se o número não está entre 1 e 3."

```csharp
if (n < 1 && n > 3) Console.WriteLine("fora"); // nunca acontece
if (n < 1 || n > 3) Console.WriteLine("fora"); // certo
```

Nenhum número é menor que 1 **e** maior que 3 ao mesmo tempo.

### Divisão de inteiros
```csharp
Console.WriteLine(7 / 2);   // 3
Console.WriteLine(7 / 2.0); // 3,5 no Windows em português
```

Entre dois inteiros, a parte quebrada some: o resultado é [arredondado para zero](https://learn.microsoft.com/pt-br/dotnet/csharp/language-reference/operators/arithmetic-operators). Basta um dos lados ter casa decimal para a conta mudar.

### O número que dá a volta
`byte` vai de 0 a 255. Quem vai de −128 a 127 é o `sbyte`. Somar 1 a um `byte` com 255 volta a 0, sem erro:

```csharp
byte b = 255; b++; Console.WriteLine(b); // 0
```

É o padrão da linguagem. Dentro de um bloco [`checked`](https://learn.microsoft.com/pt-br/dotnet/csharp/language-reference/statements/checked-and-unchecked), a mesma conta para com um erro, em vez de seguir com o número errado.

## Exemplo completo: o resumo das notas
**Leia uma lista de notas e diga a média, a maior e quantas passaram de 6.** Trate a lista vazia.

```csharp
using System;

public static class Notas
{
    public static string Resumir(decimal[] notas)
    {
        if (notas == null || notas.Length == 0) return "Sem notas";
        decimal soma = 0, maior = notas[0];
        int acima = 0;
        foreach (decimal nota in notas)
        {
            soma += nota;
            if (nota > maior) maior = nota;
            if (nota > 6) acima++;
        }
        return "Media " + (soma / notas.Length) + ", maior " + maior + ", acima de 6: " + acima;
    }
}
```

Com `{ 5m, 8m, 6m, 9m }`, a resposta é `Media 7, maior 9, acima de 6: 2`. Três cuidados:

1. **A lista vazia vem antes.** Sem isso, `notas[0]` não existe, e o programa para na segunda linha.
2. **`maior` começa na primeira nota,** e não em zero. O exercício 7 mostra por quê.
3. **`soma` é `decimal`,** e a divisão guarda as casas. Com `int`, a média de 7 e 8 seria 7.

## O que mudou desde 2013
O .NET de hoje é multiplataforma: roda em vários sistemas operacionais, e não só no Windows. Um projeto pode ser compilado no terminal, com `dotnet build`. Comece pela [Introdução ao .NET](https://learn.microsoft.com/pt-br/dotnet/core/introduction), na Microsoft Learn.

## Treinamento que seleciona
Quando o curso também escolhe pessoas, observam como você pergunta, testa e explica. Resolver em silêncio e errar o limite pesa mais que perguntar.

## Exercícios resolvidos
### 1. O que aparece em cada linha?

```csharp
Console.WriteLine("Total: " + 5 + 3);
Console.WriteLine(5 + 3 + " itens");
```

<details>
<summary>Resposta do exercício 1</summary>

`Total: 53` e `8 itens`. Na segunda, os dois números vêm antes do texto, e a soma acontece primeiro.

</details>

### 2. Quanto dá `-7 / 2`? E `-7 % 2`?

<details>
<summary>Resposta do exercício 2</summary>

**−3** e **−1**. A divisão arredonda para zero, e não para baixo. O resto fica com o sinal do primeiro número: −3 × 2 − 1 = −7.

</details>

### 3. Este teste de ímpar falha para qual número?

```csharp
static bool Impar(int n) { return n % 2 == 1; }
```

<details>
<summary>Resposta do exercício 3</summary>

Para os ímpares **negativos**: `-7 % 2` é −1, e não 1. Pergunte se o resto é diferente de zero:

```csharp
static bool ImparCerto(int n) { return n % 2 != 0; }
```

</details>

### 4. `double media = 7 / 2;` guarda quanto?

<details>
<summary>Resposta do exercício 4</summary>

**3**. A conta é feita entre inteiros, e só o resultado vira `double`. Escreva `7 / 2.0`; com variáveis, `(double)soma / quantidade`.

</details>

### 5. "Avise se a idade está fora de 18 a 65." Escreva de dois jeitos.

<details>
<summary>Resposta do exercício 5</summary>

`idade < 18 || idade > 65`, ou o contrário do que é estar dentro: `!(idade >= 18 && idade <= 65)`. Teste com 17, 18, 65 e 66: só o primeiro e o último avisam.

</details>

### 6. Um `byte` guarda 250 e recebe `+= 10`. Quanto fica?

<details>
<summary>Resposta do exercício 6</summary>

**4**. A soma dá 260, e 260 − 256 = 4. Com `checked`, a linha para com `OverflowException`.

</details>

### 7. Numa lista de temperaturas `{ -3, -8 }`, o que acontece se `maior` começar em zero?

<details>
<summary>Resposta do exercício 7</summary>

A resposta sai **0**, que nem está na lista. O certo é **−3**. Comece com o primeiro valor.

</details>

### 8. A regra mudou para "6 ou mais". O que muda no código, e quantas notas passam?

<details>
<summary>Resposta do exercício 8</summary>

O sinal `>` vira `>=`, e passam **3**: 8, 6 e 9. Um sinal decide a nota do limite. Pergunte a regra antes de escrever.

</details>

### 9. O que há de errado neste laço?

```csharp
for (int i = 0; i <= notas.Length; i++) soma += notas[i];
```

<details>
<summary>Resposta do exercício 9</summary>

As posições vão de 0 até `Length - 1`. No último passo, `notas[notas.Length]` não existe, e o programa para com `IndexOutOfRangeException`. Use `<`, ou o `foreach`, que não tem esse limite para errar.

</details>

### 10. `0.1 + 0.2 == 0.3` é verdadeiro?

<details>
<summary>Resposta do exercício 10</summary>

**Falso** com `double`, que guarda esses números em binário, por aproximação. Com `decimal`, `0.1m + 0.2m == 0.3m` é **verdadeiro**. Para dinheiro e notas, use `decimal`.

</details>

## Para fazer hoje
- [ ] Rodei as quatro armadilhas e expliquei cada resultado em voz alta.
- [ ] Testei o meu código com lista vazia, número negativo e o valor do limite.

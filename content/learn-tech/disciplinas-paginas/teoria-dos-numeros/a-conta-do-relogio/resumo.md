# A conta do relógio

São 10 horas. Daqui a 5 horas serão 3. Então 10 + 5 = 3, e ninguém estranha. Num relógio, 15 e 3 são o mesmo lugar. Fazer contas assim, de propósito, resolve em uma linha perguntas sobre números que não cabem na tela.

**Antes de começar:** divisão com resto, do [capítulo 2](/disciplinas/teoria-dos-numeros/o-que-sobra).

## A ideia central: iguais, a menos de voltas
**a ≡ b (mod m)** quer dizer: m divide a − b. Lê-se "a é congruente a b, módulo m". É o mesmo que dizer que os dois deixam o **mesmo resto** por m.

> `29 ≡ 5 (mod 12)`, `-17 ≡ 3 (mod 5)` e `100 ≡ 2 (mod 7)`

Funciona quase como igualdade. Se a ≡ b e c ≡ d, módulo m, então:

- a + c ≡ b + d, e a − c ≡ b − d;
- a·c ≡ b·d;
- aⁿ ≡ bⁿ, para n natural.

**Pode-se trocar cada número pelo resto, a qualquer momento da conta.**

## Exemplo completo: o último algarismo de 7²²²
O último algarismo é o resto por 10.

> `7^2 ≡ -1 (mod 10)`

Então 7²²² = (7²)¹¹¹ ≡ (−1)¹¹¹ = −1 ≡ 9.

> `7^222 ≡ 9 (mod 10)`

São 188 algarismos, e o último é **9**.

## O que não se pode
**Cortar.** 2 × 4 ≡ 2 × 1 (mod 6), porque 8 e 2 deixam o mesmo resto. Mas 4 e 1, não. O certo: se c·a ≡ c·b (mod m), então a ≡ b **(mod m/d)**, com d = mdc(c, m). Só se corta à vontade quando c e m são primos entre si.

**Reduzir o expoente** pelo mesmo m. 2⁵ não é congruente a 2², módulo 3: `2^5 ≡ 2 (mod 3)` e `2^2 ≡ 1 (mod 3)`. O expoente tem outra volta, a do [capítulo 8](/disciplinas/teoria-dos-numeros/potencias-que-voltam).

A [demonstração](/laboratorio/a-conta-do-relogio) acha o último algarismo de 7²²², compara duas linhas da tabela de seis e mostra um corte que engana.

## As classes e o Zₘ
Junte todos os que têm o mesmo resto: é uma **classe residual**. Módulo 3 há três: {…, −3, 0, 3, …}, {…, −2, 1, 4, …} e {…, −1, 2, 5, …}. O conjunto das classes é o **Zₘ**, com m elementos, e nele se soma e multiplica.

Um **sistema completo de resíduos** tem um representante de cada classe: {0, 1, 2}, mas também {−1, 0, 1} ou {9, 4, 11}.

**A tabela do vezes em Z₆:**

| × | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| **2** | 0 | 2 | 4 | 0 | 2 | 4 |
| **3** | 0 | 3 | 0 | 3 | 0 | 3 |
| **5** | 0 | 5 | 4 | 3 | 2 | 1 |

Na linha do 2, 2 × 3 = 0, sem nenhum ser zero, e o 1 não aparece: o 2 **não tem inverso**. Na linha do 5, aparecem todos. Têm inverso os que são **primos com m**. Se m é primo, todos menos o 0.

## Os critérios, em uma linha
`10 ≡ 1 (mod 9)`. Então 10ⁿ ≡ 1, e cada algarismo vale ele mesmo: a **soma**. `10 ≡ -1 (mod 11)`: os sinais **alternam**. Para o 7, `10 ≡ 3 (mod 7)`: os pesos são 1, 3, 2, 6, 4, 5, e repetem. Existe critério. Só não é prático.

## Passo a passo: uma conta gigante
1. Que módulo a pergunta pede? Último algarismo: 10. Dia da semana: 7.
2. Troque a base pelo resto. Negativo pequeno também serve.
3. Procure uma potência que dê 1 ou −1.
4. Divida o expoente por ela.
5. Reduza a cada multiplicação. Nunca deixe crescer.

## Para fazer hoje
Que dia da semana será daqui a 2¹⁰ dias? Sem calculadora.

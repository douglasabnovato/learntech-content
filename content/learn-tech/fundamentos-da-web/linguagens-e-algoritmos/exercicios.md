# Exercícios resolvidos

> Os programas dos exercícios 3 a 8 e as respostas de 2, 9, 10 e 11 são conferidos em testes automáticos. As outras respostas foram feitas à mão. Os programas rodam na [demonstração da aula](/fundamentos-da-web/linguagens-e-algoritmos/demonstracao).

# Linguagens

## 1. Qual é a ferramenta?
**Enunciado.** Diga o que é cada um: a) traduz Assembly para código de máquina; b) traduz o programa inteiro antes de rodar; c) traduz enquanto roda; d) marca o que é título e o que é parágrafo; e) escolhe a cor do título.

**Resposta.** a) assembler; b) compilador; c) interpretador; d) HTML; e) CSS.

## 2. Que tipo de erro?
**Enunciado.** Léxico, sintático ou semântico?
```text
a) idade <- 20 $
b) se idade > 18 escreva "ok" fim_se
c) escreva idade          (a única linha do programa)
d) x <- "3" * 2
```
**Resposta.** a) léxico: `$` não existe na linguagem; b) sintático: falta o `então`; c) semântico: `idade` não recebeu valor; d) semântico: texto não se multiplica.

# Programas

## 3. O maior de dois
**Enunciado.** Leia dois números e mostre o maior. Lembre do empate.

**Resposta.**
```text
leia a, b
se a > b então
  escreva "Maior: ", a
senão
  se b > a então
    escreva "Maior: ", b
  senão
    escreva "São iguais"
  fim_se
fim_se
```
Com 8 e 13, escreve `Maior: 13`.

## 4. A média
**Enunciado.** Leia duas notas, mostre a média e diga se a pessoa passou, com 5 ou mais.

**Resposta.**
```text
leia nota1, nota2
media <- (nota1 + nota2) / 2
escreva "Média: ", media
se media >= 5 então
  escreva "Passou"
senão
  escreva "Não passou"
fim_se
```
Sem os parênteses, só a segunda nota seria dividida: 4 e 7 dariam 7.5, e não 5.5.

## 5. O fatorial
**Enunciado.** Calcule n!, o produto de 1 até n. Quanto dá para 5? E para 0?

**Resposta.**
```text
leia n
resultado <- 1
para i de 2 até n faça
  resultado <- resultado * i
fim_para
escreva n, "! = ", resultado
```
5! = 120. Para 0, a repetição não roda, e fica o 1: certo, porque 0! = 1.

## 6. Par ou ímpar
**Enunciado.** Diga se um número é par.

**Resposta.**
```text
leia n
se n mod 2 = 0 então
  escreva "par"
senão
  escreva "ímpar"
fim_se
```

## 7. Contar caracteres
**Enunciado.** Quantos caracteres tem um texto?

**Resposta.**
```text
leia frase
escreva "A frase tem ", tamanho(frase), " caracteres"
```
`bom dia` tem 7: o espaço conta.

## 8. Rastrear
**Enunciado.** Sem rodar, diga o que aparece.
```text
x <- 1
enquanto x < 20 faça
  x <- x * 3
fim_enquanto
escreva x
```
**Resolução.** x vale 1, 3, 9 e 27. Com 27, a pergunta `x < 20` dá falso.

**Resposta:** 27. A repetição só confere no começo de cada volta, e por isso passa de 20.

# Lógica

## 9. A expressão
**Enunciado.** Com `idade = 16` e `acompanhado = verdadeiro`, quanto vale `idade >= 18 ou (idade >= 14 e acompanhado)`?

**Resolução.** `falso ou (verdadeiro e verdadeiro)` = `falso ou verdadeiro`.

**Resposta:** verdadeiro.

## 10. As moedas
**Enunciado.** Entre cinco moedas, uma é mais leve. Ache-a numa balança de dois pratos. E entre nove?

**Resposta.** Com cinco: pese duas contra duas. Se der igual, é a que ficou fora. Se não, pese uma contra a outra do lado mais leve. No pior caso, são 2 pesagens.

Com nove: pese três contra três. O grupo certo é o mais leve, ou o que ficou fora. Com as três dele, pese uma contra uma. Também são 2.

## 11. A torre
**Enunciado.** Quantos movimentos pede a torre de Hanói com 4 discos? E com 10?

**Resolução.** Para 4: leva 3, move o maior e leva 3 de novo. 7 + 1 + 7 = 15. Cada disco a mais dobra o total e soma 1.

**Resposta:** 15 e 1.023, que é 2¹⁰ - 1.

## 12. Deduzir
**Enunciado.** Regra: "se o servidor cai, o site sai do ar". O site saiu do ar. O servidor caiu? E se o site está no ar?

**Resposta.** Com o site fora, não dá para afirmar: pode ser a rede ou o domínio. É uma pista para investigar. Com o site no ar, dá: o servidor não caiu.

# Pesquisar

## 13. Melhore a busca
**Enunciado.** Alguém buscou: `meu site da padaria não funciona a função total deu erro undefined is not a function`. Melhore.

**Resposta.** `javascript "is not a function" array`. Saíram o nome do projeto e a história. Ficaram a linguagem, o trecho fixo da mensagem entre aspas e um palpite: `array`, o tipo de valor que parece envolvido.

# Entrada

## 14. O ponto do milhar
**Enunciado.** Um programa pede o salário. A pessoa digita `1.000`, e o cálculo sai com 1 real. O programa tem defeito? O que ele deveria fazer?

**Resolução.** No Brasil, o ponto separa o milhar. Na maioria das linguagens, separa os decimais. O mesmo texto tem dois sentidos, e o programa escolheu um **sem avisar**.

| Digitado | Para a pessoa | Lido direto |
|---|---|---|
| `1000` | mil | 1000 |
| `1.000` | mil | 1 |
| `1.000,50` | mil e cinquenta centavos | não é número |
| `1,5` | um e meio | não é número |

**Resposta.** Tem: ele errou calado. Quando a entrada tem dois sentidos, pergunte de novo e mostre como escrever. É o que a demonstração desta aula faz: digite `1.000` num dos programas. Num formulário só para dinheiro em reais, também serve ler sempre no formato brasileiro, e mostrar "R$ 1.000,00" antes de confirmar.

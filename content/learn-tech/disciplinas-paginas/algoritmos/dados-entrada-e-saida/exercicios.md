# Dados, entrada e saída: exercícios resolvidos

As linhas de código ficam dentro do `main`, como no primeiro programa do resumo.

## Entender

### 1. Qual tipo?
**Enunciado.** Escolha `int`, `double` ou `char` para: a) o número de alunos; b) o peso de uma mala; c) a letra de uma fila do cinema; d) um CEP.

**Resposta.**
- **a)** `int`: não há meio aluno.
- **b)** `double`: 23.4 quilos.
- **c)** `char`: uma letra só.
- **d)** Nenhum dos três é bom. O CEP não entra em contas, e um `int` perderia o zero da frente: 01310100 viraria 1310100. Ele é um **texto**, assunto do capítulo 5.

### 2. Quais nomes valem?
**Enunciado.** `nota1`, `1nota`, `valor-total`, `valor_total`, `média`, `return`.

**Resposta.** Valem `nota1` e `valor_total`. Os outros:
- `1nota` começa com algarismo;
- `valor-total` seria lido como uma subtração;
- `média` tem acento, que nem todo compilador aceita. Evite;
- `return` já é uma palavra da linguagem.

### 3. Ache os três erros
**Enunciado.**
```c
int main(void) {
    int preco = 30
    printf("Preco: %d\n, preco);
    return 0;
}
```

**Resposta.**
1. Falta `#include <stdio.h>` antes do `main`. Alguns compiladores só avisam.
2. Falta `;` depois de `30`.
3. Falta fechar as aspas depois do `\n`: `"Preco: %d\n"`.

São erros que o compilador mostra. Às vezes ele aponta a linha de baixo, porque só ali percebe que algo faltou.

## Fazer o teste de mesa

### 4. Siga as linhas
**Enunciado.** Preencha a tabela.
```c
int x = 5;        // 1
int y = x + 2;    // 2
x = y * 2;        // 3
y = x - y;        // 4
```

**Resolução.**

| linha | x | y |
|---|---|---|
| 1 | 5 | – |
| 2 | 5 | 7 |
| 3 | 14 | 7 |
| 4 | 14 | 7 |

Na linha 4, `14 - 7` dá 7. O `y` recebeu um valor novo, que por acaso é igual ao antigo.

**Repare:** quando `x` mudou, na linha 3, o `y` não mudou junto. Ele guarda um número, e não a conta.

### 5. Trocar três valores
**Enunciado.** Com `a = 1`, `b = 2` e `c = 3`, faça `a` ficar com o valor de `b`, `b` com o de `c`, e `c` com o de `a`.

**Resolução.** Basta uma cópia, a do primeiro que será apagado:

```c
int guarda = a;
a = b;
b = c;
c = guarda;
```

| depois de | a | b | c | guarda |
|---|---|---|---|---|
| `guarda = a` | 1 | 2 | 3 | 1 |
| `a = b` | 2 | 2 | 3 | 1 |
| `b = c` | 2 | 3 | 3 | 1 |
| `c = guarda` | 2 | 3 | 1 | 1 |

A solução está só aqui no texto. A troca de dois valores é o programa `troca.c`.

## Fazer contas

### 6. Quanto dá?
**Enunciado.** `7 / 2`, `7 % 2`, `7 / 2.0`, `1 / 2 * 10`, `10 * 1 / 2`, `2 + 3 * 4`.

**Resolução.**

| Conta | Valor | Por quê |
|---|---|---|
| `7 / 2` | 3 | dois inteiros |
| `7 % 2` | 1 | 7 − 3 × 2 |
| `7 / 2.0` | 3.5 | um lado tem parte decimal |
| `1 / 2 * 10` | 0 | da esquerda para a direita: `1 / 2` já é 0 |
| `10 * 1 / 2` | 5 | `10 * 1` vem antes |
| `2 + 3 * 4` | 14 | a multiplicação vem antes |

**A lição:** entre inteiros, multiplique antes de dividir.

### 7. A média de duas notas
**Enunciado.** Leia duas notas inteiras e mostre a média com uma casa decimal.

**Resolução.**
1. **Entrada:** dois inteiros, `a` e `b`.
2. **Conta:** `(a + b) / 2.0`. Os parênteses fazem a soma antes. O `2.0` guarda a metade.
3. **Saída:** `%.1f`.

**Resposta:** programa `media.c`. Com 7 e 8, mostra 7.5.

### 8. Ovos em caixas
**Enunciado.** Uma granja vende ovos em caixas de 30, de 12 e de 6. Leia quantos ovos há. Diga quantas caixas de cada tamanho encher e quantos ovos sobram. Comece pelas maiores.

**Resolução.** Para cada caixa, `/` diz quantas enchem, e `%` diz quantos ovos falta guardar. Com 388:

| Caixa | Enchem | Sobram |
|---|---|---|
| 30 | 388 / 30 = 12 | 388 % 30 = 28 |
| 12 | 28 / 12 = 2 | 28 % 12 = 4 |
| 6 | 4 / 6 = 0 | 4 % 6 = 4 |

**Confira:** 12 × 30 + 2 × 12 + 4 = 388.

**Resposta:** programa `caixas.c`.

### 9. O último algarismo
**Enunciado.** Com `int n = 5274;`, como obter o 4? E o 527?

**Resolução.** Dividir por 10 separa o último algarismo:
- `n % 10` é **4**, o que sobra;
- `n / 10` é **527**, o que cabe.

A solução está só aqui no texto.

## Ler e mostrar

### 10. Dividir a conta
**Enunciado.** Leia o total e o número de pessoas e mostre quanto cada uma paga, com duas casas. Com 100 reais e 3 pessoas, o dinheiro fecha?

**Resolução.** O total tem centavos: `double`, lido com `%lf`. As pessoas são `int`. A divisão mistura os dois e sai completa.

A tela mostra 33.33. Três vezes 33.33 é 99.99: **falta 1 centavo**. A conta do programa está certa. O problema é que não existe um terço de centavo.

**Resposta:** programa `conta.c`. Ele pressupõe ao menos uma pessoa.

### 11. O que aparece na tela?
**Enunciado.**
```c
int a = 2, b = 9;
printf("a\n");
printf("%d e %d\n", b, a);
printf("%d%%\n", a * b);
```

**Resposta.**
```tela
a
9 e 2
18%
```

- Na primeira linha, `a` está entre aspas: é a letra, e não a variável.
- Na segunda, vale a ordem da lista: primeiro `b`, depois `a`.
- Na terceira, `%%` mostra um sinal de porcentagem.

### 12. A letra que sumiu
**Enunciado.** O programa lê uma quantidade e depois um tamanho, P, M ou G. A pessoa digita `2`, Enter, `M`, Enter. O tamanho sai errado. Por quê?
```c
int quantos = 0;
char tamanho = 'P';
scanf("%d", &quantos);
scanf("%c", &tamanho);
```

**Resolução.** A fila do teclado é: `2`, Enter, `M`, Enter.
1. O `%d` lê o `2` e para no Enter.
2. O `%c` pega o próximo caractere, que é o Enter.
3. O `M` fica na fila, sem ninguém ler.

**Resposta:** pôr um espaço antes do código: `scanf(" %c", &tamanho);`. O espaço pula o Enter, e o `M` é lido.

## Antes do programa

### 13. Onde está cada coisa?
**Enunciado.** Um programa de notas está instalado. Diga em que peça está cada item: a) o programa, com o computador desligado; b) a variável `media`, com o programa rodando; c) a conta `7 + 8`, no instante em que é feita; d) a nota que a pessoa acabou de digitar. Se a luz acabar, o que se perde?

**Resposta.**
- **a)** No armazenamento.
- **b)** Na memória.
- **c)** No processador.
- **d)** Ela entra pelo teclado, que é um periférico de entrada, e vai para a memória.

Sem luz, perde-se o que estava só na memória: b e d. O programa continua no armazenamento.

### 14. Quem não entende a receita
**Enunciado.** Reescreva para um computador: "Ferva a água e ponha o macarrão. Quando estiver bom, escorra." Aponte o que faltava.

**Resolução.** Três coisas dependem de uma pessoa adivinhar: quanta água e quanto macarrão; como saber se a água ferveu; e o que é "bom". Uma versão precisa:
1. Ponha 1 litro de água na panela e ligue o fogo.
2. Enquanto a temperatura for menor que 100 graus, espere.
3. Ponha 100 gramas de macarrão.
4. Espere 9 minutos.
5. Desligue o fogo e escorra.

**Repare no passo 2:** ele se repete até algo acontecer. E se o fogo não acender? O passo nunca termina, e isto deixa de ser um algoritmo. O capítulo 3 volta a esse cuidado. Num lugar bem alto, a água ferve abaixo de 100 graus, e o problema seria o mesmo.

### 15. Mudei e nada mudou
**Enunciado.** Uma pessoa compilou `media.c`, rodou e viu um erro na conta. Ela corrigiu o texto, salvou, rodou `./media` e viu a **mesma** resposta errada. O que houve?

**Resposta.** Faltou compilar de novo. O `./media` é o programa criado antes da correção. O texto e o programa são dois arquivos: mudar um não muda o outro.

**E se ela compilar, e o compilador mostrar um erro?** O programa novo não é criado. O antigo pode continuar na pasta e responder como antes. Leia o que o compilador escreveu antes de rodar.

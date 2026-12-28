# Estruturas

Este capítulo usa só o que os capítulos 1 a 6 ensinaram.

## A ideia do capítulo em quatro linhas
- Uma estrutura é uma ficha: junta, numa variável só, valores que andam juntos.
- Cada valor é um **campo**, com nome e tipo próprios: `a.hora`.
- O `=` copia a ficha inteira. O `==` não existe: compare campo por campo.
- Uma função recebe uma **cópia** da ficha. Para mudar a original, devolva a cópia mudada.

## Por que uma estrutura
Uma hora do dia são dois números: 8 e 30. Com variáveis soltas, dois horários já pedem quatro nomes, e nada diz que `h1` e `m1` são do mesmo.

Um vetor não resolve sempre. Nele, todas as caixas têm o mesmo tipo, e a posição não diz o que cada uma é. Um contato tem um nome, que é texto, e um ramal, que é número.

## Descrever e criar
```c
typedef struct {
    int hora, minuto;
} Hora;
```

Isto é a **descrição** da ficha, e ainda não cria nenhuma. Fica fora do `main`, no alto, para todas as funções conhecerem. Repare no `;` depois do nome.

A partir daí, `Hora` é um tipo, como `int`:

| Forma | O que acontece |
|---|---|
| `Hora a;` | campos sem valor conhecido |
| `Hora a = {8, 30};` | os valores, **na ordem dos campos** |
| `Hora a = {8};` | 8 na hora, e **zero** no resto |
| `Hora a = {.minuto = 30, .hora = 8};` | pelo nome, em qualquer ordem |

A última forma evita o erro de trocar dois campos do mesmo tipo.

Há outra escrita, sem `typedef`: `struct Hora { ... };`. Com ela, o tipo se chama `struct Hora`, com as duas palavras.

## Usar os campos
```c
a.minuto = 45;
printf("%d\n", a.hora);
scanf("%d", &a.hora);
```

Variável, ponto, campo. Um campo `int` é usado como qualquer `int`.

Um campo de texto segue as regras do capítulo 5: `strcpy(c.nome, "Rui")` para mudar, `strcmp(c.nome, "Rui") == 0` para comparar, e sem `&` no `scanf`.

Não há `printf` de uma ficha inteira. Mostre campo por campo.

### Copiar e comparar
`b = a` copia todos os campos, até os vetores que estiverem dentro. Depois disso, mudar `b` não mexe em `a`.

`a == b` não compila. O que é "igual" depende do problema: dois contatos com o mesmo nome e ramais diferentes são o mesmo? Quem decide é você, campo por campo.

## Fichas dentro de fichas
```c
typedef struct {
    int numero;
    Hora saida;
} Voo;
```

`v.saida.hora` se lê da esquerda para a direita: o voo, a saída dele, a hora dela. A descrição de `Hora` precisa vir antes.

## Vetor de fichas
```c
Item itens[20];
itens[i].qtd = 5;
```

**Primeiro a posição, depois o campo.** `itens[i]` é uma ficha, e `.qtd` é um campo dela.

A comparação com a matriz ajuda: cada linha é uma ficha, e cada coluna é um campo. A diferença é que as colunas têm nome e podem ter tipos diferentes.

Tudo o que você fez com vetores vale aqui: somar um campo, procurar por outro, achar a ficha com o maior valor.

## Estrutura e função
```c
Hora somar(Hora h, int minutos);
```

- A função recebe uma **cópia**. Mudar `h` não muda a ficha de quem chamou.
- O `return` devolve a ficha inteira. É um jeito de uma função devolver mais de um valor.
- Quem chama guarda a resposta: `a = somar(a, 45);`.

| O que vai para a função | É copiado? |
|---|---|
| `int`, `double`, `char` | sim |
| estrutura | sim, inteira |
| vetor, matriz ou texto | **não**: a função mexe no original |
| vetor de estruturas | **não** |

O C tem outro jeito de uma função mudar a ficha original: os ponteiros. Eles ficam fora desta trilha.

A [demonstração](/laboratorio/estruturas) mostra cada campo lido e mudado.

## O que você já sabe
Este é o último capítulo. Dados, funções, decisões, laços, vetores, textos, matrizes e fichas bastam para escrever programas úteis. Um bom passo seguinte é juntar dois programas dos exercícios em um só.

## Para conferir se entendeu
1. O que há em `Hora a = {7};`?
2. Como se escreve o ramal do terceiro contato do vetor `agenda`?
3. Uma função `void zerar(Hora h)` consegue zerar a variável de quem chamou?

<details>
<summary>Respostas</summary>

1. 7 na hora e 0 no minuto.
2. `agenda[2].ramal`.
3. Não. Ela zera a cópia. Precisa devolver a ficha, com `return`.

</details>

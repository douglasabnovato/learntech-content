# Pensar como quem programa em C: o que lembrar, quem é o dono e onde acaba

**O que é.** O que ficou de três semanas de exercícios em C, feitas a distância, com correção entre colegas. Só o raciocínio: os enunciados e as soluções da escola não aparecem aqui.

**Para quem.** Quem já escreve um laço em C e quer parar de acertar por sorte.

**O que foi lido para esta página.** O diário das três semanas, a lista de arquivos e parte das funções de estudo em grupo sobre texto, vetor e memória. As funções abaixo são nossas.

## A ideia central: três perguntas antes de digitar
Em C, o texto é uma fila de letras na memória, que termina num byte zero, o `'\0'`. Ninguém confere os limites por você. Por isso, quem programa bem responde antes:

| Pergunta | Se ninguém responder |
|---|---|
| O que preciso **lembrar** enquanto ando? | volto ao começo a cada passo, ou perco o último grupo |
| Quem é o **dono** da memória? | alguém libera duas vezes, ou ninguém libera |
| Onde **acaba**, e quanto cabe? | leio ou escrevo fora do meu espaço |

## Exemplo completo, parte 1: lembrar
**Qual o tamanho da maior sequência de letras iguais em "aabbbbcc"?** Uma passada basta, com duas lembranças: quantas iguais até agora, e o recorde.

```c
int maior_sequencia(const char *s)
{
    int atual = 0;
    int recorde = 0;

    for (int i = 0; s[i] != '\0'; i++)
    {
        if (i > 0 && s[i] == s[i - 1])
            atual++;
        else
            atual = 1;
        if (atual > recorde)
            recorde = atual;
    }
    return (recorde);
}
```

| letra | a | a | b | b | b | b | c | c |
|---|---|---|---|---|---|---|---|---|
| atual | 1 | 2 | 1 | 2 | 3 | 4 | 1 | 2 |
| recorde | 1 | 2 | 2 | 2 | 3 | **4** | 4 | 4 |

## Exemplo completo, parte 2: dono e limite
**Resumir "aabbbbcc" em "a2b4c2".** Agora a função escreve. Quem chama reserva o espaço e diz quanto cabe. A função nunca reserva nem libera.

```c
// Dono de "saida": quem chama. "cabe" conta o '\0' do fim.
// Devolve quantas letras escreveu, ou -1 se não couber.
int resumir(const char *s, char *saida, int cabe)
{
    int i = 0;
    int n = 0;

    if (cabe < 1)
        return (-1);
    while (s[i] != '\0')
    {
        int iguais = 1;
        while (iguais < 9 && s[i + iguais] == s[i])
            iguais++;
        if (n + 2 >= cabe)
            return (-1);
        saida[n] = s[i];
        saida[n + 1] = (char)('0' + iguais);
        n += 2;
        i += iguais;
    }
    saida[n] = '\0';
    return (n);
}
```

O laço de dentro não passa do fim: `s[i]` é uma letra, o `'\0'` é diferente dela, e a contagem para ali.

## Passo a passo
1. Escreva três casos à mão, com a resposta: um comum, o **vazio** e o de **um só grupo**.
2. Diga o que você precisa lembrar. Cada lembrança é uma variável com nome.
3. Escreva acima da função quem é o dono da memória e o que acontece quando não cabe.
4. Faça a tabela no papel, uma coluna por passo.
5. Só então escreva o código. Compile com os avisos ligados: `gcc -Wall -Wextra -Werror -fsanitize=address,undefined`.
6. Compare com os três casos, e depois com um texto longo.

## Exercícios resolvidos
### 1. Alguém só atualiza o recorde quando a letra muda. Que texto quebra?

<details>
<summary>Resposta do exercício 1</summary>

`"abbb"`: a resposta sai 1, e não 3. O último grupo nunca "muda", então nunca é conferido. O mesmo defeito some com o subtotal do último cliente num relatório.

</details>

### 2. Por que `i > 0` vem antes de `s[i - 1]`?

<details>
<summary>Resposta do exercício 2</summary>

O `&&` para no primeiro falso. Com `i` igual a 0, a segunda parte nem é lida. Trocando a ordem, o programa lê `s[-1]`, que não é seu. Esse defeito tem número: [CWE-125](https://cwe.mitre.org/data/definitions/125.html).

</details>

### 3. Quanto espaço "a2b4c2" pede?

<details>
<summary>Resposta do exercício 3</summary>

Sete: seis letras e o `'\0'`. Com `cabe` 7, a função devolve 6. Com `cabe` 6, devolve -1.

</details>

### 4. E se a conferência fosse `n + 2 > cabe`?

<details>
<summary>Resposta do exercício 4</summary>

Com `cabe` 6, as seis letras entrariam e o `'\0'` iria para a sétima posição, fora do espaço. O erro por um pode passar anos sem aparecer.

</details>

### 5. O que sai de doze letras "a" seguidas?

<details>
<summary>Resposta do exercício 5</summary>

`"a9a3"`. Um algarismo só vai até 9, e o grupo é dividido. Sem o limite, `'0' + 12` seria o caractere `<`.

</details>

### 6. Qual o pior caso de espaço para um texto de 8 letras?

<details>
<summary>Resposta do exercício 6</summary>

Todas diferentes: cada letra vira duas. São 2 × 8 + 1 = **17**. O "resumo" pode ser maior que o original.

</details>

### 7. A função devolveu -1. Posso mostrar `saida`?

<details>
<summary>Resposta do exercício 7</summary>

Não. Ela pode ter ficado pela metade e sem o `'\0'`. Quem mostra o texto continuaria lendo a memória seguinte.

</details>

### 8. Um colega criou `char r[50]` dentro da função e devolveu `r`. O que há de errado?

<details>
<summary>Resposta do exercício 8</summary>

O dono era a função, e ela acabou. O endereço aponta para um espaço que já pode ser de outro. As saídas são receber o espaço de quem chama, como aqui, ou usar `malloc` e escrever acima da função que quem recebe deve liberar.

</details>

### 9. Como corrigir esse colega sem virar juiz?

<details>
<summary>Resposta do exercício 9</summary>

Peça que explique **antes** de abrir o código. Pergunte "de quem é o `r` depois do `return`?", e não "está errado". Termine com algo bom e específico, como "o nome das variáveis me ajudou".

</details>

## O que envelheceu
Pouco. As regras de texto e memória do C são as mesmas. O que mudou foi a ajuda: os compiladores de hoje acham sozinhos boa parte dos erros acima, se você ligar as opções do passo 5.

## Onde encontrar
Os exercícios foram feitos numa seleção da [42 São Paulo](https://www.42sp.org.br/), escola de programação em que os colegas corrigem uns aos outros. Quem quiser a experiência deve fazê-la sem ver respostas prontas.

## Para fazer hoje
- [ ] Fiz no papel a tabela de `"abbb"`, com a versão certa e com a errada.

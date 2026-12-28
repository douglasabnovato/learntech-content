# TADs que cuidam de memória: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Relógio, termômetro, placar e conjunto de letras já estão nos [exercícios do capítulo 4 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/tipos-abstratos-de-dados#exercicios-resolvidos). A triangular e a tabela de distâncias estão nos [do capítulo 5](/disciplinas/estrutura-de-dados-1/matriz-esparsa#exercicios-resolvidos).

## A classe Medidas

### 1. Desenhar a classe
**Enunciado.** Crie um TAD para as notas dos juízes de um salto. A quantidade de juízes só é conhecida durante a execução.

**Resolução.**

| Pergunta | Resposta |
|---|---|
| O que guarda? | a quantidade e o endereço do bloco |
| Qual é o invariante? | o bloco pertence só a este objeto e tem `n` casas |
| O que o construtor recusa? | quantidade menor que 1 |
| O que as operações conferem? | se a posição existe |

**Resposta:** classe `Medidas`.

### 2. A média sem os extremos
**Enunciado.** Calcule a média sem a menor e sem a maior nota: 7, 9, 4 e 8.

**Resolução.** Numa passada só, guardamos a soma, a menor e a maior.

| Nota | Soma | Menor | Maior |
|---|---|---|---|
| 7 | 7 | 7 | 7 |
| 9 | 16 | 7 | 9 |
| 4 | 20 | 4 | 9 |
| 8 | 28 | 4 | 9 |

(28 − 4 − 9) / 2 = **7,5**.

**Dois cuidados:**
- a menor começa com a primeira nota, e não com 0. Com 0, ela nunca mudaria;
- com 2 notas, não sobra nenhuma, e a divisão seria por zero. A função exige 3.

Se duas notas empatam na menor, só **uma** sai.

**Resposta:** função `mediaSemExtremos`.

### 3. Quem acaba primeiro?
**Enunciado.** Em que ordem os blocos são pedidos e devolvidos?
```cpp
{
    Medidas a(3);
    Medidas b(5);
    { Medidas c(2); }
}
```

**Resolução.** Cada objeto acaba no fim do bloco em que nasceu. No mesmo bloco, o último a nascer é o primeiro a acabar.

**Resposta:** pede `a`, `b`, `c`; devolve `c`, `b`, `a`.

### 4. Qual função roda?
**Enunciado.** Diga o que cada linha chama. `f` é `void f(Medidas m)`, e `g` é `void g(const Medidas& m)`.
```cpp
Medidas a(4);      // 1
Medidas b = a;     // 2
b = a;             // 3
f(a);              // 4
g(a);              // 5
```

**Resposta.**
- **1:** o construtor comum.
- **2:** o construtor de cópia.
- **3:** a atribuição. Como ela recebe por valor, o construtor de cópia também roda, para criar `outra`, e o destrutor de `outra` roda na saída.
- **4:** o construtor de cópia, e o destrutor de `m` no fim de `f`.
- **5:** nada. Para só ler, prefira esta forma.

## Copiar e atribuir

### 5. Escrever a cópia
**Enunciado.** O que há de errado nesta cópia?
```cpp
Medidas(const Medidas& outra) {
    n = outra.n;
    v = outra.v;
}
```

**Resolução.** É a mesma coisa que o C++ já faria sozinho. Os dois objetos ficam com o mesmo endereço. Falta pedir um bloco novo e copiar os valores.

**Resposta:** o construtor de cópia do resumo, que pede um bloco novo com `new double[outra.n]` e copia os valores com `std::copy`.

### 6. Três defeitos numa atribuição
**Enunciado.** Ache três defeitos:
```cpp
void operator=(const Medidas& outra) {
    delete[] v;
    v = new double[outra.n];
    for (int i = 0; i < n; i++) v[i] = outra.v[i];
}
```

**Resolução.**
1. **`n` não muda.** O laço copia a quantidade antiga: se for maior que a nova, lê e grava fora dos blocos.
2. **`a = a` perde tudo.** O `delete[]` apaga os valores que seriam copiados.
3. **Se o `new` falhar**, o objeto fica com o endereço de um bloco já devolvido, e o destrutor o devolve de novo.

Há ainda um detalhe de estilo: devolver `Medidas&` permite escrever `a = b = c`.

**Resposta:** a forma que troca com uma cópia resolve os três.

### 7. Seguir a troca
**Enunciado.** `b` tem 2 medidas no bloco 2. `a` tem 3 medidas no bloco 1. Siga `b = a;`.

**Resolução.**

| Momento | `b` | `outra` |
|---|---|---|
| antes | 2, bloco 2 | não existe |
| na entrada | 2, bloco 2 | 3, bloco 3 (cópia do 1) |
| depois das trocas | 3, bloco 3 | 2, bloco 2 |
| na saída | 3, bloco 3 | acabou, e devolveu o bloco 2 |

O bloco 1 nunca foi tocado, só lido.

### 8. Proibir a cópia
**Enunciado.** Um TAD representa um arquivo aberto. Copiar não faz sentido. Como impedir?

**Resolução.** Declarar as duas funções e marcar que não existem:

```cpp
Arquivo(const Arquivo&) = delete;
Arquivo& operator=(const Arquivo&) = delete;
```

Quem tentar copiar recebe um erro ao **compilar**, e não uma falha durante a execução.

### 9. Depois de mover
**Enunciado.** Depois de `Medidas d = std::move(c);`, o que se pode fazer com `c`?

**Resolução.** `c` continua existindo, com 0 medidas. Ele pode:
- acabar, porque `delete[]` com `nullptr` não faz nada;
- receber outro valor, com `c = d;`;
- responder `quantas()`, que dá 0.

Ler `c.ler(0)` é recusado: a posição não existe mais.

## A classe Matriz

### 10. Por que não há destrutor?
**Enunciado.** `Matriz` guarda muitos valores, e mesmo assim não tem destrutor, cópia nem atribuição. Por quê?

**Resolução.** O único campo com memória é um `std::vector<double>`. Quando a matriz é copiada, o C++ copia campo por campo, e o vetor sabe copiar o próprio bloco. Quando ela acaba, o vetor devolve o bloco.

**Resposta:** porque o campo já é o dono. A classe só cuida das contas.

### 11. A transposta num vetor só
**Enunciado.** A matriz 2 × 3 está guardada como `5 8 1 9 3 7`. Como fica a transposta?

**Resolução.** As linhas da nova são as colunas da antiga: {5, 9}, {8, 3} e {1, 7}.

**Resposta:** `5 9 8 3 1 7`. O 9 estava na posição 1 × 3 + 0 = 3 e foi para 0 × 2 + 1 = 1. Função `transposta`.

**Como testar.** Use uma matriz que não é quadrada e não é simétrica. Transpor duas vezes precisa dar a original.

### 12. Matriz vezes vetor
**Enunciado.** Multiplique {2, 0, 1; 1, 3, 1} por {4, 5, 6}.

**Resolução.**
- Linha 0: 2 × 4 + 0 × 5 + 1 × 6 = 8 + 0 + 6 = **14**.
- Linha 1: 1 × 4 + 3 × 5 + 1 × 6 = 4 + 15 + 6 = **25**.

**Resposta:** {14, 25}. São 6 multiplicações, uma por casa da matriz. Função `vezes`.

### 13. Devolver ponteiro ou valor?
**Enunciado.** Compare `Matriz* transposta()` e `Matriz transposta()`.

**Resolução.**

| \ | Devolve ponteiro | Devolve a matriz |
|---|---|---|
| Quem chama | precisa do `delete` | não precisa de nada |
| Se esquecer | o bloco vaza | não há o que esquecer |
| Usar em sequência | `m.transposta()->transposta()` vaza a do meio | `m.transposta().transposta()` funciona |

O medo antigo era o custo de copiar a matriz na volta. Em C++17, o resultado é criado direto no destino ou movido, sem copiar os valores.

**Resposta:** devolver a matriz.

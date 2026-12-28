# TADs que cuidam de memória

**Antes de começar:** o que é um TAD, `public`, `private` e invariante estão no [capítulo 4 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/tipos-abstratos-de-dados). A matriz num vetor só está no [capítulo 5](/disciplinas/estrutura-de-dados-1/matriz-esparsa). Este capítulo não repete essa parte.

## A ideia do capítulo em quatro linhas
- Um objeto pode ser **dono** de um bloco: pede ao nascer e devolve ao acabar.
- O C++ copia objetos o tempo todo. A cópia automática leva o endereço, e não o bloco.
- Quem escreve o destrutor precisa decidir também a cópia e a atribuição.
- Com `std::vector` dentro da classe, nada disso precisa ser escrito.

## Uma classe dona de um bloco

O exemplo é a classe `Medidas`: `n` valores `double`, num bloco pedido com `new[]`.

### Nascer e acabar
```cpp
Medidas::Medidas(int n) : n(validar(n)), v(new double[n]()) {}
Medidas::~Medidas() { delete[] v; }
```

- A parte depois dos dois-pontos é a **lista de inicialização**: os campos já nascem com valor.
- `validar` recusa um tamanho menor que 1 **antes** do `new`.
- O destrutor roda sozinho quando o objeto deixa de existir, inclusive quando a função sai por causa de um erro.

Quem usa a classe não escreve `new` nem `delete`. Essa ideia tem o nome de **RAII**: pedir no construtor e devolver no destrutor.

O `explicit` do construtor evita uma surpresa: sem ele, `Medidas m = 5;` compilaria.

### Quando o C++ copia
| Código | O que roda |
|---|---|
| `Medidas b = a;` | construtor de cópia: `b` está nascendo |
| `f(a)`, com `void f(Medidas m)` | construtor de cópia: `m` está nascendo |
| `b = a;`, com `b` já pronto | **atribuição** |
| `f(a)`, com `void f(const Medidas& m)` | nada: `m` é outro nome de `a` |

O `=` da primeira linha engana. Se há um tipo na frente, o objeto está nascendo.

### O que dá errado sem cuidado
Se a classe tem só o destrutor, o C++ cria a cópia sozinho, campo por campo. O endereço é copiado, e o bloco não. Basta chamar uma função que recebe por valor:

1. a cópia aponta para o mesmo bloco;
2. a função termina, e o destrutor da cópia devolve o bloco;
3. o original ficou com um endereço vencido, sem ninguém ter mexido nele.

### A cópia
```cpp
Medidas::Medidas(const Medidas& outra) : n(outra.n), v(new double[outra.n]) {
    std::copy(outra.v, outra.v + outra.n, v);
}
```

O parâmetro precisa ser uma referência. Por valor, copiar exigiria copiar antes. O compilador percebe e recusa.

### A atribuição
Aqui o objeto **já tem** um bloco. São três cuidados: devolver o antigo, não se perder em `a = a` e não ficar pela metade se faltar memória.

Uma forma resolve os três:

```cpp
Medidas& Medidas::operator=(Medidas outra) noexcept {
    std::swap(n, outra.n);
    std::swap(v, outra.v);
    return *this;
}
```

- `outra` chega **por valor**: já é uma cópia. Se faltar memória, o erro acontece antes, e o objeto fica como estava.
- A troca deixa o bloco antigo com `outra`.
- `outra` deixa de existir na saída e devolve o bloco antigo.
- Em `a = a`, a troca é com uma cópia. Nada se perde.

O preço é pedir um bloco novo em **toda** atribuição que copia, mesmo quando o antigo já tem o tamanho certo. Para poucas medidas, a segurança compensa.

### Mover
Às vezes, o original não será mais usado. Copiar o bloco inteiro seria desperdício. O **construtor que move** fica com o endereço e deixa o outro vazio:

```cpp
Medidas::Medidas(Medidas&& outra) noexcept : n(outra.n), v(outra.v) {
    outra.n = 0;
    outra.v = nullptr;
}
```

Soltar o bloco é obrigatório: sem o `nullptr`, os dois destrutores devolveriam o mesmo bloco. Já `delete[]` com `nullptr` não faz nada.

`std::move(a)` não move por conta própria. Ele só avisa que `a` pode ser esvaziado.

### Três, cinco ou zero
| Regra | O que diz |
|---|---|
| **dos três** | destrutor, cópia e atribuição: quem escreve um precisa pensar nos outros |
| **dos cinco** | os três e mais os dois que movem |
| **do zero** | melhor ainda é não escrever nenhum |

`Medidas` atende à regra dos cinco com quatro funções. A atribuição recebe por valor e serve para copiar e para mover.

## Uma classe sem nada disso

A classe `Matriz` guarda os valores num `std::vector<double>`. O vetor já sabe nascer, copiar, mover e acabar, e a matriz herda esse cuidado sem escrever uma linha. É a **regra do zero**.

O [capítulo 5 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/matriz-esparsa) ensina a posição: a casa (`i`, `j`) mora em `i * colunas + j`. Duas operações usam essa conta.

### Transposta
A casa (`i`, `j`) vai para (`j`, `i`). A matriz nova tem as medidas invertidas, e por isso a conta dela usa **outro número de colunas**:

| \ | Posição |
|---|---|
| origem, 2 × 3 | `i * 3 + j` |
| destino, 3 × 2 | `j * 2 + i` |

A função devolve a matriz inteira, e não um ponteiro. Quem chama não precisa lembrar de um `delete`, e o C++ evita a cópia ou move o resultado.

### Matriz vezes vetor
Cada linha da matriz dá um valor da resposta: é o **produto escalar** entre a linha e o vetor, do [capítulo 2](/disciplinas/laboratorio-de-programacao-2/recursao-ponteiros-e-memoria).

O vetor precisa ter um valor por **coluna**. A resposta tem um valor por **linha**. Numa matriz 2 × 3, entram 3 e saem 2.

A [demonstração](/laboratorio/tads-que-cuidam-de-memoria) mostra os blocos mudando de dono e as contas da matriz, passo a passo.

## Para conferir se entendeu
1. Em `Medidas c = b;` e depois `c = a;`, o que roda em cada linha?
2. Por que o construtor que move precisa mudar o objeto de onde tira o bloco?
3. A classe `Aluno` tem um `std::string` e um `std::vector<double>`. Ela precisa de destrutor?

<details>
<summary>Respostas</summary>

1. O construtor de cópia, porque `c` está nascendo. Depois, a atribuição, porque `c` já existe.
2. Para que só um dos dois devolva o bloco. Sem isso, seriam duas devoluções.
3. Não. Os dois campos cuidam da própria memória.

</details>

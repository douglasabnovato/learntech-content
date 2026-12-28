# Tipos abstratos de dados

## A ideia do capítulo em quatro linhas
- Um tipo de dados junta valores possíveis e operações sobre eles.
- Num TAD, quem usa conhece **o que** cada operação faz, mas não **como**.
- Os dados ficam privados. Só as operações mexem neles, e por isso eles nunca ficam num estado impossível.
- O que está por dentro pode mudar sem quebrar quem usa.

## Introdução
Você usa TADs todo dia sem notar. O tipo `int` é um bom exemplo: dá para somar e comparar sem saber como os bits estão arrumados. O capítulo mostra como criar tipos seus com essa mesma qualidade: um ponto, um círculo, uma fração.

### Abstração
Abstrair é deixar detalhes de lado para pensar numa coisa de cada vez.

Uma forma prática é o **refinamento sucessivo**: escrever primeiro o plano em português e depois detalhar cada parte. Para saber quanta tinta comprar, por exemplo:
1. medir a parede, descontar as janelas, calcular os litros;
2. "descontar as janelas" vira: para cada janela, subtrair largura × altura;
3. só então vem o código.

O TAD aplica essa ideia aos **dados**. O programa fala em paredes e janelas, e não em vetores de números.

## Domínio de Dados
Domínio é o conjunto de valores que um tipo aceita. Ele diz **quais** valores existem, mas não o que fazer com eles.

| Domínio | Como se cria em C++ | Exemplo |
|---|---|---|
| simples, já pronto | tipo da linguagem | `int`, `char`, `bool`, `double` |
| simples, definido por você | `enum class` | os meses do ano |
| estruturado, com partes iguais | vetor | as 12 médias mensais de chuva |
| estruturado, com partes diferentes | `struct` | um endereço, com rua e número |

O `enum class` evita números soltos no código. `Mes::Marco` diz mais que `3`, e o compilador recusa um mês numa função que espera uma estação.

O C++ não tem uma forma direta de restringir um domínio, como "números maiores que zero". É um dos trabalhos que o TAD faz.

## Invisibilidade, Encapsulamento e Proteção
São as três qualidades de um TAD:

| Qualidade | O que garante | Em C++ |
|---|---|---|
| **invisibilidade** | quem usa não vê como os dados estão guardados | `private:` |
| **proteção** | só as operações do tipo mudam os dados | `private:` e operações que conferem o pedido |
| **encapsulamento** | dados e operações ficam na mesma unidade | `class` |

Veja a diferença num círculo com o raio aberto:

```cpp
circulo.raio = -5;        // struct aberta: aceita
circulo.mudarRaio(-5);    // TAD: recusa
```

Com a struct, a área ainda parece certa, porque o quadrado esconde o sinal. O perímetro sai negativo. O defeito aparece longe da linha que o causou, e é isso que o torna caro de achar.

A [demonstração](/laboratorio/tipos-abstratos-de-dados) mostra os dois casos lado a lado com os dados guardados.

## TAD
**TAD = domínio + operações**, com as três qualidades acima.

O programa fica dividido em duas partes:
- o **programa abstrato**, que usa o tipo. É quem chama `c.area()`;
- o **módulo de implementação**, que sabe como os dados estão guardados.

Em C++, isso costuma virar três arquivos:

| Arquivo | O que tem | Quem precisa ler |
|---|---|---|
| `Circulo.h` | a classe, com as operações públicas | quem usa e quem implementa |
| `Circulo.cpp` | o corpo das operações | quem implementa |
| `main.cpp` | o programa que usa o tipo | quem usa |

Um detalhe honesto: os campos privados aparecem no `.h`. Quem usa consegue lê-los com os olhos, mas o compilador não deixa o programa usá-los.

### A regra que nunca quebra
Todo TAD bem feito tem uma frase que é verdadeira depois de cada operação. O nome técnico é **invariante**.

| TAD | Invariante |
|---|---|
| Círculo | o raio é maior que zero |
| Triângulo | os três pontos não estão na mesma reta |
| Racional | a fração está reduzida, com denominador positivo |
| Matriz esparsa (capítulo 5) | as triplas estão em ordem, e nenhuma guarda zero |

Escrever essa frase antes do código ajuda a decidir o que o construtor confere e o que cada operação precisa manter.

## Classes
```cpp
class Circulo {
public:
    Circulo(const Ponto2D& centro, double raio);
    double area() const;
    void mudarRaio(double raio);
private:
    Ponto2D pontoCentral;
    double medidaRaio;
};
```

- `public:` é o que o programa pode chamar.
- `private:` é o que só a própria classe toca.
- `const` depois da operação promete que ela não muda o objeto.
- `Circulo::area` no `.cpp` diz a que classe a operação pertence.

### Construtor e destrutor
O **construtor** tem o nome da classe e roda quando o objeto nasce. Ele entrega um objeto que já respeita o invariante. Se o pedido for impossível, recusa, e o objeto não chega a existir.

O **destrutor**, `~Circulo()`, roda quando o objeto acaba. Ele só tem trabalho quando a classe guarda algo que precisa ser devolvido, como um bloco criado com `new`.

Uma classe pode ter vários construtores, com parâmetros diferentes.

### Consultar e alterar
É comum dar nomes como `getRaio` e `setRaio`. O nome é estilo. O que importa é o que a operação confere.

Criar um par desses para cada campo, sem pensar, desfaz a proteção. Pergunte antes: quem usa o tipo precisa mesmo mudar isso?

## TADs com outros TADs
Um círculo tem um centro, e o centro é um ponto. O TAD Círculo usa o TAD Ponto como peça e não repete a conta da distância.

Há duas formas de guardar a peça:

| Forma | Ao copiar o círculo | Destrutor |
|---|---|---|
| o ponto dentro do círculo | copia o ponto | não precisa |
| um ponteiro para um ponto criado com `new` | copia **só o endereço** | precisa de `delete` |

A segunda forma tem uma armadilha. Depois de `Circulo b = a;`, os dois dividem o mesmo centro: mover `b` move `a`. No fim, os dois destrutores devolvem o mesmo ponto, que é o erro da dupla devolução do [capítulo 3](/disciplinas/estrutura-de-dados-1/ponteiros).

**A regra dos três:** se a classe precisa de um destrutor próprio, provavelmente também precisa definir a cópia e a atribuição. A saída mais simples é a primeira forma, que não precisa de nenhum dos três.

## Exemplos
### TAD Ponto
Duas coordenadas e a distância até outro ponto, pelo teorema de Pitágoras. Do ponto (1, 4) ao ponto (7, 4), a distância é 6.

### TAD Racional
Frações iguais podem ser escritas de muitas formas: 1/2, 2/4, −3/−6. Se o TAD guardar sempre a forma reduzida, com denominador positivo, cada número tem **uma** representação. Comparar duas frações vira comparar dois pares de inteiros.

### TAD Vetor
Um vetor com limites escolhidos por quem usa, como de −10 a 45, está no [capítulo 5](/disciplinas/estrutura-de-dados-1/matriz-esparsa).

## Para conferir se entendeu
1. Qual é a diferença entre domínio e TAD?
2. O TAD Círculo trocou o raio pelo diâmetro nos campos privados. O que muda no programa que usa o círculo?
3. Uma classe guarda um ponteiro criado com `new` e tem destrutor. O que falta conferir?

<details>
<summary>Respostas</summary>

1. O domínio são só os valores. O TAD junta os valores e as operações e protege os dados.
2. Nada no código dele. Em C++, é preciso compilar de novo, porque os campos ficam no `.h`.
3. A cópia e a atribuição. Sem elas, dois objetos dividem o mesmo bloco, e ele é devolvido duas vezes.

</details>

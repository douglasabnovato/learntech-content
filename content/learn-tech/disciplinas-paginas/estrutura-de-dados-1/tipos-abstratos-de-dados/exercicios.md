# Tipos abstratos de dados: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Parte 1 · Domínios

### 1. Domínio ou TAD?
**Enunciado.** Diga se cada item é só um domínio ou já é um TAD: a) as notas de 0 a 10, de meio em meio ponto; b) a senha de um balcão, com as operações "chamar a próxima" e "ver a atual"; c) os tamanhos P, M e G.

**Resposta: domínio, TAD, domínio.** O domínio é o conjunto de valores. O TAD é o domínio **mais** as operações, com os dados protegidos. A senha do balcão só muda pela operação, e ninguém consegue pular um número.

### 2. Dias e etapas
**Enunciado.** Defina, por enumeração, os domínios dos dias da semana e das etapas de uma entrega.

**Resposta em C++:**

```cpp
enum class Dia { Domingo = 1, Segunda, Terca, Quarta, Quinta, Sexta, Sabado };
enum class Etapa { Recebida, EmPreparo, ACaminho, Entregue };
```

**Por que `= 1`.** Sem ele, domingo valeria 0. Com ele, segunda vale 2 e terça vale 3, como no nome.

**Por que `enum class`, e não só `enum`.** Com `enum`, um dia vira inteiro sem aviso, e daria para somar sábado com uma etapa.

### 3. Escolher as partes
**Enunciado.** Defina domínios para um retângulo, um livro, um produto à venda, um remédio, uma música e um ingresso de cinema.

**Resposta em C++:**

```cpp
struct Retangulo { Ponto2D canto; double largura, altura; };
struct Livro     { std::string isbn, titulo; int paginas; };
struct Produto   { std::string codigoDeBarras; long long precoCentavos; };
struct Remedio   { std::string nome; double doseMg; int intervaloHoras; };
struct Musica    { std::string titulo; int duracaoSegundos; };
struct Ingresso  { std::string sessao; char fila; int poltrona; bool meia; };
```

**O raciocínio por trás das escolhas.**
- O código de barras é **texto**: ninguém soma códigos, e um zero à esquerda importa.
- O preço está em **centavos**, num inteiro. Em `float`, 0,10 não tem representação exata, e os erros se acumulam.
- A unidade faz parte do domínio. Por isso ela aparece no nome: `doseMg`.

**O que uma struct não faz.** Ela aceita um retângulo de largura −2 e uma música de 0 segundo. Para recusar, é preciso um TAD.

### 4. A posição já diz a hora
**Enunciado.** Um posto de saúde quer saber quantas pessoas atendeu em cada hora do dia, das 0h às 23h. Defina um domínio que guarde isso sem anotar a hora. Num dia com 3 pessoas às 8h e 5 às 9h, quantas posições têm valor diferente de zero?

**Resposta em C++:**

```cpp
using AtendimentosPorHora = std::array<int, 24>;  // a posição é a hora
```

**Resolução.** A posição guarda o significado: a 8 vale 3, e a 9 vale 5. São **2** posições com valor, e as outras 22 são zero. Os zeros precisam estar lá. Sem eles, o 3 mudaria de lugar e passaria a ser de outra hora.

**A mesma ideia num polinômio.** A posição pode ser o expoente: x⁴ − 3x² + 6 vira {6, 0, −3, 0, 1}.

**Custo.** Para x¹⁰⁰⁰ + 1, seriam 1.001 posições com 2 valores úteis. O próximo exercício resolve isso.

### 5. Só os termos que existem
**Enunciado.** Defina um domínio que guarde x¹⁰⁰⁰ + 1 sem reservar lugar para os zeros. A partir de quantos termos ele deixa de valer a pena?

**Resposta em C++:**

```cpp
struct Termo { double coeficiente; int expoente; };
using PolinomioCurto = std::vector<Termo>;   // em ordem decrescente de expoente
```

**Resolução.** O expoente deixa de ser a posição e passa a ser um campo. O exemplo vira {1, 1000} e {1, 0}.

**Quanto ocupa.** Um `double` tem 8 bytes, e um `int`, 4. O compilador costuma completar o `Termo` até 16.
- **Vetor com uma posição por expoente:** 1.001 · 8 = 8.008 bytes.
- **Só os termos:** 2 · 16 = **32** bytes.

**O limite.** Cada termo custa o dobro de uma posição. Num polinômio de grau 10, o vetor tem 11 posições e ocupa 88 bytes. Com 5 termos, a forma curta ocupa 80 e ainda ganha. Com 6, ocupa 96 e perde.

**O que o domínio não garante.** Nada impede dois termos com o mesmo expoente, ou um coeficiente zero. Isso é trabalho para um TAD.

## Parte 2 · Construir TADs

### 6. TAD Relógio
**Enunciado.** Crie um TAD para a hora do dia, que saiba avançar e voltar alguns minutos. Às 23:50, avançar 25 minutos dá 00:15.

**Resolução.**
1. **Dado privado:** um número só, os minutos desde a meia-noite.
2. **Invariante:** ele vai de 0 a 1.439. Um dia tem 24 · 60 = 1.440 minutos.
3. **Consultas:** a hora é a divisão inteira por 60, e o minuto é o resto.
4. **Avançar:** some e traga o resultado de volta para o intervalo.

```cpp
void Relogio::avancar(int minutos) {
    total = ((total + minutos) % 1440 + 1440) % 1440;
}
```

**Por que dois restos?** Em C++, o `%` mantém o sinal do primeiro número. De 00:10, voltar 30 minutos dá −20, e −20 % 1440 continua −20. Somar 1.440 leva a 1.420, que é **23:40**. O segundo resto cuida dos casos em que a conta já era positiva.

**Por que não guardar hora e minuto?** Funciona, mas cada operação teria de cuidar do "vai um" entre os dois campos.

### 7. TAD Termômetro
**Enunciado.** Um aparelho mede a temperatura o dia todo. Crie um TAD que informe a menor, a maior e a média, **sem guardar** as medidas.

**Resolução.**
1. **Dados privados:** a quantidade, a soma, a menor e a maior.
2. **Registrar:** some 1 à quantidade e o valor à soma. Atualize a menor e a maior, se for o caso.
3. **A primeira medida** é a menor e a maior ao mesmo tempo. Começar a maior em 0 daria erro num dia em que só faz frio abaixo de zero.
4. **Sem nenhuma medida,** as três consultas recusam. Não existe média de nada.

**Exemplo.** Com 21, 18,5, 24 e 19,5: menor 18,5, maior 24 e média 83 / 4 = **20,75**.

**Invariante:** menor ≤ média ≤ maior.

**O preço.** A memória é a mesma para 4 ou 4 milhões de medidas. Em troca, há perguntas sem resposta: qual foi a medida das 15 h, qual é a do meio, como desfazer a última. A escolha dos dados decide quais operações são possíveis.

### 8. Qual operação quebra a regra?
**Enunciado.** O TAD Intervalo guarda `inicio` e `fim`, e a regra é `inicio ≤ fim`. O construtor confere isso. Quais destas operações podem quebrar a regra?

```cpp
void deslocar(int d)    { inicio += d; fim += d; }
void encolher(int d)    { inicio += d; fim -= d; }
void mudarInicio(int x) { inicio = x; }
int  tamanho() const    { return fim - inicio; }
```

**Resolução.** Tente quebrar cada uma, a partir de [2, 8]:

| Operação | Resultado | A regra vale? |
|---|---|---|
| `deslocar(-10)` | [−8, −2] | sempre: a distância não muda |
| `encolher(3)` | [5, 5] | sim |
| `encolher(4)` | [6, 4] | **não** |
| `mudarInicio(9)` | [9, 8] | **não** |
| `tamanho()` | 6 | sempre: não muda nada |

**Conserto.** `encolher` deve recusar quando 2d passa do tamanho. `mudarInicio` deve recusar um valor maior que o fim.

**E um d negativo em `encolher`?** O intervalo cresce, e a regra continua valendo. Se isso não fizer sentido para quem usa, a operação também pode recusar.

**Resposta:** `encolher` e `mudarInicio`. Conferir só no construtor não basta.

### 9. TAD Semáforo
**Enunciado.** Um semáforo passa por verde, amarelo e vermelho, e volta ao verde. Crie um TAD em que não seja possível pular uma cor.

**Resolução.**
1. **Domínio:** `enum class Cor { Verde, Amarelo, Vermelho };`
2. **Dado privado:** a cor atual. O construtor começa no vermelho, por segurança.
3. **Operações:** `cor()`, que consulta, e `avancar()`, que vai para a próxima. **Não** há `mudarCor(cor)`.

```cpp
void Semaforo::avancar() {
    switch (atual) {
        case Cor::Verde:    atual = Cor::Amarelo;  break;
        case Cor::Amarelo:  atual = Cor::Vermelho; break;
        case Cor::Vermelho: atual = Cor::Verde;    break;
    }
}
```

**Exemplo.** Do vermelho, 100 avanços dão 33 voltas completas e mais 1: **verde**.

**Uma consulta a mais.** O verde dura 30 s, o amarelo 5 e o vermelho 25: uma volta de 60 s. Se o verde começou no segundo 0, que cor está acesa no segundo 1.000? O resto de 1.000 por 60 é 40, e o vermelho vai do 35 ao 59: **vermelho**.

**A lição.** O que protege o semáforo é a operação que **não** existe.

### 10. Recusar, avisar ou corrigir?
**Enunciado.** Quem usa um TAD faz um pedido impossível. Escolha uma resposta para cada caso: (a) pôr o volume em 15, numa escala de 0 a 10; (b) incluir uma música numa lista de reprodução cheia; (c) criar uma data com o mês 13.

**Resolução.** Há três respostas comuns:

| Caso | Resposta | Por quê |
|---|---|---|
| (a) volume 15 | **corrigir** para 10 | quem girou o botão até o fim queria o máximo |
| (b) lista cheia | **avisar**, devolvendo `false` | é uma situação esperada, e o programa decide o que mostrar |
| (c) mês 13 | **recusar**, com uma exceção | não há data parecida que sirva, e o objeto não pode nascer errado |

**Exemplo do volume.** Começando em 7: +5 vai para 10, e −20 vai para 0. Mais 3 dá **3**, e não −5: o TAD não lembra o quanto passou do limite.

**Corrigir tem um risco.** Trocar o mês 13 por 12 esconderia um erro de quem chamou, e ele apareceria longe dali.

**Regra comum às três:** o estado continua válido depois do pedido, e a escolha está escrita no `.h`.

### 11. Quantidade decidida na hora
**Enunciado.** Num jardim, cada regador molha um círculo. O programa pergunta quantos regadores haverá, reserva o espaço e só depois lê cada círculo.

**Resposta em C++:**

```cpp
int n = 0;
if (!(std::cin >> n) || n < 0) return 1;
std::vector<Circulo> regadores;
regadores.reserve(n);                     // reserva o espaço sem criar círculos
// a cada leitura: regadores.emplace_back(Ponto2D(x, y), raio);
```

**Resolução.** Com `new Circulo[n]`, o C++ exigiria um construtor sem parâmetros, e seria preciso inventar um círculo padrão. O `reserve` separa **reservar** de **criar**.

### 12. TAD Placar
**Enunciado.** Num set de vôlei, ganha quem chega a pelo menos 25 pontos com 2 de vantagem. Crie um TAD que conte os pontos e saiba quando o set acabou.

**Resolução.**
1. **Dados privados:** os pontos dos dois times.
2. **`acabou()`:** o maior é pelo menos 25 **e** a diferença é pelo menos 2.
3. **`ponto(time)`:** se o set acabou, recusa. Se não, soma 1.

| Placar | Acabou? |
|---|---|
| 25 a 23 | sim |
| 25 a 24 | não: falta a vantagem |
| 26 a 24 | sim |
| 24 a 10 | não: falta chegar a 25 |

**Por que não guardar um campo `acabou`?** Ele pode ser calculado a partir dos pontos. Guardado, seria mais uma coisa para manter certa em toda operação.

**Invariante.** Depois de 25 a 24, só há dois próximos placares: 26 a 24, que acaba, e 25 a 25. Por isso, quando um time passa de 25, a diferença nunca é maior que 2. Um 30 a 12 é impossível neste TAD.

### 13. Dez vezes um décimo
**Enunciado.** Some 1/10 dez vezes, uma vez com `double` e outra com a classe `Racional`. Os dois resultados são iguais a 1?

**Resolução.**
- **Com `double`:** 0,1 não tem forma exata em binário. A soma dá 0,9999999999999999, e `soma == 1.0` responde **não**.
- **Com `Racional`:** cada soma é exata, e o construtor reduz a fração:

1/10, 1/5, 3/10, 2/5, 1/2, 3/5, 7/10, 4/5, 9/10, **1**

Comparar com `Racional(1, 1)` responde **sim**.

**Quando usar cada um?** Uma medida, como a altura de alguém, já tem erro, e o `double` serve. Uma conta que precisa fechar, como dividir uma herança em terços, pede a fração exata.

**O preço.** Cada soma de frações faz três multiplicações, uma soma e a redução. E os números crescem: somar 1/2, 1/3, 1/5, 1/7 e 1/11 já dá denominador 2.310.

### 14. Qual fração é maior?
**Enunciado.** Acrescente ao TAD Racional a operação `menor`, sem usar divisão.

**Resolução.** Para comparar a/b com c/d, multiplique os dois lados por b · d:

a/b < c/d quando **a · d < c · b**

```cpp
bool Racional::menor(const Racional& r) const { return num * r.den < r.num * den; }
```

**Exemplo.** 3/7 e 2/5: 3 · 5 = 15, e 2 · 7 = 14. Como 15 não é menor que 14, 3/7 é a maior.

**Onde o invariante trabalha.** Multiplicar por um número negativo inverte a comparação. Sem a regra do denominador positivo, compare 1/−2 com 1/3: 1 · 3 < 1 · (−2) é falso, e a função diria que −1/2 não é menor que 1/3. Com a regra, a fração vira −1/2, e −3 < 2 é verdadeiro.

**Resposta:** uma linha, sem nenhum `if`. Quem garante isso é o construtor.

### 15. Multiplicar polinômios
**Enunciado.** O TAD Polinômio soma e subtrai. Acrescente a multiplicação, usando só o que ele já tem.

**Resolução.** Cada termo de um multiplica cada termo do outro. O monômio já sabe multiplicar, e `somar` já junta os termos iguais:

```cpp
Polinomio vezes(const Polinomio& p, const Polinomio& q) {
    Polinomio r;
    for (const Monomio& a : p.termos())
        for (const Monomio& b : q.termos())
            r.somar(a.vezes(b));
    return r;
}
```

**Exemplo.** (x + 2) · (x − 2):
- os quatro produtos são x², −2x, 2x e −4;
- −2x e 2x se cancelam, e `somar` tira o termo;
- resultado: **x² − 4**.

**Outro.** (x + y) · (x + y) = x² + xy + yx + y² = **x² + 2xy + y²**. Os termos xy e yx têm os mesmos expoentes e se juntam.

**Quantos termos?** No máximo n · m. Pode haver menos, como nos dois exemplos.

**A lição.** A função fica **fora** da classe e só usa operações públicas. Ela não tem como quebrar o invariante.

### 16. TAD Conjunto de letras
**Enunciado.** Crie um TAD para um conjunto de letras minúsculas, sem acento, com inserir, consultar, contar e unir. "banana" tem o conjunto {a, b, n}.

**Resolução.** Um conjunto não tem ordem nem repetição. Basta saber, de cada letra, se ela está ou não.

1. **Dado privado:** 26 respostas "sim" ou "não". Elas cabem nos bits de um inteiro de 32: o bit 0 é o a, o bit 1 é o b, e assim até o z.
2. **Inserir:** ligue o bit da letra. Se já estava ligado, nada muda, e a repetição se resolve sozinha.
3. **Consultar:** olhe o bit.
4. **Unir:** junte os bits dos dois, com `|`.
5. **Recusar** o que não for de a até z.

**Exemplo.** Em "banana", os bits são 0, 1 e 13: 1 + 2 + 8.192 = **8.195**. "cabana" tem {a, b, c, n}. A união das duas tem 4 letras, as mesmas de "cabana".

**Quem usa não vê os bits.** Trocar o inteiro por um vetor de 26 `bool` não mudaria nenhum programa. Se um dia entrarem letras com acento, essa troca será necessária, e só o TAD muda.

### 17. Que teste pega cada erro?
**Enunciado.** Três pessoas escreveram a operação `avancar` do TAD Relógio (exercício 6), e as três erraram. Quais destes testes mostram cada erro?

- **Versão 1:** `total = total + minutos;`
- **Versão 2:** `total = (total + minutos) % 1440;`
- **Versão 3:** soma e, se passou de 1.439, tira 1.440 **uma vez**. Se ficou negativo, soma 1.440 uma vez.

**Resolução.**

| Teste | Certo | Versão 1 | Versão 2 | Versão 3 |
|---|---|---|---|---|
| 10:00 mais 30 minutos | 10:30 | passa | passa | passa |
| 23:50 mais 25 minutos | 00:15 | **falha** | passa | passa |
| 00:10 menos 30 minutos | 23:40 | **falha** | **falha** | passa |
| 12:00 mais 3.000 minutos | 14:00 | **falha** | passa | **falha** |

O último: 720 + 3.000 = 3.720. Tirando 1.440 duas vezes, sobram 840 minutos, que são 14 horas. A versão 3 tira uma vez só e fica com 2.280, fora do dia.

**A lição.** O primeiro teste não pega nenhum erro. Os bons testes ficam nas **bordas** do invariante: passar do fim, passar do começo e dar mais de uma volta.

**Resposta:** o segundo pega a 1, o terceiro pega a 1 e a 2, e o quarto pega a 1 e a 3. É preciso ter o terceiro e o quarto.

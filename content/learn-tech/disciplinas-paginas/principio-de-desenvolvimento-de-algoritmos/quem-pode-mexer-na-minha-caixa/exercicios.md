# Quem pode mexer na minha caixa?: exercícios resolvidos

Antes de responder, desenhe as caixas: quem tem uma cópia, e quem aponta para a mesma lista?

## Cópia ou endereço?

### 1. Mudar um número
**Enunciado.** O que aparece? `function f(x) { x = 10; } let a = 3; f(a); console.log(a);`

**Resposta.** 3. A função mudou a cópia.

### 2. Mudar uma lista
**Enunciado.** E aqui? `function g(v) { v.push(10); } const b = [3]; g(b); console.log(b.length);`

**Resposta.** 2. A lista é a mesma dos dois lados.

### 3. A lista e o const
**Enunciado.** No exercício anterior, a lista foi criada com `const`. Isso não deveria impedir a mudança?

**Resposta.** Não. O `const` impede que `b` aponte para outra lista. O que há dentro dela pode mudar.

## Responder e guardar

### 4. Três medidas de uma vez
**Enunciado.** Uma rotina recebe metros e precisa entregar decímetros, centímetros e milímetros. Como, sem variável de fora?

**Resposta.** Devolvendo um objeto: `return { dm: m * 10, cm: m * 100, mm: m * 1000 }`. Com 2 metros: 20, 200 e 2.000.

### 5. O zero de verdade
**Enunciado.** No exemplo das sobras, as vendas pares poderiam incluir um zero de verdade. O que daria errado em esconder os zeros?

**Resposta.** Uma venda zero sumiria junto com os lugares vazios. Por isso se guarda a quantidade, e não um valor especial.

### 6. Pedir mais do que há
**Enunciado.** Por que `maisVendidos(cardapio, 10)` não dá erro, com três sabores?

**Resposta.** O `slice` para no fim da lista e devolve os três. Se a tela promete dez, avise que há menos.

## Testar e decidir

### 7. O teste que faltou
**Enunciado.** Escreva o teste que teria pego o erro do Ivo.

**Resposta.** Usar uma lista que **não** esteja em ordem de vendas, guardar os nomes antes, chamar a rotina e comparar com os nomes depois. Se mudou, falhou. Com a lista já em ordem, o teste passaria por sorte.

### 8. Copiar sempre?
**Enunciado.** Copiar a lista antes de mexer nela evita surpresas. Copiar sempre é bom?

**Resposta.** Custa memória e um pouco de tempo. Numa lista de cem, ninguém nota. Numa de milhões, a cópia ocupa memória, mas o demorado é ordenar: faça isso uma vez, fora do laço, e guarde o resultado. Se a memória não der, ordene no lugar, com o nome avisando.

### 9. A conta que continua
**Enunciado.** Uma rotina de contar ímpares entre dois números soma numa variável de fora, zerada antes da chamada. Que defeito pode aparecer?

**Resposta.** Na segunda chamada, se ninguém zerar, a conta continua da anterior. Zerar **dentro** e devolver a quantidade resolve.

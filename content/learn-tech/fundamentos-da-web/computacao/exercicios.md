# Exercícios resolvidos

> As respostas em código são lidas desta página e executadas em testes automáticos. As outras foram conferidas à mão, e as contas da 9, 10 e 11 também estão nos testes. Dá para colar as respostas em Pascal na [demonstração](/fundamentos-da-web/computacao/demonstracao).

# Pensar

## 1. Quatro pilares
**Enunciado.** Organize uma festa usando os quatro pilares.

**Resposta.** Decompor: convidados, comida, lugar, música. Padrão: comida e bebida são "quantidade por pessoa vezes pessoas". Abstrair: para calcular a comida, o nome do convidado não importa, só o número. Algoritmo: conte, multiplique, some 10% e compre.

## 2. Quem está em cada lugar?
**Enunciado.** Ana, Beto e Caio estão em fila. Beto não é o primeiro. Caio está logo atrás de Ana. Qual é a ordem?

**Resposta.** Caio vem logo atrás de Ana, então os dois andam juntos: ou Ana, Caio, Beto, ou Beto, Ana, Caio. Beto não é o primeiro. Sobra Ana, Caio, Beto. É uma dedução.

# Consertar os programas em Pascal

## 3. Tipo de triângulo
**Enunciado.** Faça 3, 3, 3 dar "EQUILÁTERO".

**Resposta.** Pergunte o caso mais específico primeiro:
```pascal
Program Triangulo;
var a, b, c : real;
Begin
  readln(a, b, c);
  if (a >= b + c) or (b >= a + c) or (c >= a + b) then
    writeln('NÃO É TRIÂNGULO')
  else if (a = b) and (b = c) then
    writeln('EQUILÁTERO')
  else if (a = b) or (b = c) or (a = c) then
    writeln('ISÓSCELES')
  else
    writeln('QUALQUER');
End.
```

## 4. União sem repetir
**Enunciado.** No programa "União", junte R e S em X. Quem já está em X não entra de novo.

**Resposta.**
```pascal
Program Uniao;
var
  r : array[1..10] of integer;
  s : array[1..20] of integer;
  x : array[1..30] of integer;
  i, j, n : integer;
  tem : boolean;
Begin
  for i := 1 to 10 do r[i] := i + 2;
  for i := 1 to 20 do s[i] := i + 2;
  n := 0;
  for i := 1 to 10 do
  begin
    n := n + 1;
    x[n] := r[i];
  end;
  for i := 1 to 20 do
  begin
    tem := false;
    for j := 1 to n do
      if x[j] = s[i] then tem := true;
    if not tem then
    begin
      n := n + 1;
      x[n] := s[i];
    end;
  end;
  for i := 1 to n do write(x[i], '; ');
End.
```
R não tem repetidos. Se tivesse, a mesma conferência valeria para ele.

## 5. Elementos comuns
**Enunciado.** Conserte o programa "Elementos comuns": mostre os que estão em R e em S.

**Resposta.** Guarde quantos já achou, em `n`, e escreva sempre na próxima posição:
```pascal
Program Comuns;
var
  r, y : array[1..10] of integer;
  s : array[1..20] of integer;
  i, j, n : integer;
Begin
  for i := 1 to 10 do r[i] := i + 2;
  for i := 1 to 20 do s[i] := i + 2;
  n := 0;
  for i := 1 to 10 do
    for j := 1 to 20 do
      if r[i] = s[j] then
      begin
        n := n + 1;
        y[n] := r[i];
        break;
      end;
  for i := 1 to n do write(y[i], '; ');
End.
```

## 6. Só em R
**Enunciado.** Conserte o programa "Só em R": mostre os elementos de R que não estão em S. Ali, S vai de 5 a 24.

**Resposta.** O índice de S é `j`:
```pascal
Program SoEmR;
var
  r : array[1..10] of integer;
  s : array[1..20] of integer;
  i, j : integer;
  ecomum : boolean;
Begin
  for i := 1 to 10 do r[i] := i + 2;
  for i := 1 to 20 do s[i] := i + 4;
  for i := 1 to 10 do
  begin
    ecomum := false;
    for j := 1 to 20 do
      if r[i] = s[j] then ecomum := true;
    if not ecomum then write(r[i], '; ');
  end;
End.
```

# Algoritmos

## 7. A primeira posição
**Enunciado.** Numa lista em ordem com repetidos, ache a **primeira** posição do valor, com busca binária.

**Resposta.** Ao achar, guarde e continue procurando à esquerda:
```js
function primeira(lista, alvo) {
  let [de, ate, achou] = [0, lista.length - 1, -1];
  while (de <= ate) {
    const meio = Math.floor((de + ate) / 2);
    if (lista[meio] === alvo) achou = meio;
    if (lista[meio] >= alvo) ate = meio - 1;
    else de = meio + 1;
  }
  return achou;
}
```

## 8. Multiplicar matrizes
**Enunciado.** Escreva em JavaScript a multiplicação do programa "Multiplicar A por B", para qualquer tamanho. Recuse tamanhos que não combinam.

**Resposta.**
```js
function multiplicar(a, b) {
  if (a[0].length !== b.length) throw new Error("as colunas de A precisam ser tantas quantas as linhas de B");
  return a.map((linha) => b[0].map((_, j) => linha.reduce((soma, x, k) => soma + x * b[k][j], 0)));
}
```
São três laços: para matrizes n por n, O(n³).

## 9. Qual é o custo?
**Enunciado.** a) n² + 200n + 300; b) 5n + 20; c) um laço de 1 a n que divide n por 2 a cada volta; d) quantas comparações a seleção faz com 20 números?

**Resposta.** a) O(n²): o maior termo manda; b) O(n); c) O(log n); d) 19 + 18 + ... + 1 = 190.

# Códigos, imagem e segurança

## 10. Conserte a mensagem
**Enunciado.** Chegou `0 1 1 0 1 1 1` num código de Hamming (7, 4). Qual era a mensagem?

**Resposta.** Grupo de p1, posições 1, 3, 5, 7: 0, 1, 1, 1, ímpar. Grupo de p2, posições 2, 3, 6, 7: 1, 1, 1, 1, par. Grupo de p4, posições 4 a 7: 0, 1, 1, 1, ímpar. Erro em 1 + 4 = 5. Corrigida: `0 1 1 0 0 1 1`. Os dados, nas posições 3, 5, 6 e 7, são `1 0 1 1`.

## 11. O poste
**Enunciado.** Um poste de 3 m está a 6 m da câmera. Outro, igual, está a 18 m. Quantas vezes o primeiro parece maior? E na projeção ortográfica?

**Resposta.** 3 / 6 = 0,5 e 3 / 18 = 0,17: três vezes maior. Na ortográfica, os dois ficam iguais.

## 12. Ache o risco
**Enunciado.** O que há de errado aqui, e como corrigir?
`banco.prepare("SELECT * FROM pessoas WHERE nome = '" + nome + "'").all()`

**Resposta.** O texto digitado vira parte do comando. Use um parâmetro:
```js
function procurar(banco, nome) {
  return banco.prepare("SELECT id, nome FROM pessoas WHERE nome = ?").all(nome);
}
```
E peça só as colunas de que precisa, em vez de `*`.

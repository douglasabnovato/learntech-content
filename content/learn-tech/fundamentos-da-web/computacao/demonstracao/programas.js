// Os programas em Pascal da aula. Os que têm "com erro" no nome são para consertar nos exercícios.
globalThis.PROGRAMAS = {
  "1. Começo/Olá": `program Ola;
begin
  writeln('Olá! Este programa só escreve.');
  writeln('Mude o texto e rode de novo.');
end.
`,
  "1. Começo/Maior e menor": `program MaiorEMenor;
{ Lê números até chegar um zero. O zero não entra na conta. }
var
  n, maior, menor : integer;
begin
  readln(n);
  maior := n;
  menor := n;
  while n <> 0 do
  begin
    if n > maior then maior := n;
    if n < menor then menor := n;
    readln(n);
  end;
  writeln('Maior = ', maior);
  writeln('Menor = ', menor);
end.
`,
  "1. Começo/Tipo de triângulo (com erro)": `program Triangulo;
{ Tem um erro: três lados iguais não dão EQUILÁTERO. Veja o exercício 3. }
var
  a, b, c : real;
begin
  readln(a, b, c);
  if (a >= b + c) or (b >= a + c) or (c >= a + b) then
    writeln('NÃO É TRIÂNGULO')
  else if (a = b) or (b = c) or (a = c) then
    writeln('ISÓSCELES')
  else if (a = b) and (b = c) then
    writeln('EQUILÁTERO')
  else
    writeln('QUALQUER');
end.
`,
  "1. Começo/Fibonacci": `program Fibonacci;
{ Cada número é a soma dos dois anteriores.
  Num compilador em que integer tem 16 bits, troque por longint para passar de 21 números. }
var
  quantos, i, atual, proximo, soma : integer;
begin
  readln(quantos);
  atual := 1;
  proximo := 1;
  for i := 1 to quantos do
  begin
    write(atual, '; ');
    soma := atual + proximo;
    atual := proximo;
    proximo := soma;
  end;
end.
`,
  "1. Começo/Soma de frações": `program Fracoes;
{ Com 4: 1/4 + 2/3 + 3/2 + 4/1. O de cima sobe, e o de baixo desce. }
var
  n, i : integer;
  s : real;
begin
  readln(n);
  s := 0;
  for i := 1 to n do
    s := s + i / (n - i + 1);
  writeln('S = ', s:0:4);
end.
`,
  "1. Começo/Média da turma": `program MediaDaTurma;
{ Lê notas até chegar 999, que só avisa o fim. }
var
  nota, soma : real;
  alunos : integer;
begin
  soma := 0;
  alunos := 0;
  readln(nota);
  while nota <> 999 do
  begin
    soma := soma + nota;
    alunos := alunos + 1;
    readln(nota);
  end;
  if alunos = 0 then
    writeln('Nenhuma nota.')
  else
    writeln('Média de ', alunos, ' alunos: ', soma / alunos:0:2);
end.
`,
  "1. Começo/Mudar o contador do for (com erro)": `program Pulos;
{ Quer escrever 1, 3, 5, 7 e 9, e muda o contador dentro do for.
  Aqui roda, mas outros compiladores recusam. }
var
  i : integer;
begin
  for i := 1 to 10 do
  begin
    write(i, ' ');
    i := i + 1;
  end;
end.
`,
  "1. Começo/De dois em dois, com while": `program PulosCertos;
{ O while deixa você cuidar do contador. }
var
  i : integer;
begin
  i := 1;
  while i <= 10 do
  begin
    write(i, ' ');
    i := i + 2;
  end;
end.
`,
  "2. Vetor/Acima da média": `program AcimaDaMedia;
{ O vetor guarda as notas: só depois da última se sabe a média. }
var
  notas : array[1..5] of real;
  i : integer;
  soma, media : real;
begin
  soma := 0;
  for i := 1 to 5 do
  begin
    readln(notas[i]);
    soma := soma + notas[i];
  end;
  media := soma / 5;
  writeln('Média: ', media:0:1);
  for i := 1 to 5 do
    if notas[i] > media then
      writeln('Aluno ', i, ' ficou acima, com ', notas[i]:0:1);
end.
`,
  "2. Vetor/Inverter": `program Inverter;
{ Troca o primeiro com o último, o segundo com o penúltimo, até o meio. }
var
  v : array[1..7] of integer;
  i, guarda : integer;
begin
  for i := 1 to 7 do v[i] := i * i;
  for i := 1 to 7 div 2 do
  begin
    guarda := v[i];
    v[i] := v[8 - i];
    v[8 - i] := guarda;
  end;
  for i := 1 to 7 do write(v[i], '; ');
end.
`,
  "2. Vetor/União (com erro)": `program Uniao;
{ Tem um erro: quem está em R e em S aparece duas vezes. Veja o exercício 4. }
var
  r : array[1..10] of integer;
  s : array[1..20] of integer;
  x : array[1..30] of integer;
  i : integer;
begin
  for i := 1 to 10 do r[i] := i + 2;
  for i := 1 to 20 do s[i] := i + 2;
  for i := 1 to 10 do x[i] := r[i];
  for i := 1 to 20 do x[10 + i] := s[i];
  for i := 1 to 30 do write(x[i], '; ');
end.
`,
  "2. Vetor/Elementos comuns (com erro)": `program Comuns;
{ Tem um erro: mostra só o último, e o resto fica em zero. Veja o exercício 5. }
var
  r, y : array[1..10] of integer;
  s : array[1..20] of integer;
  i, j, n : integer;
begin
  for i := 1 to 10 do r[i] := i + 2;
  for i := 1 to 20 do s[i] := i + 2;
  for i := 1 to 10 do
    for j := 1 to 20 do
    begin
      n := 1;
      if r[i] = s[j] then y[n] := r[i];
    end;
  for i := 1 to 10 do write(y[i], '; ');
end.
`,
  "2. Vetor/Só em R (com erro)": `program SoEmR;
{ Tem um erro: deveria mostrar só 3 e 4. Veja o exercício 6. }
var
  r : array[1..10] of integer;
  s : array[1..20] of integer;
  i, j : integer;
  ecomum : boolean;
begin
  for i := 1 to 10 do r[i] := i + 2;
  for i := 1 to 20 do s[i] := i + 4;
  for i := 1 to 10 do
  begin
    ecomum := false;
    for j := 1 to 20 do
      if r[i] = s[i] then ecomum := true;
    if not ecomum then write(r[i], '; ');
  end;
end.
`,
  "2. Vetor/Ordenar pela bolha": `program Bolha;
{ Troca vizinhos fora de ordem. Depois da última troca, o resto já está no lugar. }
var
  v : array[1..10] of integer;
  i, j, fim, ultima, guarda : integer;
begin
  for i := 1 to 10 do v[i] := (i * 7) mod 11;
  write('Antes:  ');
  for i := 1 to 10 do write(v[i], ' ');
  writeln;
  fim := 10;
  while fim > 1 do
  begin
    ultima := 1;
    for j := 1 to fim - 1 do
      if v[j] > v[j + 1] then
      begin
        guarda := v[j];
        v[j] := v[j + 1];
        v[j + 1] := guarda;
        ultima := j;
      end;
    fim := ultima;
  end;
  write('Depois: ');
  for i := 1 to 10 do write(v[i], ' ');
end.
`,
  "2. Vetor/Busca binária": `program BuscaBinaria;
{ O vetor está em ordem. Cada pergunta joga fora a metade. }
var
  v : array[1..100] of integer;
  i, alvo, de, ate, meio, onde, perguntas : integer;
begin
  for i := 1 to 100 do v[i] := i * 3;
  readln(alvo);
  de := 1;
  ate := 100;
  onde := 0;
  perguntas := 0;
  while (de <= ate) and (onde = 0) do
  begin
    meio := (de + ate) div 2;
    perguntas := perguntas + 1;
    if v[meio] = alvo then onde := meio
    else if v[meio] < alvo then de := meio + 1
    else ate := meio - 1;
  end;
  if onde = 0 then
    writeln(alvo, ' não está no vetor. Perguntas: ', perguntas)
  else
    writeln(alvo, ' está na posição ', onde, '. Perguntas: ', perguntas);
end.
`,
  "2. Vetor/Busca um a um": `program BuscaUmAUm;
{ Serve para qualquer vetor, em ordem ou não. Compare as perguntas com a busca binária. }
var
  v : array[1..100] of integer;
  i, alvo : integer;
begin
  for i := 1 to 100 do v[i] := i * 3;
  readln(alvo);
  i := 1;
  while (i < 100) and (v[i] <> alvo) do i := i + 1;
  if v[i] = alvo then
    writeln(alvo, ' está na posição ', i, '. Perguntas: ', i)
  else
    writeln(alvo, ' não está no vetor. Perguntas: ', i);
end.
`,
  "3. Matriz/Linha por linha": `program LinhaPorLinha;
{ O laço de fora anda nas linhas. Troque os dois laços para andar por colunas. }
var
  m : array[1..3, 1..4] of integer;
  i, j : integer;
begin
  for i := 1 to 3 do
    for j := 1 to 4 do
      m[i, j] := i * 10 + j;
  for i := 1 to 3 do
  begin
    for j := 1 to 4 do write(m[i, j]:4);
    writeln;
  end;
end.
`,
  "3. Matriz/Somas de linhas e colunas": `program Somas;
var
  m : array[1..3, 1..3] of integer;
  i, j, linha, coluna, diagonal, total : integer;
begin
  for i := 1 to 3 do
    for j := 1 to 3 do
      m[i, j] := i + j;
  diagonal := 0;
  total := 0;
  for i := 1 to 3 do
  begin
    linha := 0;
    coluna := 0;
    for j := 1 to 3 do
    begin
      linha := linha + m[i, j];
      coluna := coluna + m[j, i];
    end;
    writeln('Linha ', i, ': ', linha, '. Coluna ', i, ': ', coluna);
    diagonal := diagonal + m[i, i];
    total := total + linha;
  end;
  writeln('Diagonal: ', diagonal);
  writeln('Total: ', total);
end.
`,
  "3. Matriz/Abaixo da diagonal": `program AbaixoDaDiagonal;
{ Abaixo da diagonal, a linha é maior que a coluna. }
var
  i, j, soma : integer;
begin
  soma := 0;
  for i := 1 to 4 do
  begin
    for j := 1 to 4 do
      if i > j then
      begin
        write(i * j:4);
        soma := soma + i * j;
      end
      else
        write('   .');
    writeln;
  end;
  writeln('Soma: ', soma);
end.
`,
  "3. Matriz/Trocar linhas por colunas": `program Transposta;
var
  m : array[1..2, 1..3] of integer;
  t : array[1..3, 1..2] of integer;
  i, j : integer;
begin
  for i := 1 to 2 do
    for j := 1 to 3 do
    begin
      m[i, j] := (i - 1) * 3 + j;
      t[j, i] := m[i, j];
    end;
  for i := 1 to 3 do
    writeln(t[i, 1], ' ', t[i, 2]);
end.
`,
  "3. Matriz/Dividir pela diagonal (com erro)": `program DividirPelaDiagonal;
{ Tem um erro: a terceira linha tem zero na diagonal, e o programa para.
  Confira antes de dividir. }
var
  m : array[1..3, 1..3] of real;
  i, j : integer;
begin
  for i := 1 to 3 do
    for j := 1 to 3 do
      m[i, j] := i + j;
  m[3, 3] := 0;
  for i := 1 to 3 do
  begin
    for j := 1 to 3 do write(m[i, j] / m[i, i]:7:2);
    writeln;
  end;
end.
`,
  "3. Matriz/Contar peças de xadrez": `program Xadrez;
{ 0 é casa vazia, 1 é peão, e 2 é torre. O tabuleiro está no começo do jogo. }
var
  t : array[1..8, 1..8] of integer;
  i, j, vazias, peoes, torres : integer;
begin
  for j := 1 to 8 do
  begin
    t[2, j] := 1;
    t[7, j] := 1;
  end;
  t[1, 1] := 2;
  t[1, 8] := 2;
  t[8, 1] := 2;
  t[8, 8] := 2;
  vazias := 0;
  peoes := 0;
  torres := 0;
  for i := 1 to 8 do
  begin
    for j := 1 to 8 do
    begin
      write(t[i, j], ' ');
      if t[i, j] = 0 then vazias := vazias + 1
      else if t[i, j] = 1 then peoes := peoes + 1
      else torres := torres + 1;
    end;
    writeln;
  end;
  writeln(peoes, ' peões, ', torres, ' torres e ', vazias, ' casas sem peão nem torre');
end.
`,
  "3. Matriz/Multiplicar A por B": `program Multiplicar;
{ A tem 3 linhas e 3 colunas. B tem 3 linhas e 2 colunas. C tem 3 linhas e 2 colunas. }
var
  a : array[1..3, 1..3] of integer;
  b, c : array[1..3, 1..2] of integer;
  i, j, k : integer;
begin
  for i := 1 to 3 do
    for j := 1 to 3 do
      a[i, j] := (i - 1) * 3 + j;
  b[1, 1] := 1;  b[1, 2] := 0;
  b[2, 1] := 2;  b[2, 2] := 1;
  b[3, 1] := 4;  b[3, 2] := 2;
  for i := 1 to 3 do
  begin
    for j := 1 to 2 do
    begin
      c[i, j] := 0;
      for k := 1 to 3 do c[i, j] := c[i, j] + a[i, k] * b[k, j];
      write(c[i, j]:4);
    end;
    writeln;
  end;
end.
`,
};

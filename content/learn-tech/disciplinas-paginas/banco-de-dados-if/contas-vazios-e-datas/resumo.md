# Contas, vazios e datas

Uma escola tem 240 alunos no cadastro. A lista de quem mora em Juiz de Fora traz 150. A de quem mora em outra cidade, feita com `cidade <> 'Juiz de Fora'`, traz 62. Onde foram parar os outros **28**? Aqui, você refaz o engano com uma tabela pequena de aeroportos.

**Antes de começar:** [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql). O vazio do banco se chama `NULL`, e para achá-lo se escreve `IS NULL`. O `BETWEEN` inclui as duas pontas. O `GROUP BY` reúne as linhas de mesmo valor, para contar ou somar cada grupo. O banco é o do fim do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira). Para mudar dados sem susto, veja [Mudar e perguntar com cuidado](/disciplinas/banco-de-dados-ads/mudar-e-perguntar-com-cuidado).

## A ideia central: vazio quer dizer "não sei"
Um aeroporto fora do Brasil não tem estado. Para o banco, a coluna está vazia, e "não sei é diferente de MG?" responde "não sei". Só entra na lista o que é **verdadeiro**.

```sql
SELECT COUNT(*) FROM aeroporto WHERE uf = 'MG';
SELECT COUNT(*) FROM aeroporto WHERE uf <> 'MG';
SELECT COUNT(*) FROM aeroporto WHERE uf <> 'MG' OR uf IS NULL;
```
```tela
2
3
5
```

São 7 aeroportos, e 2 + 3 não dá 7. **Faça sempre essa soma:** os "sim", os "não" e os vazios têm de fechar o total.

## Três jeitos de contar
```sql
SELECT COUNT(*), COUNT(desconto), COUNT(DISTINCT desconto) FROM reserva;
```
```tela
10 | 8 | 4
```

- `COUNT(*)` conta linhas: 10 reservas.
- `COUNT(desconto)` conta as preenchidas: em 2, ninguém informou o desconto.
- `COUNT(DISTINCT desconto)` conta valores diferentes: 0, 10, 20 e 50.

## A média pula os vazios
```sql
SELECT AVG(desconto), SUM(desconto) * 1.0 / COUNT(*) FROM reserva;
```
```tela
17.5 | 14
```

17,5% é a média **de quem tem desconto informado**. 14% trata o vazio como zero. As duas contas são possíveis, e só o negócio sabe qual é a certa. Se vazio quer dizer "sem desconto", a segunda. Se quer dizer "esqueceram de anotar", a primeira.

No banco da aula, 58 das 424 rotas estavam sem preço. A média era 781,48 ou 674,58, conforme a escolha.

> `COALESCE(desconto, 0)` troca o vazio por zero. É uma **afirmação**: "vazio é zero". Só escreva se for verdade.

## Exemplo completo: quanto a companhia recebeu?
**1. A conta por reserva.** Preço menos o desconto:

```sql
SELECT p.nome, t.preco, r.desconto, t.preco * (100 - r.desconto) / 100.0 AS valor
FROM reserva r
JOIN passageiro p ON p.id = r.passageiro
JOIN voo v ON v.numero = r.numero AND v.dia = r.dia AND v.hora = r.hora
JOIN rota t ON t.id = v.rota
ORDER BY r.dia, r.hora, p.id;
```
```tela
Ana Lima | 200 | 0 | 200
Caio Lima | 200 | 50 | 100
Eva Lima | 200 | 50 | 100
Ana Lima | 220 | 0 | 220
Beto Reis | 200 | NULL | NULL
Ana Lima | 200 | 10 | 180
Ana Lima | 3000 | 10 | 2700
Beto Reis | 3000 | NULL | NULL
Dora Luz | 800 | 0 | 800
Beto Reis | NULL | 20 | NULL
```

Três linhas sem valor: duas sem desconto informado e uma sem preço. Qualquer conta com um vazio dá vazio.

**2. O total calado.** `SUM` ignora essas três sem avisar:

```sql
SELECT SUM(t.preco * (100 - r.desconto) / 100.0) FROM reserva r
JOIN voo v ON v.numero = r.numero AND v.dia = r.dia AND v.hora = r.hora JOIN rota t ON t.id = v.rota;
```
```tela
4300
```

**3. O total honesto.** Aqui, a companhia confirmou que desconto vazio é zero. O preço que falta ninguém sabe. Então some e **conte o que ficou de fora**:

```sql
SELECT SUM(t.preco * (100 - COALESCE(r.desconto, 0)) / 100.0) AS total, COUNT(*) - COUNT(t.preco) AS sem_preco FROM reserva r
JOIN voo v ON v.numero = r.numero AND v.dia = r.dia AND v.hora = r.hora JOIN rota t ON t.id = v.rota;
```
```tela
7500 | 1
```

R$ 7.500, mais uma passagem de preço desconhecido. São R$ 3.200 a mais que na versão calada.

## A vírgula que virou coluna
Para aumentar o preço em 25%, alguém escreve `preco * 1,25`, com a vírgula do português:

```sql
SELECT id, preco * 1,25 FROM rota WHERE id = 1;
SELECT id, preco * 1.25 FROM rota WHERE id = 1;
```
```tela
1 | 200 | 25
1 | 250
```

Em SQL, a casa decimal é **ponto**. A vírgula separa colunas: a primeira consulta devolve o preço vezes 1 e, ao lado, o número 25. Sem erro nenhum.

## Datas
**Guarde no formato ano-mês-dia.** `2026-03-01` funciona em qualquer país, e a ordem do texto é a ordem do tempo. `'05/ABR/97'`, com o mês em letras e o ano com dois algarismos, depende da configuração do banco e tem um problema extra: 97 é 1997 ou 2097?

**O dia 2 inteiro.** Se a coluna traz dia e hora, `BETWEEN` até `'2026-03-02'` para na meia-noite:

```sql
SELECT COUNT(*) FROM voo WHERE dia || ' ' || hora BETWEEN '2026-03-01' AND '2026-03-02';
SELECT COUNT(*) FROM voo WHERE dia || ' ' || hora >= '2026-03-01' AND dia || ' ' || hora < '2026-03-03';
```
```tela
3
5
```

O segundo jeito, **do começo até antes do dia seguinte**, serve com ou sem hora.

**Somar tempo pode mudar o dia.** O voo 50 sai às 23h30 e atrasa 380 minutos, que são 6h20:

```sql
SELECT datetime(dia || ' ' || hora, '+380 minutes') FROM voo WHERE numero = 50;
```
```tela
2026-03-05 05:50:00
```

**Idade não é ano menos ano.** Quem nasceu em agosto ainda não fez aniversário em março:

```sql
SELECT nome, 2026 - substr(nascimento, 1, 4) AS errada,
  2026 - substr(nascimento, 1, 4) - ('03-01' < substr(nascimento, 6)) AS em_1_de_marco
FROM passageiro WHERE id IN (2, 5, 7) ORDER BY id;
```
```tela
Beto Reis | 50 | 49
Ana Lima | 25 | 25
Fábio Nunes | 68 | 68
```

A comparação `'03-01' < mês e dia do nascimento` vale 1 quando o aniversário ainda não chegou, e desconta esse ano. **Este comando é do SQLite**, que guarda a data como texto e aceita subtrair uma comparação. Bancos com um tipo próprio para datas costumam recusá-lo, e têm funções prontas para a idade.

## Para fazer hoje
Escolha uma coluna que aceita vazio. Conte total, preenchidos e vazios. Depois escreva, em uma frase, o que o vazio quer dizer.

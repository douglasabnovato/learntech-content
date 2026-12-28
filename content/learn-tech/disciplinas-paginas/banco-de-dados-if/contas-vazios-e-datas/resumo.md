# Contas, vazios e datas

Uma escola tem 240 alunos no cadastro. A lista de quem mora em Juiz de Fora traz 150. A de quem mora em outra cidade, feita com `cidade <> 'Juiz de Fora'`, traz 62. Onde foram parar os outros **28**? Aqui, você refaz o engano com as nove exibições de uma rádio de bairro.

**Antes de começar:** [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql). O vazio do banco se chama `NULL`, e para achá-lo se escreve `IS NULL`. O `BETWEEN` inclui as duas pontas. O `GROUP BY` reúne as linhas de mesmo valor, para contar ou somar cada grupo. O banco é o do fim do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira). Para mudar dados sem susto, veja [Mudar e perguntar com cuidado](/disciplinas/banco-de-dados-ads/mudar-e-perguntar-com-cuidado).

## A ideia central: vazio quer dizer "não sei"
Numa das exibições da rádio, ninguém anotou de onde ela foi transmitida. Para o banco, a coluna está vazia, e "não sei é diferente de Morro da Antena?" responde "não sei". Só entra na lista o que é **verdadeiro**. Em outra coluna, o vazio pode querer dizer "não tem", como no `ramal` dos estúdios sem telefone interno. O banco trata os dois do mesmo jeito: quem cria a tabela é que precisa anotar o sentido.

```sql
SELECT COUNT(*) FROM exibicao WHERE transmitido = 'ANT';
SELECT COUNT(*) FROM exibicao WHERE transmitido <> 'ANT';
SELECT COUNT(*) FROM exibicao WHERE transmitido <> 'ANT' OR transmitido IS NULL;
```
```tela
6
2
3
```

São 9 exibições, e 6 + 2 não dá 9. **Faça sempre essa soma:** os "sim", os "não" e os vazios têm de fechar o total.

## Três jeitos de contar
Cada participação guarda quantos minutos a pessoa falou:

```sql
SELECT COUNT(*), COUNT(minutos), COUNT(DISTINCT minutos) FROM participacao;
```
```tela
11 | 9 | 7
```

- `COUNT(*)` conta linhas: 11 participações.
- `COUNT(minutos)` conta as preenchidas: em 2, ninguém anotou o tempo.
- `COUNT(DISTINCT minutos)` conta valores diferentes: 0, 10, 15, 20, 25, 30 e 40.

## A média pula os vazios
```sql
SELECT ROUND(AVG(minutos), 1), ROUND(SUM(minutos) * 1.0 / COUNT(*), 1) FROM participacao;
```
```tela
22.2 | 18.2
```

22,2 minutos é a média **de quem teve o tempo anotado**. 18,2 trata o vazio como zero. A certa depende do que o vazio quer dizer. Nesta rádio, ele quer dizer que ninguém anotou, e quem foi e não falou tem um 0: vale 22,2. Num banco que não é seu, pergunte antes.

> `COALESCE(minutos, 0)` troca o vazio por zero. É uma **afirmação**: "vazio é zero". Só escreva se for verdade.

## Exemplo completo: quanto a rádio recebeu?
**1. A conta por anúncio.** Quem vende o anúncio fica com 10%, e a rádio, com o resto:

```sql
SELECT p.nome, a.loja, a.valor, a.valor * 90 / 100.0 AS da_radio
FROM anuncio a JOIN programa p ON p.id = a.programa
ORDER BY a.numero;
```
```tela
Café da Rua | Padaria | 50 | 45
Café da Rua | Farmácia | 80 | 72
Café da Rua | Feira | NULL | NULL
Roda de Choro | Padaria | 30 | 27
```

O anúncio da Feira ainda não tem valor combinado. Qualquer conta com um vazio dá vazio.

**2. O total calado.** `SUM` ignora essa linha sem avisar:

```sql
SELECT SUM(valor), SUM(valor * 90 / 100.0) FROM anuncio;
```
```tela
160 | 144
```

Quem lê "R$ 160" pensa que são os quatro anúncios. São três.

**3. O total honesto.** O valor que falta ninguém sabe. Então some e **conte o que ficou de fora**:

```sql
SELECT SUM(valor) AS total, COUNT(*) - COUNT(valor) AS sem_valor FROM anuncio;
```
```tela
160 | 1
```

R$ 160, mais um anúncio de valor desconhecido. Com `SUM(COALESCE(valor, 0))`, o total também seria 160, só que afirmando uma coisa falsa: que o anúncio da Feira foi de graça.

## A vírgula que virou coluna
Para aumentar o valor em 25%, alguém escreve `valor * 1,25`, com a vírgula do português:

```sql
SELECT numero, valor * 1,25 FROM anuncio WHERE numero = 1;
SELECT numero, valor * 1.25 FROM anuncio WHERE numero = 1;
```
```tela
1 | 50 | 25
1 | 62.5
```

Em SQL, a casa decimal é **ponto**. A vírgula separa colunas: a primeira consulta devolve o valor vezes 1 e, ao lado, o número 25. Sem erro nenhum.

## Datas
**Guarde no formato ano-mês-dia.** `2026-05-04` funciona em qualquer país, e a ordem do texto é a ordem do tempo. `'05/ABR/97'`, com o mês em letras e o ano com dois algarismos, depende da configuração do banco e tem um problema extra: 97 é 1997 ou 2097?

**O dia 5 inteiro.** Quantas exibições houve em 4 e 5 de maio? Se o valor traz dia e hora, `BETWEEN` até `'2026-05-05'` para na meia-noite em que o dia 5 começa:

```sql
SELECT COUNT(*) FROM exibicao WHERE dia || ' ' || hora BETWEEN '2026-05-04' AND '2026-05-05';
SELECT COUNT(*) FROM exibicao WHERE dia || ' ' || hora >= '2026-05-04' AND dia || ' ' || hora < '2026-05-06';
```
```tela
3
5
```

O segundo jeito, **do começo até antes do dia seguinte**, serve com ou sem hora.

**Somar tempo pode mudar o dia.** O Plantão da Chuva, programa 3, começou às 23h40 e dura 45 minutos. Quando acabou? A função `datetime` é do SQLite, e outros bancos têm as suas:

```sql
SELECT datetime(dia || ' ' || hora, '+45 minutes') FROM exibicao WHERE programa = 3;
```
```tela
2026-05-06 00:25:00
```

**Idade não é ano menos ano.** A Rosa Melo mais nova faz anos em 5 de maio. No dia 4, ela ainda tem 16:

```sql
SELECT nome, 2026 - substr(nascimento, 1, 4) AS errada,
  2026 - substr(nascimento, 1, 4) - ('05-04' < substr(nascimento, 6)) AS em_4_de_maio
FROM pessoa WHERE id IN (2, 3, 5) ORDER BY id;
```
```tela
Tião Prado | 42 | 42
Rosa Melo | 17 | 16
Nair Cruz | 18 | 18
```

A Nair nasceu em 4 de maio e faz 18 anos no próprio dia. A comparação `'05-04' < mês e dia do nascimento` vale 1 quando o aniversário ainda não chegou, e desconta esse ano. **Este comando foi escrito para o SQLite**, que não tem um tipo próprio para datas: aqui, elas são texto. Outros bancos podem recusá-lo. Procure na documentação do seu as funções de data.

## Para fazer hoje
Escolha uma coluna que aceita vazio. Conte total, preenchidos e vazios. Depois escreva, em uma frase, o que o vazio quer dizer.

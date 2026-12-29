# Contas, vazios e datas: usos práticos

A fonte foi lida em 26/12/2026.

## 1. A nota média que subiu sozinha
Um aplicativo pede uma nota de 0 a 10 no fim do atendimento. Em março, a média foi 8,1; em abril, 8,9. A equipe comemora. Mas, em abril, a pergunta virou opcional, e quase só quem gostou respondeu.

O manual do SQLite diz com clareza: `avg()` é a média dos valores **não vazios**. A conta está certa, e a leitura é que falhou. Ao lado de toda média, mostre `COUNT(nota)` e `COUNT(*)`: "8,9, com 120 respostas de 900 atendimentos".

**Fonte:** [SQLite, funções de agregação, em inglês](https://www.sqlite.org/lang_aggfunc.html)

## 2. O fechamento que perde o último dia
**Exemplo nosso.** O relatório de março usa `BETWEEN '2026-03-01' AND '2026-03-31'`, e a coluna guarda dia e hora. O período acaba à zero hora do dia 31, e quase todas as vendas desse dia ficam de fora. Não há erro, e a diferença só aparece na conferência com o caixa.

Escreva do começo do mês até **antes** do começo do outro: `quando >= '2026-03-01' AND quando < '2026-04-01'`. A mesma forma serve para o dia, a semana e o ano.

## 3. "Não tem" ou "não perguntei"?
**Exemplo nosso.** Na ficha de uma excursão, o campo "alergias" está vazio em 12 das 40 fichas. A cozinha precisa saber: são 12 pessoas sem alergia, ou 12 que ninguém perguntou?

O vazio não responde. Aqui vale ter dois campos: "perguntamos?", com sim ou não, e "quais alergias". Aí o vazio do segundo passa a ter um só sentido. A pergunta a fazer é sempre a mesma: o que acontece se eu entender errado?

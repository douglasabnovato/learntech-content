# Pedir ao dono da casa: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Mais rápido que os arquivos
O SQLite guarda um banco inteiro num arquivo só. A equipe dele mediu a leitura de pedaços de uns 10 KB, como miniaturas de fotos. Ler de dentro do banco foi cerca de **35% mais rápido** que ler um arquivo para cada uma.

O motivo que eles apontam é a porta deste capítulo. Com arquivos separados, há um pedido de abrir e um de fechar **para cada foto**. Com o banco, abre-se e fecha-se uma vez.

**Fonte:** [SQLite, mais rápido que o sistema de arquivos](https://www.sqlite.org/fasterthanfs.html), em inglês

## 2. O registro que sumia
**Exemplo nosso.** Um programa de estoque caía toda madrugada, e o registro terminava sempre no meio de uma frase. As últimas linhas estavam juntadas na memória quando ele morria. Pediram para esvaziar a cada linha de erro. Na noite seguinte, a causa estava escrita.

## 3. A cópia de segurança "com sucesso"
**Exemplo nosso.** Um script copiava os dados e depois escrevia "pronto". O disco encheu em março, e ele seguiu escrevendo "pronto". Ninguém olhava o número de saída da cópia. Trocaram a linha: só escreve se a cópia sair com zero.

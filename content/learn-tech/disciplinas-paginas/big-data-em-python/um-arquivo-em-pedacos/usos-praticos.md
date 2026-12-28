# Um arquivo em pedaços: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O índice que acorda desconfiado
Quando o índice do HDFS liga, ele entra num modo de segurança. Espera as máquinas dizerem que blocos têm e só sai depois que uma parte combinada deles foi confirmada, com mais trinta segundos de folga. Aí manda copiar o que estiver com cópias de menos.

**O que fazer:** depois de uma queda, não libere o sistema só porque ele ligou. Escreva uma lista do que precisa ser conferido antes de abrir a porta.

**Fonte:** [Hadoop, desenho do HDFS](https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html)
## 2. A lixeira que esvazia sozinha
No HDFS, se a lixeira estiver ligada, o arquivo apagado pelos comandos comuns vai para lá e pode ser recuperado por um tempo. Vencido o prazo, o índice apaga de vez, e os blocos são liberados.

**O que fazer:** descubra, no serviço que você usa, se existe lixeira, se ela está ligada e quantos dias guarda. Depois, recupere um arquivo de teste para ter certeza.

**Fonte:** [Hadoop, desenho do HDFS](https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html)
## 3. As fotos da formatura
**Exemplo nosso:** um fotógrafo guarda os trabalhos em dois discos, na mesma gaveta. A cópia protege do disco que quebra. Não protege do furto da gaveta nem da pasta apagada por engano e depois "sincronizada" nos dois.

**O que fazer:** leve uma das cópias para outro endereço, com data, e não a atualize no mesmo dia que a primeira. Uma vez por mês, abra uma foto de lá.

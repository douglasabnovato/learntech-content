# Pontos e ligações: usos práticos

A fonte foi lida em 26/12/2026.

## 1. O arquivo que precisa do outro, que precisa do primeiro
Num programa, cada arquivo é um ponto, e "precisa de" é uma ligação com sentido. Se o arquivo A precisa do B, e o B precisa do A, há uma **volta**.

O Node.js explica o que faz quando os arquivos são ligados com `require`: para não rodar para sempre, um dos dois recebe o outro **ainda pela metade**. O sintoma é uma função que "não existe", embora esteja escrita no arquivo.

**O nosso conselho:** leve para um terceiro arquivo a parte de que os dois precisam. A volta some.

**Fonte:** [Node.js, módulos, seção Cycles](https://nodejs.org/api/modules.html)

## 2. "Pessoas que talvez você conheça"
**Exemplo nosso.** Uma rede de amizades é um grafo. Quem sugerir? Os vizinhos dos seus vizinhos que ainda não são seus vizinhos.

É a busca em largura, parada no **segundo** passo:

1. no primeiro, chegam os seus amigos;
2. no segundo, os amigos deles;
3. tire você e quem já é seu amigo.

Para pôr em ordem, conte por quantos amigos cada pessoa foi alcançada. Com três amigos em comum, ela vem antes de quem tem um.

## 3. Desligar um servidor
**Exemplo nosso.** Uma empresa ia desligar uma máquina antiga, e ninguém sabia quem ainda a usava. Montaram a lista de "quem chama quem", com as ligações tiradas dos registros de acesso.

A pergunta não era "quem ela chama?", e sim "quem chega até ela?". Por isso, a visita seguiu as setas **ao contrário**, a partir da máquina. Apareceram três sistemas de que ninguém tinha se lembrado: dois chamavam direto, e o terceiro, por meio de um deles.

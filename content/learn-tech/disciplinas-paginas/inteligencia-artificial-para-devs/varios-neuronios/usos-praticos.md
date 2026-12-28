# Vários neurônios: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Dias de treino em duas placas
A AlexNet, de 2012, treinou por cinco a seis dias em duas placas de vídeo, com 1,2 milhão de imagens. Cada placa custava 500 dólares no lançamento.

**O que fazer:** antes de treinar do zero, meça o tempo de cem exemplos. Multiplique para chegar ao total de exemplos, e de novo pelo número de vezes que a rede passará por todos. A AlexNet passou 90 vezes. Para imagens comuns, procure uma rede já treinada e ajuste só o fim.

**Fonte:** [Wikipédia, AlexNet (em inglês)](https://en.wikipedia.org/wiki/AlexNet)
## 2. A ferramenta envelhece antes da ideia
Três ferramentas conhecidas pararam. A página do Theano diz que o laboratório que o fazia encerrou o desenvolvimento e que ele continua como PyTensor. A do CNTK anuncia a 2.7 como a última versão principal. O MXNet foi aposentado em setembro de 2023.

**O que fazer:** antes de escolher uma ferramenta, veja a data da última versão e se há aviso de fim no alto da página do projeto.

**Fontes:** [Theano](https://github.com/Theano/Theano), [CNTK](https://github.com/microsoft/CNTK) e [Apache Attic, MXNet](https://attic.apache.org/projects/mxnet.html), em inglês
## 3. A rede que não aprendia
**Exemplo nosso, inventado:** o erro ficou parado por dois dias, e a equipe trocou a rede três vezes. O problema era outro: as imagens tinham sido embaralhadas, e os rótulos, não.

**O que fazer:** antes de trocar a rede, tente fazê-la decorar quatro exemplos. Se nem isso ela consegue, o defeito está no caminho dos dados ou na conta.

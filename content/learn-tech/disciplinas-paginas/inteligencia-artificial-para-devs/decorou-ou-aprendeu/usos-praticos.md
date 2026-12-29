# Decorou ou aprendeu?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Os pepinos que enganaram a rede
Um engenheiro treinou uma rede com 7 mil fotos de pepinos separados pela mãe. Nas imagens de teste, o acerto passou de 95%. No uso real, caiu para cerca de 70%, e ele suspeitou de sobreajuste.

**O que fazer:** teste com fotos tiradas no lugar de uso, em outro dia, de preferência por outra pessoa. Só esse número vale para prometer.

**Fonte:** [Google Cloud, os pepinos e a rede (em inglês)](https://cloud.google.com/blog/products/gcp/how-a-japanese-cucumber-farmer-is-using-deep-learning-and-tensorflow)
## 2. O alarme que toca muito e perde muito
Um modelo que avisa de infecção grave, já em uso num hospital, foi avaliado por fora. Ele deu alerta em 18% das internações e, mesmo assim, não identificou 67% dos pacientes que tinham o problema.

**O que fazer:** ao avaliar um alarme, peça os dois números: quantas vezes ele toca e quantos casos ele perde. Um só não basta.

**Fonte:** [Avaliação externa de um modelo de alerta, 2021 (em inglês)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233)
## 3. Um erro que tem nome no manual
O manual do scikit-learn chama de erro de método treinar e testar com os mesmos dados. Um modelo que só repetisse os rótulos vistos tiraria nota máxima. O manual também avisa que ajustar opções olhando o teste deixa vazar para o modelo o que se sabe dele.

**O que fazer:** separe o teste no primeiro dia, guarde em outro arquivo e anote quando ele for aberto.

**Fonte:** [scikit-learn, validação cruzada (em inglês)](https://scikit-learn.org/stable/modules/cross_validation.html)

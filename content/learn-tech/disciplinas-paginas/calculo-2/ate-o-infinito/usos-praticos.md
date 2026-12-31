# Até o infinito: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O degrau que o programa não viu
O SciPy, biblioteca de Python para ciência, tem a função `quad`, que calcula integrais por número. Ela aceita infinito como ponta, e devolve dois valores: a integral e uma estimativa do erro.

O manual faz dois avisos. O resultado só vale se a integral **converge**: se ela diverge, não há garantia. E trechos bruscos podem passar despercebidos. O exemplo de lá é um degrau de área 1. Entre −1 e 1, a função acerta. Entre −1 e 10.000, devolve 0, com erro estimado também 0. Olhe a função antes, e quebre o trecho onde ela muda.

**Fonte:** manual do SciPy, [scipy.integrate.quad](https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.quad.html), em inglês.

## 2. A média que nunca assenta
**Exemplo nosso.** Uma equipe mediu o tamanho dos arquivos enviados, em megabytes. A curva parecia 1/x², de 1 em diante. A área total é 1, como deve ser. Então pediram a média.

A média soma x vezes 1/x², que é 1/x, e essa diverge. Com arquivos de até 10, a média dá 2,6. Com arquivos de até 1.000, 6,9. A cada mês, um arquivo gigante a empurrava para cima. A equipe passou a publicar a mediana, que é 2 e não se mexe.

## 3. Dois jeitos de esquecer
**Exemplo nosso.** Um aplicativo dá nota a quem visita todo dia, e as visitas antigas valem menos. No primeiro plano, o peso cai pela metade a cada dia: 1, 1/2, 1/4. A nota chega perto de 2 e para.

No segundo, o peso é 1 dividido pela idade: 1, 1/2, 1/3. Com dez dias, a nota é 2,9. Com mil, 7,5, e continua subindo. No primeiro plano, dez dias e mil dias dão quase o mesmo: 2. Os dois pesos vão a zero, e só um põe **teto** na nota.

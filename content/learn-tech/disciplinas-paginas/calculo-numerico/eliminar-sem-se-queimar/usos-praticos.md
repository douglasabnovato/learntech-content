# Eliminar sem se queimar: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Diga que matriz você tem
A função do SciPy que resolve sistemas aceita uma dica: que tipo de matriz é essa. Há opções para a triangular, a simétrica, a positiva definida e outras, e cada uma usa a rotina própria. Sem a dica, ela confere a matriz e tenta descobrir sozinha.

Ela também separa dois casos que se confundem. Se a matriz é singular, a conta para com **erro**. Se é mal condicionada, a resposta sai, com um **aviso**. O aviso não é enfeite: é o capítulo 2 falando.

**Fonte:** manual do SciPy, [linalg.solve](https://docs.scipy.org/doc/scipy/reference/generated/scipy.linalg.solve.html), em inglês.

## 2. Quinhentas vezes a mesma matriz
**Exemplo nosso.** Um simulador resolve, por dia, 500 sistemas com a mesma matriz de 1.000 letras. Só o lado direito muda. Quem programou manda eliminar tudo de novo, cada vez.

São 500 vezes 333 milhões de multiplicações: perto de 167 bilhões. Guardando L e U, é uma eliminação e 500 substituições de 1 milhão: 833 milhões. São perto de **200 vezes** menos, sem trocar de computador.

## 3. A resposta que passou na conferência
**Exemplo nosso.** Alguém resolveu x + y = 2 e x + 1,0001y = 2,0001 e entregou (2, 0). Conferiu: a primeira conta fecha, e a segunda erra 0,0001. "Está ótimo."

A solução é (1, 1). O erro é de 1 em cada letra. O resíduo diz quanto a conta não fecha. Não diz a que distância está a resposta, quando as retas são quase paralelas.


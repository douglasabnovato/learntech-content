# O que sobra: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Em que máquina mora este dado?
O Redis é um banco que guarda dados na memória e pode se espalhar por várias máquinas. Ele divide tudo em **16.384** gavetas. Para achar a gaveta de uma chave, faz uma conta com as letras dela e fica com o **resto por 16.384**.

A mesma chave dá sempre a mesma gaveta. O programa só precisa saber que máquina guarda cada uma. Quando chega uma máquina nova, mudam-se gavetas inteiras, e a conta continua igual.

**Fonte:** [Redis, especificação do cluster](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/), em inglês. A palavra "gaveta" é nossa, no lugar de *slot*, e o segundo parágrafo também.

## 2. A escala de seis pessoas
**Exemplo nosso.** Seis vizinhos cuidam de uma horta, um por dia. Em vez de uma lista para o ano, combinaram: conte os dias desde o primeiro e veja o resto por 6. Resto 0 é a primeira pessoa. No dia 100 desde o começo, o resto é 4: a quinta.

## 3. A posição menos um
**Exemplo nosso.** Um carrossel de fotos voltava uma posição com `(i - 1) % 5`. Na primeira foto, dava −1, e a tela ficava vazia. Somaram 5 antes: `(i - 1 + 5) % 5`. Da primeira, agora se volta para a última.

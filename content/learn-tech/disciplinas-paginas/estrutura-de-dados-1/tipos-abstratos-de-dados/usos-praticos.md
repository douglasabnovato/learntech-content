# Tipos abstratos de dados: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Os textos do Python mudaram por dentro
Na versão 3.3, o Python trocou a forma de guardar textos. Antes, cada caractere ocupava sempre o mesmo espaço. Depois, passou a ocupar **1, 2 ou 4 bytes**, conforme o maior código de caractere que aparece no texto. Um texto só com letras sem acento usa 1 byte por letra.

Um dos motivos foi a memória. O outro foi tratar melhor os caracteres raros, como os emojis, em alguns sistemas. Num teste com o Django citado na proposta, o espaço dos textos caiu de 6,4 milhões para 2,2 milhões de bytes, em comparação com a configuração mais larga.

É a cena "Trocar o que há dentro sem mexer fora" da [demonstração](/laboratorio/tipos-abstratos-de-dados). As regras de adaptação da proposta falam só de extensões escritas em C, que olhavam a parte de dentro. É esse o custo de furar a invisibilidade.

**Fonte:** [PEP 393, Flexible String Representation](https://peps.python.org/pep-0393/)

## 2. Colisão em jogos
Muitos jogos cercam os personagens com um círculo invisível. Para saber se dois se tocaram, o teste mede a distância entre os centros e compara com a **soma dos raios**. Se for menor, houve colisão.

São as peças deste capítulo: o TAD Ponto calcula a distância, e o TAD Círculo guarda o centro e o raio.

A documentação da MDN traz um cuidado parecido com o do nosso invariante. No exemplo dela, a posição guardada é a do canto de cima à esquerda, e é preciso somar o raio para achar o centro. Num TAD, essa conta ficaria num lugar só.

**Fonte:** [MDN, 2D collision detection](https://developer.mozilla.org/en-US/docs/Games/Techniques/2D_collision_detection)

## 3. A sonda que misturou unidades
Em setembro de 1999, a NASA perdeu a sonda Mars Climate Orbiter quando ela chegava a Marte. O programa em terra usava unidades inglesas, e o da sonda, o sistema métrico. Sem a conversão, os cálculos de trajetória saíram errados, e a sonda passou perto demais do planeta.

O número estava lá, mas o **significado** dele, não. Um `double` aceita qualquer medida. A ligação com o capítulo é nossa: um TAD para a grandeza, que só se cria informando a unidade, faria a conversão num lugar só e recusaria a mistura.

**Fonte:** [NASA, Mars Climate Orbiter](https://science.nasa.gov/mission/mars-climate-orbiter/)

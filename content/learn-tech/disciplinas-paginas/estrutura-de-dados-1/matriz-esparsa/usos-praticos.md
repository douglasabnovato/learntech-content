# Matrizes e matriz esparsa: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Computação científica: os formatos COO e CSR
A biblioteca SciPy, do Python, tem um formato chamado **COO**. Ele guarda os valores e, à parte, as coordenadas de cada um. É a mesma ideia dos três vetores deste capítulo.

A documentação recomenda cada formato para uma fase:
- **COO para montar** a matriz, porque as entradas podem chegar em qualquer ordem;
- **CSR para calcular**, porque é melhor em contas, produtos por vetor e cortes por linha.

O CSR parte das triplas em ordem de linha e faz uma troca. Em vez de repetir o número da linha em cada valor, guarda onde cada linha começa. É o próximo passo natural do que vimos aqui.

Uma diferença: no COO da SciPy, a mesma posição pode aparecer mais de uma vez, e os valores são somados na conversão. No nosso TAD, atribuir de novo substitui o valor.

O mesmo formato serve para trocar arquivos. O **Matrix Market**, do NIST, descreve a matriz com uma linha de tamanhos e uma linha "i, j, valor" por elemento. É a mesma ideia das nossas triplas, mas lá os índices começam em 1.

**Fontes:**
- [SciPy, `coo_array`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.sparse.coo_array.html)
- [SciPy, guia de matrizes esparsas](https://docs.scipy.org/doc/scipy/tutorial/sparse.html)
- [NIST, formatos do Matrix Market](https://math.nist.gov/MatrixMarket/formats.html)

## 2. Sistemas de recomendação
Imagine uma matriz em que cada linha é uma pessoa, cada coluna é um filme e cada valor é uma nota. Ninguém avalia tudo, então quase todas as posições ficam vazias.

O artigo sobre o Netflix Prize dá os números do conjunto de treino: mais de 100 milhões de notas, cerca de 500 mil clientes e mais de 17 mil filmes. A conta é nossa: seriam 8,5 bilhões de posições, com perto de **1,2%** preenchidas.

Há uma diferença importante em relação ao nosso TAD. Aqui a posição vazia **não significa zero**, e sim "não sabemos". Por isso, os modelos do artigo aprendem com as notas que existem e tentam prever as que faltam.

**Fonte:** Y. Koren, R. Bell e C. Volinsky, "Matrix Factorization Techniques for Recommender Systems", *Computer*, v. 42, n. 8, p. 30–37, 2009. DOI: [10.1109/MC.2009.263](https://doi.org/10.1109/MC.2009.263). [Cópia em PDF](https://homepages.math.uic.edu/~lreyzin/s15_mcs590/koren09.pdf).

## 3. Grafos e redes
Uma rede de amigos, de ruas ou de páginas é um grafo: pontos ligados por arestas. Ela cabe numa **matriz de adjacência**, com 1 na posição (a, b) quando existe a ligação de a para b.

Numa rede grande, cada ponto se liga a poucos outros, e a matriz é quase toda de zeros. O artigo do GraphBLAS observa que a matriz cheia não é uma boa forma de guardar um grafo esparso. O interesse por matrizes voltou com as boas estruturas para matrizes esparsas.

O ganho vai além da memória. Um passo da busca em largura, que descobre os vizinhos dos pontos já visitados, equivale a multiplicar a matriz por um vetor. O GraphBLAS padroniza operações desse tipo, e uma delas é montar a matriz a partir de triplas.

O [capítulo de grafos](/disciplinas/estrutura-de-dados-1/grafos) volta a esse assunto.

**Fonte:** J. Kepner e outros, "Graphs, Matrices, and the GraphBLAS: Seven Good Reasons", 2015. [arXiv:1504.01039](https://arxiv.org/abs/1504.01039).

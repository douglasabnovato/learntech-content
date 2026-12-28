# Contagem e radix

Antes deste capítulo, leia [vetores](/disciplinas/algoritmos/vetores) e [Só os k primeiros e o sorteio justo](/disciplinas/laboratorio-de-programacao-1/so-os-k-primeiros-e-o-sorteio-justo). A última parte trata de testar e achar defeitos, e vale para qualquer programa.

## A ideia do capítulo em quatro linhas
- Se os valores são inteiros numa faixa pequena, dá para ordenar sem comparar um com o outro.
- O valor vira **posição** de um vetor de contadores.
- Para números grandes, ordene por um algarismo de cada vez, da unidade para a frente.
- Um programa só está pronto depois de testado, e o teste bom é o que consegue falhar.

## Ordenar contando

### Só os valores
São 200 notas de 0 a 100. Crie 101 contadores, conte e depois escreva cada nota quantas vezes ela apareceu:
```c
quantas[nota]++;
```
São duas passadas: uma pelas notas e outra pelos contadores. O custo é proporcional a n + k, com n valores e k contadores. Comparando um valor com o outro, nenhum método garante menos do que cerca de n × log₂ n comparações.

**O que o método pede:**
- valores inteiros, ou que virem inteiros, como as letras;
- uma faixa conhecida e pequena. Para ordenar 10 valores de até 1 bilhão, seriam 1 bilhão de contadores;
- conferir a faixa **antes** de usar o valor como posição. Uma nota 101 escreveria fora do vetor.

Para valores negativos, some uma folga: de −5 a 5, use a posição `valor + 5`.

O programa `contagem.c` faz isso.

### Fichas inteiras
Escrever a nota outra vez serve para números soltos. Se cada nota tem um nome, é preciso levar a ficha. Descubra onde cada nota **começa**:

| Nota | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Quantas | 1 | 3 | 0 | 2 |
| Começa em | 0 | 1 | 4 | 4 |

Cada uma começa onde a anterior começa, mais a quantidade da anterior. Depois, passe pelas fichas na ordem em que chegaram:
```c
para[posicao[x]] = de[i];
posicao[x]++;
```
Sem a segunda linha, uma ficha cai por cima da outra.

Quem empata sai na ordem em que chegou: o método é **estável**. O programa `turma.c` mostra isso com nomes. O preço é um segundo vetor.

## Radix: um algarismo de cada vez
Para números de 0 a 999.999.999, a contagem direta pede contadores demais. Mas cada **algarismo** vai só de 0 a 9.

Faça uma passada de contagem para cada casa, da unidade para a frente:

| Começo | Pela unidade | Pela dezena |
|---|---|---|
| 21 | 21 | 11 |
| 12 | 11 | 12 |
| 11 | 12 | 21 |

Na última passada, 11 e 12 empatam na dezena. Eles ficam certos porque a passada anterior já os pôs em ordem, e a contagem não troca os empatados. **Se a passada não fosse estável, o radix não funcionaria.**

A última passada manda mais que as outras. Por isso, ela precisa ser a da casa que vale mais.

### Quanto custa
São d passadas, uma para cada algarismo do **maior** número. Cada uma passa pelos n valores e pelos 10 contadores: o custo é proporcional a d × (n + 10).

| Situação | O que usar |
|---|---|
| muitas notas, idades ou letras | contagem |
| muitos inteiros de poucos algarismos | radix |
| poucos valores, ou de tamanhos muito diferentes | uma ordenação por comparação |
| números com vírgula, textos longos, regras de comparação | uma ordenação por comparação |

Os programas de verdade costumam usar 256 contadores no lugar de 10. Assim, um inteiro de 32 bits pede só 4 passadas.

O programa `radix.c` mostra o vetor depois de cada casa. Ele para quando acabam os algarismos do maior número.

## Na prática: testar e achar defeitos

### Escolher os casos
Um caso comum quase sempre passa. Os defeitos moram nas pontas:

| Caso | Na ordenação por contagem |
|---|---|
| nenhum valor, ou um só | o programa aguenta? |
| todos iguais | um contador recebe tudo |
| os extremos da faixa | 0 e 100 |
| logo depois dos extremos | −1 e 101 devem ser recusados |
| entrada que não é número | recusar, sem travar |

Escreva a resposta esperada **antes** de rodar. Senão, é fácil achar que a tela está certa.

### Um programa que testa outro
Com poucas linhas, o computador confere centenas de casos. O programa `provas.c` sorteia vetores e compara duas respostas: a da função rápida e a de uma lenta, tão simples que dá para conferir lendo. Se uma difere da outra, ele mostra o teste, a posição e os dois valores.

A semente fixa faz o mesmo erro aparecer de novo. E prove que o teste funciona: estrague a função de propósito e veja se ele reclama. Um teste que nunca falhou ainda não mostrou que serve.

### Achar o defeito
1. **Repita.** Ache uma entrada que sempre dá errado.
2. **Diminua.** Tire valores enquanto o erro continuar. Com 3 números, dá para fazer no papel.
3. **Olhe por dentro.** Escreva as variáveis na tela a cada volta do laço. O defeito está antes do primeiro valor estranho.
4. **Mude uma coisa só.** Com duas mudanças, não se sabe qual resolveu.
5. **Guarde o caso.** Ele entra na lista de testes, para o defeito não voltar.

O compilador ajuda de graça. Com `-Wall -Wextra`, ele avisa sobre linhas suspeitas. Com `-fsanitize=address,undefined`, o programa para no momento em que usa uma posição que não existe.

A [demonstração](/laboratorio/contagem-e-radix) mostra as contagens, as passadas, um defeito achado com um `printf` e três erros.

## Para conferir se entendeu
1. Por que não ordenar CPFs com um contador para cada um?
2. Quantas passadas o radix faz com os números 7, 81 e 1.204?
3. Você corrigiu o defeito. O que falta fazer?

<details>
<summary>Respostas</summary>

1. São 11 algarismos. Seriam 100 bilhões de contadores.
2. Quatro, por causa do 1.204. O 7 é tratado como 0007.
3. Rodar todos os testes outra vez e guardar o caso que falhava.

</details>

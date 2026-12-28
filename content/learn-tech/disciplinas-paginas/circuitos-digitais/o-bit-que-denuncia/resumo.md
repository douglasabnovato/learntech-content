# O bit que denuncia

Um bit virou no caminho. O número 11 chegou como 9, e nada parece errado: 9 é um número tão bom quanto 11. Para perceber, é preciso mandar algo a mais. Para **consertar**, bastam três bits bem colocados.

**Antes de começar:** o "ou exclusivo", em [Sim, não, e, ou](/disciplinas/arquitetura-de-computadores/sim-nao-e-ou).

## A ideia central: deixar espaço entre os válidos
Se todo padrão de bits é válido, um erro leva de um válido a outro. Ninguém nota. Com bits a mais, só alguns padrões são válidos, e o erro cai no vazio.

- Distância **2** entre válidos: dá para **notar** um erro.
- Distância **3**: dá para **consertar** um. O recebido fica mais perto do certo que de qualquer outro.

## Paridade: um bit para notar
Acrescente um bit que deixe par o total de uns. `1011` tem três: vai `10111`. Chegou com um número ímpar de uns? Houve erro. Onde, não se sabe. E dois erros se escondem um ao outro.

## Exemplo completo: Hamming (7,4)
Quatro bits de dados e três que conferem. O segredo é o lugar: os que conferem ficam nas posições 1, 2 e 4.

| Posição | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| quem é | **c1** | **c2** | d | **c4** | d | d | d |

Cada um confere as posições cujo número, em binário, contém o dele:

- c1: posições 1, 3, 5, 7;
- c2: posições 2, 3, 6, 7;
- c4: posições 4, 5, 6, 7.

**Mandar `1011`.** Os dados vão para 3, 5, 6 e 7. Para cada conferência dar par: c1 = 0, c2 = 1, c4 = 0. Vai **`0110011`**.

**No caminho, o quinto bit vira:** chega `0110111`.

**Conferir:** o grupo de c1 tem 0, 1, 1, 1: ímpar, **falhou**. O de c2 tem 1, 1, 1, 1: par. O de c4 tem 0, 1, 1, 1: ímpar, **falhou**.

**Some os que falharam:** 1 + 4 = **5**. Vire o quinto bit. Pronto.

Um programa nosso testou os 16 dados com cada um dos 7 erros: 112 consertos certos em 112. Com **dois** erros, porém, ele "conserta" onde não devia: troca um terceiro bit, que estava certo, e entrega **três** erros. Sempre, nos 336 casos possíveis. Por isso as [memórias com correção](https://en.wikipedia.org/wiki/ECC_memory) costumam levar mais um bit de paridade: conserta um erro e avisa quando são dois. O nome disso é SECDED.

A [demonstração](/laboratorio/o-bit-que-denuncia) vira um bit, acha qual foi e mostra o que acontece quando viram dois.

## Gray: mudar um bit de cada vez
De 3 (`011`) para 4 (`100`) mudam três bits. Se um sensor lê bem na hora da troca, pode ver qualquer coisa: 7, 0, 2. No código de **Gray**, vizinhos diferem em **um** bit:

`000 001 011 010 110 111 101 100`

É a ordem das colunas do mapa de Karnaugh, e a dos [discos que medem ângulos](https://en.wikipedia.org/wiki/Gray_code). A receita: `n ^ (n >> 1)`.

## Passo a passo: escolher a proteção
1. O que acontece se um erro passar?
2. Dá para pedir de novo? Notar basta.
3. Não dá, como na memória? Conserte.
4. Os erros vêm sozinhos ou em grupo? Risco em disco é grupo: Hamming simples não serve.
5. Conte e registre os consertos. Muitos avisam que a peça está morrendo.

## Para fazer hoje
Escreva quatro bits, codifique e vire um. Peça a alguém que ache qual foi.

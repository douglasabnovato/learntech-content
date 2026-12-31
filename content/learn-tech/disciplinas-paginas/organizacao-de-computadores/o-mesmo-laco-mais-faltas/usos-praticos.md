# O mesmo laço, dezesseis vezes mais faltas: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Virar a tabela antes de multiplicar
Um artigo sobre memória mede a multiplicação de duas tabelas de 1.000 por 1.000. No jeito direto, uma delas é lida **por colunas**: 16,8 bilhões de ciclos. Depois, o autor copia essa tabela virada, para ler por linhas: **3,9 bilhões**, já contando a cópia.

É menos de um quarto do tempo, com as mesmas contas. O que mudou foi a ordem da visita.

**Fonte:** [Memória, parte 5: o que o programador pode fazer, LWN](https://lwn.net/Articles/255364/), em inglês

## 2. O filtro que andava de lado
**Exemplo nosso.** Um programa clareava fotos ponto por ponto, coluna por coluna. Com fotos pequenas, ninguém reclamava. Com as de uma câmera nova, travava. A foto é guardada linha após linha, e trocar a ordem dos dois laços bastou. O teste com foto pequena tinha escondido o problema.

## 3. O preço velho na vitrine
**Exemplo nosso.** Um site guardava a página pronta por 10 minutos. O dono mudou um preço, e um cliente ainda viu o antigo. É a pergunta da escrita: agora ou depois? Passaram a apagar a página guardada quando o preço muda.

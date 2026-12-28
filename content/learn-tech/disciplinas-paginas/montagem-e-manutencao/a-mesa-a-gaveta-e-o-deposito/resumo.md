# A mesa, a gaveta e o depósito

"Seu computador está sem memória." Uma pessoa apaga fotos para resolver. Outra compra um disco maior. Nenhuma das duas mexeu no problema. A palavra é a mesma, e as peças são outras.

**Antes de começar:** o [capítulo 1](/disciplinas/montagem-e-manutencao/apertei-o-botao-e-nada) mostra onde ficam as peças.

## A ideia central: perto é pequeno, longe é grande
| \ | No escritório | No computador | Sem energia |
|---|---|---|---|
| Na mão | o papel que você lê | registradores e *cache*, dentro do processador | some |
| Na mesa | o que está em uso hoje | memória RAM | some |
| No depósito | tudo o que você guarda | disco: SSD ou HD | **fica** |

O rápido é caro, e por isso é pouco. O grande é lento. O computador passa o dia **trazendo para perto** o que vai usar.

**"Sem memória"** é a mesa cheia. Apagar fotos esvazia o depósito, e não a mesa.

## Exemplo completo: por que um pouquinho de cache ajuda tanto
Num processador antigo e bem estudado, o Pentium M, buscar um dado custava, em batidas do relógio:

| Onde estava | Batidas |
|---|---|
| no cache mais próximo (L1) | cerca de 3 |
| no cache seguinte (L2) | cerca de 14 |
| na memória | cerca de 240 |

**1. Sem cache,** cada busca custaria 240.

**2. Com um cache que acerta 95% das vezes:** toda busca paga 3 para olhar perto. Em 5% delas, paga mais 240.

3 + 0,05 × 240 = **15** batidas em média.

**3. Se acertar 99%:** 3 + 0,01 × 240 = **5,4**.

**4. Repare.** De 95% para 99% parece pouco, mas a espera caiu a um terço. O que pesa é o **erro**: ele foi de 5% para 1%.

**5. Para quem programa.** Percorrer uma lista em ordem acerta quase sempre, porque o vizinho já veio junto. Pular de um lado para o outro erra muito.

## Quando a mesa enche
O sistema leva para o disco o que está parado e traz de volta quando precisa. Isso salva o trabalho, mas o disco é **muito** mais lento que a memória. É a causa comum do computador que "pensa" para trocar de janela.

| O sintoma | O que ajuda |
|---|---|
| lento com muitas abas e programas | mais memória, ou menos abas |
| demora para ligar e abrir programas | trocar o HD por SSD |
| "disco cheio" | apagar, mover, disco maior |
| lento só em jogo ou vídeo | placa de vídeo |

## As pistas da placa
Placa de vídeo e discos rápidos usam o PCI Express, que funciona como estrada: mais **pistas**, mais carga. Um encaixe `x16` tem 16 pistas; um `x4`, 4. Cada geração dobra a velocidade, mais ou menos: na 3.0, uma pista leva perto de 1 GB por segundo, e na 4.0, 2.

Um disco `x4` da geração 4.0 num encaixe da 3.0 **funciona**, mas na velocidade da 3.0. A peça mais lenta manda.

## Passo a passo: o que comprar?
1. Abra o gerenciador de tarefas com os programas de todo dia abertos.
2. Memória acima de 90%? Comece por ela.
3. Memória folgada e disco sempre em 100%? É HD? Troque por SSD.
4. Veja no manual que tipo de memória a placa aceita. DDR4 **não encaixa** em lugar de DDR5.
5. Compre uma coisa só e meça de novo.

## Para fazer hoje
Veja quanta memória está em uso agora. Feche o navegador e veja de novo.

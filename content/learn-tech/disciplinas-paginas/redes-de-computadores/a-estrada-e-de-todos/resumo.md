# A estrada é de todos

Às seis da tarde, a estrada para. Ninguém bateu: há carro demais. Se cada motorista acelerar, piora. A internet tem a mesma estrada e nenhum guarda. Quem evita o congestionamento são os próprios computadores, cada um diminuindo por conta própria.

**Antes de começar:** a janela, do [capítulo 2](/disciplinas/redes-de-computadores/nao-espere-na-porta).

## A ideia central: subir devagar, cair depressa
Ninguém diz ao seu computador quanto cabe na rede. Ele **experimenta**: aumenta a janela aos poucos até perder um pacote. A perda é o sinal.

- **Começo** (*slow start*): dobra a cada ida e volta: 1, 2, 4, 8. Apesar da fama de "lento", é a fase mais rápida.
- **Depois do limiar** (*ssthresh*): soma 1 por ida e volta. É cautela.
- **Perda leve:** se chegam três confirmações repetidas, um pacote sumiu, e os seguintes passaram. A janela cai à metade.
- **Perda grave:** o relógio tocou, e nada passa. Volta a 1.

## Exemplo completo: 16 idas e voltas
Limiar 8. Na oitava, confirmações repetidas. Na décima terceira, o relógio toca.

```text
1 2 4 8 9 10 11 12 6 7 8 9 10 1 2 4
```

1. **1, 2, 4, 8:** dobrou até o limiar.
2. **9 a 12:** somou 1.
3. **12 → 6:** perda leve, metade. O limiar vira 6.
4. **6 a 10:** somou 1.
5. **10 → 1:** o relógio tocou. O limiar vira 5, e recomeça dobrando.

O desenho parece os dentes de uma serra. É normal: é o jeito de descobrir o tamanho do cano sem perguntar.

A [demonstração](/laboratorio/a-estrada-e-de-todos) desenha a serra e mostra duas conexões ficarem iguais.

## Por que isso é justo
Duas conexões dividem um cano de 50. Uma começa com 1, e a outra, com 40. As duas somam 1 e, quando passa do cano, as duas caem à metade.

| Rodadas | Primeira | Segunda |
|---|---|---|
| 0 | 1 | 40 |
| 20 | 8 | 17,75 |
| 100 | 22,8 | 23,1 |
| 300 | 13,0 | 13,0 |

Somar mantém a diferença entre elas. Cortar à metade **corta a diferença à metade**. Ninguém combinou nada, e elas se igualam. O nome técnico é **AIMD**: soma para subir, multiplica para descer.

Um porém: a divisão é por **conexão**, e não por pessoa. Quem abre dez leva dez partes.

## O que mudou
As regras acima são as da [RFC 5681](https://www.rfc-editor.org/rfc/rfc5681.html), boas para aprender. Hoje o padrão em Linux, Windows e Apple é o [CUBIC](https://www.rfc-editor.org/rfc/rfc9438.html), que volta mais depressa ao ponto em que perdeu e depois anda com cuidado. A ideia continua: subir com calma, recuar ao sinal.

## Fila grande não é presente
Se o roteador guarda muitos pacotes, nada se perde e ninguém recebe o sinal. A fila cresce, e **todos** esperam nela. É o motivo de a videochamada travar quando alguém envia um vídeo. Perder cedo pode ser melhor que guardar demais.

## Passo a passo: proteger o seu servidor
1. Descubra quantos pedidos ao mesmo tempo ele aguenta.
2. Ponha um limite, com fila **curta**.
3. Passou da fila? Recuse na hora, com o código 503 e o tempo para voltar.
4. O cliente recua: dobra a espera, com sorteio.
5. Volte a aceitar aos poucos.
6. Meça o tempo na fila, e não só o do trabalho.

## Para fazer hoje
Faça uma videochamada de teste enquanto envia um arquivo grande. Depois limite a velocidade do envio e compare.

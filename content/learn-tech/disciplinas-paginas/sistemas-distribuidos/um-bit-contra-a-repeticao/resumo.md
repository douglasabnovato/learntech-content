# Um bit contra a repetição

"Chegou?" Silêncio. Você manda de novo. Só que tinha chegado: quem se perdeu foi a resposta. Agora o depósito entrou duas vezes. Um único bit resolve isso, e dá para **provar**, percorrendo todas as situações que podem acontecer.

**Antes de começar:** o relógio e a repetição, em [Redes, capítulo 1](/disciplinas/redes-de-computadores/quanto-tempo-esperar-por-uma-resposta).

## A ideia central: não dá para saber o que se perdeu
Quem envia só vê o silêncio. Três histórias dão o mesmo silêncio:

| O que houve | O que fazer |
|---|---|
| a mensagem se perdeu | mandar de novo |
| a resposta se perdeu | **não** repetir o efeito |
| está tudo lento | esperar |

Como não dá para distinguir, a saída é repetir **sempre** e ensinar quem recebe a reconhecer a repetida.

## Exemplo completo: o bit alternante
Cada mensagem leva um bit: 0, 1, 0, 1… Quem recebe sabe qual espera.

- Chegou o bit esperado: entregue, troque o esperado, confirme.
- Chegou o outro: é repetida. **Não** entregue, mas confirme de novo.

Quem envia só passa à próxima quando chega a confirmação com o bit certo.

**Sem o bit, quanto tempo até dar errado?** O nosso programa experimenta tudo e devolve o caminho mais curto até a falha:

```text
envia 0
envia 0
chega 0
chega 0
```

Quatro passos, e a mensagem 0 foi entregue duas vezes.

**Com o bit,** três mensagens e canais que guardam até duas e podem perder qualquer uma: há **84** situações possíveis. O programa visita as 84, e nenhuma está errada.

Isso é diferente de testar. Um teste visita alguns caminhos. Aqui, para este tamanho, visitaram-se **todos**.

A [demonstração](/laboratorio/um-bit-contra-a-repeticao) repete a mensagem sem o bit e com o bit, e mostra a cópia velha que o engana.

## Quando um bit não basta
O bit supõe que as mensagens chegam na ordem. E se uma cópia velha se atrasar?

```text
envia 0
envia 0
chega 0
chega a confirmação
envia 1
chega 1
chega 0
```

Quem recebe espera a mensagem 2, que tem bit 0. Chega a cópia velha da mensagem 0, também com bit 0, e é aceita.

Na internet, a ordem muda. Por isso o TCP usa um número de 32 bits, e não um bit, e supõe um tempo máximo de vida para cada pacote: assim, um número velho quase nunca parece novo.

## Passo a passo: desenhar um protocolo pequeno
1. Escreva os estados de cada lado: "esperando confirmação da 0".
2. Para cada estado, o que fazer com **cada** mensagem que pode chegar, até a que não devia.
3. Diga o que a rede pode fazer: perder, repetir, trocar a ordem.
4. Escreva o que nunca pode acontecer.
5. Percorra tudo, com um programa, para um caso pequeno.
6. Só então programe a versão de verdade.

## Para fazer hoje
Ache no seu projeto um pedido que, repetido, faria o efeito em dobro.

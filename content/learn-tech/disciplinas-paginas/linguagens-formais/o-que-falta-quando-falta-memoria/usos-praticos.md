# O que falta quando falta memória: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Quantas caixas dentro de caixas?
O JSON deixa pôr lista dentro de lista, sem limite. O documento que define o formato, porém, avisa quem escreve leitores: um leitor **pode** impor um limite à profundidade.

O motivo é deste capítulo. Cada nível aberto ocupa um lugar na pilha, ou uma chamada de função à espera. Um texto com cem mil colchetes abertos é curto, e pode encher a memória reservada para as chamadas. Com o limite, a resposta é uma mensagem de erro, e não um programa caído.

**Fonte:** [RFC 8259, seção 9](https://www.rfc-editor.org/rfc/rfc8259.txt), em inglês. A explicação do motivo é nossa.

## 2. A primeira caixa dentro da outra
**Exemplo nosso.** Um script tirava preços de uma página com expressão regular, da marca `<div>` até a primeira `</div>`. Funcionou por oito meses. Um dia a loja pôs um selo dentro da caixa do preço, com a sua própria `</div>`, e metade dos preços sumiu. Trocaram a expressão por um leitor de HTML, e o selo deixou de importar.

## 3. "Faltou fechar, mas onde?"
**Exemplo nosso.** Um editor de fórmulas dizia apenas "parênteses incorretos". A função já tinha a pilha. Guardaram a posição junto com o símbolo e pintaram o parêntese culpado. Os pedidos de ajuda sobre fórmulas caíram pela metade no mês seguinte.

# O endereço que anda: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O aplicativo que supõe a queda
O guia do Android para aplicativos que funcionam sem rede começa por uma decisão: a tela lê sempre do que está guardado **no aparelho**. A rede só atualiza esse guardado.

Para o que a pessoa escreve, há três caminhos: tentar a rede na hora, pôr numa fila, ou gravar primeiro no aparelho e enviar depois. O último é o indicado para o que não se pode perder. E a repetição dobra a espera, com um número máximo de vezes.

**Fonte:** [Android, aplicativos que funcionam sem rede](https://developer.android.com/topic/architecture/data-layer/offline-first), em inglês

## 2. A sessão que caía na rua
**Exemplo nosso.** O sistema prendia a entrada da pessoa ao endereço IP, "por segurança". No ônibus, o IP mudava, e ela tinha de entrar de novo a cada bairro. Passaram a usar um código de sessão, e a pedir a senha só para mudar dados.

## 3. A maquininha no fundo da loja
**Exemplo nosso.** No depósito não há sinal, e a venda parecia perdida. Agora o aparelho guarda o pedido com um número único e envia quando o sinal volta. Se enviar duas vezes, o servidor reconhece o número e cobra uma só.

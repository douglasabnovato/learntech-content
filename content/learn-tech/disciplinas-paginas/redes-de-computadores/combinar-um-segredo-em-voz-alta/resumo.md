# Combinar um segredo em voz alta

Dois desconhecidos conversam numa sala cheia. Todos ouvem cada palavra. No fim, os dois têm um segredo que ninguém mais sabe. Não é truque: é o que o seu navegador faz toda vez que aparece `https`.

**Antes de começar:** senhas e resumos, em [A senha que ninguém lembra](/disciplinas/redes-e-seguranca/a-senha-que-ninguem-lembra-e-a-copia-que-ninguem-testou), e o [resto da divisão](/disciplinas/teoria-dos-numeros/o-que-sobra).

## A ideia central: três perguntas diferentes

| Pergunta | Ferramenta | Sem ela |
|---|---|---|
| alguém leu? | **cifra** | a senha passa à vista |
| alguém mudou? | **selo** | o valor do depósito muda no caminho |
| é você mesmo? | **assinatura** e certificado | conversa segura com o impostor |

Cifrar responde só à primeira. O cadeado do navegador quer dizer as três sobre o **caminho**. Não diz que o dono do site é honesto.

## Exemplo completo: o segredo em voz alta
Combinam em público dois números: **5** e **23**.

| \ | Ana | Beto |
|---|---|---|
| Escolhe em silêncio | 6 | 15 |
| Calcula e diz em voz alta | 5⁶, resto por 23 = **8** | 5¹⁵, resto por 23 = **19** |
| Com o número que ouviu | 19⁶, resto por 23 = **2** | 8¹⁵, resto por 23 = **2** |

Os dois chegam a **2**. Quem ouviu tem 5, 23, 8 e 19. Para achar o 2, precisaria descobrir que potência de 5 dá 8. Com 23, basta tentar todas. Com os números de verdade, enormes, ninguém conhece um jeito viável com os computadores de hoje. É a troca de **Diffie-Hellman**.

## O impostor no meio
E se alguém corta a conversa? Ele escolhe 13 e diz **21** aos dois.

- Com Ana, combina **18**.
- Com Beto, combina **7**.

Ana cifra com 18. O impostor abre, lê, fecha com 7 e manda a Beto. Os dois acham que está tudo seguro. A cifra está perfeita: falta saber **com quem** se combinou.

A [demonstração](/laboratorio/combinar-um-segredo-em-voz-alta) combina o segredo passo a passo, põe um impostor no meio e mostra por que números pequenos não servem.

## A assinatura e quem a garante
Cada site tem um par de chaves. O que a **privada** assina, qualquer um confere com a **pública**. Se um byte muda, a conferência falha.

Resta saber se aquela chave pública é mesmo do site. Quem afirma é o **certificado**: um documento com o nome e a chave, assinado por uma autoridade em que o seu computador já confia. Quem assina, e quando não confiar, está em [O cadeado e a assinatura](/disciplinas/seguranca-da-informacao/o-cadeado-e-a-assinatura).

No [TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html), tudo cabe numa ida e volta:

1. O navegador manda a sua metade da conta.
2. O site responde com a dele, o certificado e a assinatura da conversa.
3. O navegador confere o nome, a validade e a assinatura.
4. Dali em diante, cifra com selo, usando o segredo combinado.

As metades são novas a cada conversa. Quem gravar tudo hoje e roubar a chave do site amanhã **não** abre o que gravou.

## A mesma proteção, em alturas diferentes
| Onde | Exemplo | Protege | Não protege |
|---|---|---|---|
| no enlace | senha do Wi-Fi | do aparelho à antena | da antena em diante |
| na rede | [IPsec](https://www.rfc-editor.org/rfc/rfc4301.html), em VPNs | tudo entre dois pontos | depois do ponto final |
| no transporte | TLS | de programa a programa | o que o servidor guarda |
| na aplicação | mensagem cifrada de ponta a ponta | de pessoa a pessoa | quem falou com quem, e quando |

Não é escolher uma. O café tem Wi-Fi com senha, e ainda assim você quer o TLS.

## Passo a passo: não invente
1. Use HTTPS em tudo, também por dentro da empresa.
2. Use a biblioteca pronta. Criptografia feita em casa falha calada.
3. Cifra **com selo**: AES-GCM ou ChaCha20-Poly1305.
4. Nunca repita, com a mesma chave, o número de uso único (*nonce*).
5. Nunca desligue a conferência do certificado "só para testar".
6. Anote quando os certificados vencem, e renove de modo automático.

## Para fazer hoje
Clique no cadeado de um site que você usa. Veja o nome, quem assinou e quando vence.

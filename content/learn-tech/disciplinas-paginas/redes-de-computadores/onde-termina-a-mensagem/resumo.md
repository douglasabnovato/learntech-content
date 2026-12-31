# Onde termina a mensagem?

No seu computador, o programa de conversa funciona sempre. Na internet, às vezes chegam duas mensagens grudadas, e às vezes, meia. O programa não está com azar. Ele acredita em algo que o TCP nunca prometeu.

**Antes de começar:** noções de JavaScript.

## A ideia central: TCP entrega bytes, e não mensagens
O TCP garante que os bytes chegam, sem falta e em ordem. Ele é um [fluxo de bytes](https://www.rfc-editor.org/rfc/rfc9293.html). Você escreve "oi" e "tudo bem", e do outro lado podem chegar:

| Leitura 1 | Leitura 2 |
|---|---|
| `oi` | `tudo bem` |
| `oitudo bem` | |
| `oitu` | `do bem` |

As três estão certas. Quem marca onde termina cada mensagem é **você**. Há três jeitos:

| Jeito | Exemplo | Cuidado |
|---|---|---|
| tamanho na frente | 4 bytes com o número, depois o texto | ponha um máximo |
| um sinal no fim | uma linha por mensagem | e se o texto tiver o sinal? |
| fechar a conexão | um arquivo e acabou | queda parece fim normal |

O HTTP usa os três, conforme o caso.

## Exemplo completo: o tamanho na frente
"olá" vira oito bytes:

```text
0 0 0 4 111 108 195 161
```

Os quatro primeiros dizem **4**. São quatro, e não três: o "á" ocupa dois bytes em UTF-8. Contar letras no lugar de bytes é um erro comum.

Quem lê vai juntando. Este é o miolo do nosso leitor:

```js
    guardado = Buffer.concat([guardado, pedaco]);
    while (guardado.length >= 4) {
      const n = guardado.readUInt32BE(0);
      if (n > maximo) throw new Error('mensagem grande demais');
      if (guardado.length < 4 + n) return;
      aoReceber(guardado.subarray(4, 4 + n).toString('utf8'));
      guardado = guardado.subarray(4 + n);
    }
```

1. Junte o que chegou ao que sobrou da vez anterior.
2. Há 4 bytes? Leia o tamanho.
3. É absurdo? Pare. Sem isso, alguém diz "vêm 4 gigabytes", e a sua memória acaba.
4. Ainda não chegou tudo? Espere.
5. Chegou: entregue, e veja se há outra logo atrás. Por isso é `while`, e não `if`.

Conferimos com um teste que manda as mesmas mensagens **de um em um byte** e todas grudadas. O resultado tem de ser igual.

A [demonstração](/laboratorio/onde-termina-a-mensagem) entrega os bytes grudados e aos pedaços, e mostra o que o leitor guarda.

## O laço de quem atende, e o de quem pergunta
Com TCP, os passos são sempre estes, em qualquer linguagem:

| Quem atende | Quem chama |
|---|---|
| criar o socket | criar o socket |
| ocupar uma porta (*bind*) | |
| esperar (*listen*) | |
| aceitar (*accept*): nasce **outro** socket, só dessa conversa | ligar (*connect*) |
| ler e escrever | escrever e ler |
| fechar o da conversa, e voltar a aceitar | fechar |

O socket da porta só recebe gente nova. Se o programa atender um e só depois voltar a aceitar, o segundo espera. Por isso se usa uma tarefa por conversa, ou um laço que olha todas, como o JavaScript faz sozinho.

Com **UDP** não há ligar nem aceitar. Um [pacote](https://www.rfc-editor.org/rfc/rfc768.txt) é uma mensagem inteira: não gruda nem se parte aos seus olhos. Mas pode sumir, e aí **você** cuida da espera e da repetição. No nosso programa:

```js
    const mandar = () => {
      if (n++ === vezes) return fim(erro, new Error('ninguém respondeu'));
      s.send(texto, porta, '127.0.0.1');
      relogio = setTimeout(mandar, espera);
    };
```

Testamos também com um servidor que ignora as duas primeiras perguntas. A resposta vem na **terceira**. Cuidado: talvez a pergunta tenha chegado, e só a resposta se perdeu. O servidor faria duas vezes. Só repita o que pode ser repetido: é a operação **idempotente**, de [Chamar de longe](/disciplinas/sistemas-distribuidos/chamar-de-longe).

Este exemplo tem um buraco: aceita resposta de qualquer um. Numa rede de verdade, ponha um número sorteado na pergunta e confira na resposta. O DNS faz assim.

## O endereço completo de uma conversa
Um servidor atende mil pessoas na mesma porta. Como não mistura? Cada conversa é identificada por **quatro** coisas: IP e porta de quem chama, IP e porta de quem atende. Duas abas suas têm portas de saída diferentes.

## Cliente e servidor, ou todos com todos
Um arquivo de 1 gigabyte para 100 pessoas. Só do servidor, saem 100 gigabytes dele. Se quem já recebeu um pedaço o passa adiante, o servidor pode mandar pouco mais de uma cópia. É a ideia das redes **P2P**. O preço: qualquer um pode mandar um pedaço falso, e por isso se confere o resumo de cada um.

## Passo a passo: falar com outro programa
1. Já existe um protocolo pronto? Use HTTP. Quase sempre serve.
2. Não serve? Escreva como a mensagem começa e termina.
3. Ponha a **versão** no começo. Você vai mudar.
4. Defina o tamanho máximo e o tempo máximo.
5. Trate a conexão que cai no meio.
6. Teste entregando um byte por vez.

## Para fazer hoje
Mande para o leitor duas mensagens num pedaço só, trocando o `while` por `if`. Veja a segunda sumir.

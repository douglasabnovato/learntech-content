# Quem sabe onde fica esse nome?

A padaria trocou de servidor na sexta. No sábado, metade da cidade via o site novo e metade via o antigo. Ninguém errou o endereço. O que aconteceu tem nome e tem prazo, e dava para ter evitado.

**Antes de começar:** o DNS, no básico, está em [Sistemas e aplicações](/fundamentos-da-web/sistemas-e-aplicacoes). O caminho do pacote está no [capítulo 1](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote).

## A ideia central: ninguém sabe tudo, mas todos sabem a quem perguntar
Os computadores se acham por número, e as pessoas, por nome. Quem traduz é o **DNS**. Uma lista única, num lugar só, teria três problemas: se caísse, pararia tudo; ficaria longe de quase todo mundo; e mudaria a cada segundo.

Por isso a lista é **repartida**. Cada servidor conhece só o pedaço dele e o próximo a quem perguntar.

## Exemplo completo: achar `www.example.com`
O nome `example.com` é [reservado para exemplos, em inglês](https://www.rfc-editor.org/rfc/rfc2606.html). Aqui, ele faz o papel do site da padaria. O número é inventado.

**1.** O seu computador pergunta a um servidor próximo, em geral o do provedor. É ele que faz a caminhada.

**2. À raiz:** "onde fica `www.example.com`?" Resposta: "não sei, mas quem cuida de `.com` é este aqui".

**3. Ao servidor do `.com`:** "quem cuida de `example.com` é este aqui". Num nome que termina em `.com.br`, quem responde é o servidor do `.br`. O `com.br` parece um degrau a mais, mas a mesma resposta já resolve os dois.

**4. Ao servidor da padaria:** "é `203.0.113.10`, e pode confiar nisso por **3.600 segundos**".

**5.** O servidor próximo guarda a resposta e devolve. Foram três perguntas. A próxima pessoa que pedir o mesmo nome, dentro de uma hora, recebe na hora: **zero** perguntas.

A raiz tem 13 nomes, de A a M. Atrás deles há cerca de duas mil máquinas pelo mundo.

### Por que metade da cidade via o site antigo
O prazo do passo 4 é a **validade**. A da padaria era de um dia. Quem tinha perguntado na sexta às 17h guardou o número antigo até sábado às 17h.

A mudança sem susto:
1. **Dias antes,** baixe a validade para 5 minutos.
2. **Espere a validade antiga vencer.** Se era de um dia, espere um dia.
3. **Troque** o número. Em 5 minutos, quase todos veem o novo.
4. **Mantenha o antigo no ar** por um ou dois dias: alguns servidores guardam mais do que deviam.
5. Deu certo? Suba a validade de novo.

## O que mais a lista guarda
| Registro | Responde | Exemplo |
|---|---|---|
| `A` e `AAAA` | qual o número (o segundo é o endereço novo, mais longo) | `203.0.113.10` |
| `CNAME` | esse nome é um apelido deste outro | `loja` → `www` |
| `MX` | quem recebe o e-mail daqui | `10 correio1`, `20 correio2` |
| `TXT` | um texto livre | provar que o domínio é seu |

No `MX`, tenta-se primeiro o **número menor**. O outro é a reserva.

## A viagem de um e-mail
Ana escreve para Bia, da padaria, em `bia@example.com`:

1. O programa da Ana entrega a mensagem ao servidor de correio **dela**. A língua é o SMTP.
2. Esse servidor pergunta ao DNS o `MX` de `example.com`.
3. Ele entrega ao servidor da padaria, também por SMTP. Se não conseguir, guarda e tenta de novo.
4. Mais tarde, Bia lê. O programa dela busca a mensagem com o IMAP ou com o POP3.

| \ | IMAP | POP3 |
|---|---|---|
| Onde a mensagem mora | no servidor | em geral, no aparelho que baixou |
| Ler no celular e no computador | igual nos dois | cada um pode ver uma coisa |

O e-mail **não precisa que os dois estejam ligados**. Por isso ele aguenta falhas, e por isso ninguém garante que chegou na hora.

> **O remetente é só um texto.** O SMTP, sozinho, não confere quem escreveu. É como o verso de um envelope. Uma mensagem "do banco" pode ter saído de qualquer lugar. Hoje os servidores usam registros `TXT` para conferir, mas alguns enganos passam.

## A mesma ideia nas páginas
O navegador também guarda: imagens, estilos, programas. Quem publica diz por quanto tempo. E o problema é igual ao da padaria: você muda o arquivo, e a pessoa continua vendo o antigo.

A saída comum é **mudar o nome** a cada versão, como `estilo.8f3a.css`. Nome novo, pedido novo. A página que cita esse nome fica com validade curta.

## Passo a passo: "o site mudou, mas eu vejo o antigo"
1. Abra numa janela anônima. Mudou? Era o navegador.
2. Abra pelo celular, fora do Wi-Fi. Mudou? É o DNS da sua rede.
3. Veja que número o nome devolve: `nslookup www.example.com`. Troque pelo nome do site que mudou.
4. É o antigo? Confira a validade e espere.
5. É o novo, e a página é velha? O problema está no servidor.

## Para fazer hoje
Rode `nslookup` com o nome de um site que você usa. Rode de novo com um nome inventado e compare as respostas.

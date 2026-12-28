# Quem sabe onde fica esse nome?: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O prazo que você não escolheu
Você cuida do domínio de uma loja na Cloudflare e quer baixar a validade antes de uma mudança. No registro do site, o campo mostra "Auto" e não deixa mudar.

A documentação explica. Quando o tráfego passa pela Cloudflare, a validade é fixa: 300 segundos, ou cinco minutos. Quando ela só responde o nome, você escolhe o prazo. Então o primeiro passo da mudança é olhar em qual dos dois casos está cada registro. E a própria página avisa que o seu computador pode demorar mais do que isso para ver o novo.

**Fonte:** [Cloudflare, validade dos registros, em inglês](https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/)

## 2. Os e-mails da loja caem no lixo
Uma loja troca o programa que envia os avisos de pedido. As mensagens saem, e os clientes não as veem.

O Gmail exige que quem envia prove que pode usar aquele nome. A prova fica no DNS, em registros `TXT`, com um de dois métodos: SPF, a lista de quem pode enviar, ou DKIM, uma assinatura. Quem manda mais de 5.000 mensagens por dia tem mais exigências. O programa novo não estava na lista. Bastou atualizar o registro e esperar a validade.

**Fonte:** [Google, regras para quem envia ao Gmail, em inglês](https://support.google.com/a/answer/81126)

## 3. O cartaz com o endereço errado
**Exemplo nosso.** Um festival imprimiu 500 cartazes com o endereço `ingressos.festival.example`. Na véspera, a empresa que vendia os ingressos saiu do ar.

O endereço do cartaz era do festival, e não da empresa: um apelido, `CNAME`, que apontava para ela. A equipe apontou o apelido para outra vendedora. A validade era de cinco minutos, porque alguém tinha pensado nisso antes. Nenhum cartaz foi trocado. O nome é seu. Para onde ele aponta pode mudar.

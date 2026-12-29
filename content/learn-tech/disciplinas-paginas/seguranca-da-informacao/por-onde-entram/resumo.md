# Por onde entram

"Nair, sou eu, troquei de número. Preciso pagar o fornecedor até as 14h, me ajuda?" A foto era a do irmão dela. Ninguém quebrou senha nenhuma. O golpe entrou por uma porta sem tranca: a pressa de quem quer ajudar.

**Para quem é.** Quem quer reconhecer ataques para **se defender**. Aqui não há receita de ataque. **Para ir mais fundo:** o caminho dos dados e o impostor no meio, em [Combinar um segredo em voz alta](/disciplinas/redes-de-computadores/combinar-um-segredo-em-voz-alta).

## A ideia central: o ataque precisa de duas coisas
| Palavra | Quer dizer | Exemplo |
|---|---|---|
| **ameaça** | o que pode causar dano | chuva forte, ladrão, golpista |
| **vulnerabilidade** | o ponto fraco | goteira, senha repetida |
| **incidente** | os dois se encontraram | molhou o servidor |
| **impacto** | o que se perdeu | um dia sem atender |

Não dá para acabar com a chuva. Dá para consertar o telhado. **Defesa é quase sempre mexer na vulnerabilidade ou no impacto.**

Nem toda ameaça é gente. Há acidente, fio velho e enchente. E, entre as pessoas, nem todas querem o mal: há quem só estivesse com pressa.

## Os nomes que aparecem no jornal
| Nome | O que faz | O que mais ajuda |
|---|---|---|
| **vírus** | gruda num arquivo e roda com ele | não abrir, antivírus, atualizar |
| **verme** (*worm*) | espalha-se sozinho pela rede | atualizar, separar redes |
| **cavalo de Troia** | parece útil e traz outra coisa | instalar só da fonte oficial |
| **espião** (*spyware*) | registra telas e teclas | o mesmo, e segunda prova |
| **sequestro** (*ransomware*) | cifra os arquivos e cobra resgate | cópia **desligada** da rede |
| **rede zumbi** (*botnet*) | usa a sua máquina contra outros | atualizar, inclusive a câmera e o roteador |
| **negação de serviço** (DoS) | faz pedidos demais, até cair | proteção do provedor |
| **pichação** | troca a página do site | atualizar o site e os complementos |
| **lixo revirado** | acha papel e disco jogados fora | picar e limpar |

Um ataque de verdade mistura vários: um e-mail falso traz um cavalo de Troia, que traz um sequestro.

## Exemplo completo: ler uma mensagem suspeita
Chegou à clínica:

> **Assunto:** ÚLTIMO AVISO: seu domínio será cancelado HOJE
> Regularize em: `https://registro.example@pagamento-dominios.example/boleto`

Cinco sinais, em ordem de força:

1. **Pede algo que não se desfaz:** dinheiro, senha, código.
2. **Tem pressa.** O prazo existe para você não perguntar.
3. **O endereço não é o que parece.** Leia com calma, logo abaixo.
4. **Veio por um caminho estranho.** Aquele fornecedor nunca escreveu ali.
5. **Erros de português.** O mais fraco: golpes bem escritos são comuns.

No endereço, o nome do site começa depois das duas barras e termina na primeira `/`, `?` ou `#`. Se nesse pedaço houver um `@`, só vale o que vem **depois do último** `@`. Um `:` com número no fim é a porta, e não faz parte do nome. No que sobrar, leia do fim para o começo. Se houver uma `\` ou uma letra estranha, não tente decifrar: não abra.

```js
function dono(endereco) {
  const host = new URL(endereco).hostname;
  return host.split('.').slice(-2).join('.');
}
for (const e of [
  'https://registro.example/boleto',
  'https://registro.example@pagamento-dominios.example/boleto',
  'https://registro.example.seguro-cliente.example/entrar',
  'https://ajuda.registro.example/entrar',
]) console.log(dono(e).padEnd(28), e);
```
```tela
registro.example             https://registro.example/boleto
pagamento-dominios.example   https://registro.example@pagamento-dominios.example/boleto
seguro-cliente.example       https://registro.example.seguro-cliente.example/entrar
registro.example             https://ajuda.registro.example/entrar
```

Só o primeiro e o último são de `registro.example`. Os dois do meio puseram o nome conhecido **no começo**, onde o olho para.

> O programa é uma simplificação: pegar os dois últimos pedaços falha em endereços como `.com.br`, que pedem três. Navegadores usam uma lista completa.

## A saída é um segundo caminho
A pergunta "será que é golpe?" cansa, e uma hora se erra. Troque por um **combinado** que vale sempre:

> Pedido de dinheiro, senha ou mudança de conta só se confirma por **outro caminho**, que nós já tínhamos.

Nair ligou para o número **antigo** do irmão. Ele atendeu. Fim do golpe. Repare: ligar para o número que veio **na mensagem** não vale.

## Passo a passo: desconfiei. E agora?
1. **Pare.** Não clique, não responda, não apague.
2. Confirme por outro caminho.
3. Clicou ou digitou a senha? **Conte logo.** Troque a senha por outro aparelho e encerre as sessões abertas. Se ela se repete em outro lugar, troque lá também.
4. O computador está estranho? Tire da rede. Não desligue antes de falar com quem cuida.
5. Pagou? Fale com o banco **imediatamente**, e registre a ocorrência.
6. Avise a equipe, sem dizer nomes. O próximo alvo é o colega.

O passo 3 só acontece onde ninguém leva bronca por contar.

## Para fazer hoje
- [ ] Combine com a família, ou com a equipe, qual é o "segundo caminho" para pedidos de dinheiro.

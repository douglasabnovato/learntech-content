# A pousada em quatro pedaços

Um hóspede curioso abriu o computador no chalé 2 e procurou impressoras. Achou a da recepção. Por diversão, imprimiu um poema.

O Seu Anselmo gostou do poema. A Tainá não dormiu: se ele alcança a impressora, alcança o caixa.

**Para quem é.** Para quem quer separar convidados, câmeras e trabalho na mesma rede. **Para ir mais fundo:** a parte da máscara, em [O caminho de um pacote](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote); a conta de uma faixa e a escolha do caminho, em [Ninguém tem o mapa inteiro](/disciplinas/redes-de-computadores/ninguem-tem-o-mapa-inteiro).

## A ideia central: dois cortes que andam juntos

| Corte | Andar | Separa | Quem faz |
|---|---|---|---|
| **rede virtual** (VLAN) | 2, enlace | quem ouve quem no comutador | o comutador, porta por porta; entre comutadores, com uma etiqueta em cada quadro |
| **sub-rede** | 3, rede | os endereços | a máscara |

A [VLAN](https://en.wikipedia.org/wiki/VLAN) faz um comutador valer por vários, como se houvesse uma parede invisível entre as portas. O aviso a todos de uma não chega à outra. A sub-rede dá a cada pedaço a sua faixa de endereços. O comum é **uma para cada uma**.

Para ir de um pedaço ao outro, é preciso passar por um **roteador**. É ali que se põe a regra: hóspede vai à internet, e não vai ao caixa.

Só sub-rede, sem VLAN, não protege: basta o curioso trocar o endereço do próprio computador. Só VLAN, com o roteador liberando tudo, também não. A separação está na **regra**. E ela separa pedaços: um hóspede ainda enxerga o outro. Para isso, muitas antenas de Wi-Fi têm uma opção à parte, o isolamento de clientes.

## Exemplo completo: repartir 256 endereços

A Tainá tem a faixa `192.168.50.0/24` e quatro pedaços:

| Pedaço | Aparelhos (já com a folga) |
|---|---|
| hóspedes | 100 |
| câmeras | 40 |
| trabalho | 20 |
| ligação entre dois roteadores | 2 |

Quatro partes iguais teriam 64 endereços cada: os hóspedes não cabem. A solução é cortar em tamanhos **diferentes**, do maior para o menor. Cada pedaço é uma potência de 2 e perde dois endereços: o nome da rede e o aviso a todos. O roteador também gasta um dos que sobram: conte-o como aparelho.

```js
const pedidos = [['hóspedes', 100], ['câmeras', 40], ['trabalho', 20], ['ligação', 2]];
let proximo = 0;
for (const [nome, aparelhos] of [...pedidos].sort((a, b) => b[1] - a[1])) {
  let tamanho = 4;
  while (tamanho - 2 < aparelhos) tamanho *= 2;
  if (proximo + tamanho > 256) { console.log(`${nome}: não coube`); continue; }
  const barra = 32 - Math.log2(tamanho);
  console.log(`${nome}: 192.168.50.${proximo}/${barra}, aparelhos de .${proximo + 1} a .${proximo + tamanho - 2} (${tamanho - 2})`);
  proximo += tamanho;
}
console.log(`livres no fim: ${256 - proximo}`);
```
```tela
hóspedes: 192.168.50.0/25, aparelhos de .1 a .126 (126)
câmeras: 192.168.50.128/26, aparelhos de .129 a .190 (62)
trabalho: 192.168.50.192/27, aparelhos de .193 a .222 (30)
ligação: 192.168.50.224/30, aparelhos de .225 a .226 (2)
livres no fim: 28
```

Por que do maior para o menor? Porque um pedaço de 128 só pode **começar** em 0 ou em 128. Se a ligação de 4 ficasse na frente, empurraria tudo, e sobrariam buracos.

### Meu vizinho ou o roteador?

Cada computador faz uma conta antes de enviar: apaga a parte dos aparelhos do seu endereço e do outro. Deu o mesmo nome de rede? É vizinho.

```js
const numero = (ip) => ip.split('.').reduce((n, p) => n * 256 + Number(p), 0);
const rede = (ip, barra) => Math.floor(numero(ip) / 2 ** (32 - barra));
const vizinhos = (a, b, barra) => rede(a, barra) === rede(b, barra);
console.log(vizinhos('192.168.50.10', '192.168.50.120', 25));
console.log(vizinhos('192.168.50.10', '192.168.50.130', 25));
console.log(vizinhos('192.168.50.10', '192.168.50.130', 24));
```
```tela
true
false
true
```

Repare na segunda e na terceira linhas. São os mesmos dois endereços, e a resposta depende da máscara. Uma máscara errada em **um** computador dá um defeito estranho: ele fala com alguns e não com outros.

### A etiqueta no cabo

Um cabo só liga dois comutadores e precisa levar os quatro pedaços. Cada quadro ganha uma etiqueta com o número da VLAN, no padrão 802.1Q. O número tem 12 bits, e dá para [4.094 redes](https://en.wikipedia.org/wiki/VLAN).

- **Porta de acesso:** uma VLAN só. O computador ligado nela nem sabe que existe etiqueta.
- **Porta tronco:** várias VLANs, com etiqueta. É a que liga os comutadores, o roteador e as antenas de Wi-Fi com mais de uma rede.

Porta tronco virada para um hóspede é uma falha séria: ele mesmo poderia pôr a etiqueta do trabalho.

## Passo a passo: separar uma rede pequena

1. Liste os grupos pelo que **podem** fazer, e não pela sala.
2. Conte os aparelhos de cada um e dobre. Rede cresce.
3. Ordene do maior para o menor e reparta a faixa.
4. Dê o mesmo número à VLAN e ao pedaço, quando der. Quem vier depois agradece.
5. Guarde uma cópia da configuração e garanta o seu acesso ao roteador. Depois, fora do horário de movimento, escreva as regras: tudo barrado, e só o necessário liberado. Não esqueça quem dá os endereços (DHCP) e os nomes (DNS).
6. Teste o **não**: do lado do hóspede, tente abrir o caixa.
7. Guarde a tabela onde a equipe ache.

## Para fazer hoje

- [ ] Veja se o seu roteador oferece uma rede de convidados e ligue-a, com senha, para visitas e aparelhos.

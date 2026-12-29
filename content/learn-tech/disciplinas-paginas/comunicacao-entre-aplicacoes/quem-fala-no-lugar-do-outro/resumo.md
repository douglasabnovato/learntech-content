# Quem fala no lugar do outro

A recepcionista da pousada nunca passa a ligação direto.

— Vou ver se ele está — diz, e tapa o telefone.

O Seu Anselmo está ali, na frente dela, fazendo que não com a cabeça.

A Tainá adora: é um intermediário perfeito. Quem liga nunca fala com ele, não sabe onde ele está, e a recepcionista já decora as respostas de sempre.

**Para quem é.** Para quem vai pôr um sistema no ar ou cuidar de uma rede pequena. **Para ir mais fundo:** as perguntas do SNMP, em [A conversa por trás do botão](/disciplinas/redes-de-computadores/a-conversa-por-tras-do-botao); a política "na dúvida, não" e a área separada, em [As defesas do dia a dia](/disciplinas/seguranca-da-informacao/as-defesas-do-dia-a-dia).

## A ideia central: de que lado está o intermediário?

Um **proxy** recebe o pedido, fala com o destino e devolve a resposta. A palavra serve para dois papéis opostos, e o [HTTP](https://www.rfc-editor.org/rfc/rfc9110.html) separa os dois:

| \ | Proxy | Proxy reverso (*gateway*) |
|---|---|---|
| quem escolheu usar | o **cliente**, ou a rede dele | o **dono do servidor** |
| representa | quem pede | quem responde |
| esconde | os computadores de dentro | as máquinas de trás |
| serve para | filtrar, registrar, guardar cópias | dividir a carga, receber o `https`, guardar cópias |

Os dois trabalham no andar 7. O reverso abre o `https` e lê o pedido. O do lado do cliente, quando o site usa `https`, em geral só vê o **nome** do site e repassa o resto fechado. O roteador que troca endereços (NAT) não é isso: ele muda a etiqueta e não entende a mensagem.

## Exemplo completo: a recepcionista que decora

O site da pousada tem uma página pesada, e muita gente pede a mesma. Um proxy reverso guarda a resposta por um prazo.

```js
function criarProxy(origem, prazo) {
  const guardado = new Map();
  return (caminho, agora, entrou = false) => {
    const cartao = guardado.get(caminho);
    if (!entrou && cartao && agora < cartao.ate) return `${cartao.texto} (guardado)`;
    const texto = origem(caminho, entrou);
    if (!entrou) guardado.set(caminho, { texto, ate: agora + prazo });
    return texto;
  };
}
let idas = 0;
const origem = (caminho, entrou) => { idas++; return entrou ? 'reservas da Ana' : `página ${caminho}, ida ${idas}`; };
const pedir = criarProxy(origem, 60);
console.log(pedir('/chales', 0));
console.log(pedir('/chales', 30));
console.log(pedir('/chales', 61));
console.log(pedir('/minhas-reservas', 70, true));
console.log(pedir('/minhas-reservas', 71));
console.log(`cinco pedidos, ${idas} idas à origem`);
```
```tela
página /chales, ida 1
página /chales, ida 1 (guardado)
página /chales, ida 2
reservas da Ana
página /minhas-reservas, ida 4
cinco pedidos, 4 idas à origem
```

- Aos 30 segundos, a resposta veio da memória. Aos 61, o prazo tinha vencido.
- A página da Ana **não** foi guardada, porque ela entrou com conta. A pessoa seguinte recebeu a versão comum.

Esse segundo ponto é o perigoso. Um intermediário mal configurado guarda a página de uma pessoa e entrega a outra. No HTTP, quem responde deve dizer se pode guardar: [`Cache-Control: no-store`](https://www.rfc-editor.org/rfc/rfc9111.html) nas páginas pessoais. Há também `private`: o navegador da pessoa pode guardar, e o intermediário, não.

### O endereço que some

Atrás do proxy, o servidor vê todos chegando do **mesmo** endereço. O verdadeiro costuma vir num cabeçalho, como `X-Forwarded-For`. Mas qualquer um pode **escrever** esse cabeçalho no próprio pedido. A regra: só acredite no que foi posto pelo **seu** proxy, e só aceite ligações que venham dele.

## Barrar ou avisar?

| Peça | Olha | Faz | Erro que incomoda |
|---|---|---|---|
| **barreira de rede** (*firewall*) | endereços, portas, estado da ligação | deixa ou barra | regra esquecida, aberta há anos |
| **detecção** (IDS) | cópia do tráfego | **avisa** | avisos demais, ninguém lê |
| **prevenção** (IPS) | o tráfego, no meio do caminho | avisa e **corta** | corta um cliente de verdade |

O NIST trata os dois últimos [no mesmo guia](https://csrc.nist.gov/pubs/sp/800/94/final), e as barreiras de rede [em outro](https://csrc.nist.gov/pubs/sp/800/41/r1/final). O que quase não se vê é o que está cifrado: a detecção no caminho enxerga quem fala com quem e quanto, e não o que se diz.

### Muito alarme é pouco alarme

```js
const ligacoes = 100000, ataques = 10;
const pegaAtaque = 0.99, alarmeFalso = 0.01;
const certos = ataques * pegaAtaque;
const falsos = (ligacoes - ataques) * alarmeFalso;
console.log(`avisos certos: ${certos.toFixed(1)}; falsos: ${falsos.toFixed(1)}`);
console.log(`chance de um aviso ser ataque: ${(100 * certos / (certos + falsos)).toFixed(1)}%`);
```
```tela
avisos certos: 9.9; falsos: 999.9
chance de um aviso ser ataque: 1.0%
```

O detector acerta 99% e, mesmo assim, quase todo aviso é falso. Ataque é raro, e 1% de muita gente é muita gente. Por isso se começa com poucas regras, bem ajustadas à sua rede.

## Cuidar da rede: cinco perguntas

O modelo de gerência da ISO tem cinco áreas, lembradas pela sigla [FCAPS](https://en.wikipedia.org/wiki/FCAPS):

| Área | Pergunta | Na pousada |
|---|---|---|
| **falhas** | o que quebrou? | aviso quando a antena some |
| **configuração** | o que mudou, e quem mudou? | cópia do roteador a cada mudança |
| **contabilização** | quem usa quanto? | consumo por pedaço da rede |
| **desempenho** | está ficando apertado? | uso do cabo por hora |
| **segurança** | quem pode mexer? | conta por pessoa, com registro |

A segunda resolve mais casos do que parece. Quando algo para, a primeira pergunta é: o que mudou desde ontem?

## Passo a passo: pôr um proxy reverso na frente do site

1. Escolha um programa conhecido e atualizado.
2. Ponha nele o `https` e o certificado, com renovação automática.
3. Liste o que **pode** ser guardado: imagens, estilos, páginas iguais para todos.
4. Marque como `no-store` tudo o que depende de quem entrou.
5. Teste com **duas contas** ao mesmo tempo. Uma vê algo da outra?
6. Passe o endereço de quem pede num cabeçalho e apague o que veio de fora com esse nome.
7. Aponte o nome do site para o proxy e espere as visitas passarem por ele. Só então feche a origem: ela passa a aceitar ligações apenas do proxy. Tenha à mão como desfazer.
8. Se os dois não estão na mesma rede confiável, cifre também esse trecho.
9. Guarde os registros, e avise quando os erros subirem.

## Para fazer hoje

- [ ] Abra as ferramentas do navegador num site conhecido e procure `cache-control` na resposta.

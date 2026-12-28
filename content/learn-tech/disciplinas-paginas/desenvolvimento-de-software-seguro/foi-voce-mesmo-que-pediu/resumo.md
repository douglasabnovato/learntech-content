# Foi você mesmo que pediu?

A Dalva jura que não apagou a lista de pedidos. O registro diz que foi a conta dela, do computador dela, às 14h10. Os dois estão certos. Às 14h10 ela abriu um link engraçado noutra aba, e aquela página mandou o navegador **dela** pedir o apagamento. O site conferiu quem ela era. Não conferiu se ela **quis**.

**Para quem é.** Quem tem um site em que as pessoas entram com conta. **Para ir mais fundo:** a sessão em PHP, em [Entrar e sair](/disciplinas/desenvolvimento-web-ads/entrar-e-sair); senha, papéis e permissão, em [A porta, o crachá e a senha](/disciplinas/seguranca-da-informacao/a-porta-o-cracha-e-a-senha).

## A ideia central: três conferências em cada pedido
Entrar com senha acontece uma vez. Depois vêm centenas de pedidos, e cada um precisa responder a três perguntas:

| Pergunta | Se faltar | O que confere |
|---|---|---|
| **Quem** está pedindo? | alguém se passa por outro | a sessão |
| Foi **daqui** que saiu? | outra página pede em seu nome | o código do formulário |
| Este dado é **dele**? | o vizinho lê o seu | o dono, na própria consulta |

O papel entra junto com a terceira: um ouvinte não usa rota do painel. E ela é a mais esquecida. A pessoa entrou, a conta é válida, o pedido é honesto. Só que o recado 8 é de outra pessoa.

## A sessão: uma ficha de guarda-volumes
O site entrega um código comprido, e o navegador o devolve a cada pedido. Quem tem o código **é** a pessoa, para o site. Por isso:

- ele é **sorteado**, e não calculado do nome nem contado de um em um;
- ele **muda** quando a pessoa entra. Senão, quem conhecia o código de antes entra junto;
- ele **vence**, e o botão de sair apaga no servidor, e não só na tela;
- ele viaja num *cookie* com três avisos: `HttpOnly` (programa da página não lê), `Secure` (só em `https`) e `SameSite` (outros sites não o usam à vontade).

## Exemplo completo: as três, em ordem
```js
const crypto = require('node:crypto');
const sorteio = () => crypto.randomBytes(32).toString('hex');
const sessoes = new Map();
function entrar(pessoa, agora) {
  const codigo = sorteio();
  sessoes.set(codigo, { pessoa, formulario: sorteio(), vence: agora + 30 });
  return codigo;
}
const resumo = (t) => crypto.createHash('sha256').update(String(t)).digest();
const iguais = (a, b) => crypto.timingSafeEqual(resumo(a), resumo(b));

const recados = new Map([[7, { dono: 'lia', texto: 'oi, mãe' }], [8, { dono: 'rosa', texto: 'segredo' }]]);
function apagar({ codigo, formulario, id }, agora) {
  const s = sessoes.get(codigo);
  if (!s || s.vence <= agora) return '401 entre de novo';
  if (!iguais(formulario, s.formulario)) return '403 pedido não saiu daqui';
  const recado = recados.get(id);
  if (!recado || recado.dono !== s.pessoa) return '404 não achei';
  recados.delete(id);
  return '200 apagado';
}
const lia = entrar('lia', 0), f = sessoes.get(lia).formulario;
console.log('sem sessão       :', apagar({ codigo: 'chute', formulario: f, id: 7 }, 1));
console.log('de outra página  :', apagar({ codigo: lia, formulario: undefined, id: 7 }, 1));
console.log('recado da Rosa   :', apagar({ codigo: lia, formulario: f, id: 8 }, 1));
console.log('o próprio recado :', apagar({ codigo: lia, formulario: f, id: 7 }, 1));
console.log('meia hora depois :', apagar({ codigo: lia, formulario: f, id: 7 }, 30));
```
```tela
sem sessão       : 401 entre de novo
de outra página  : 403 pedido não saiu daqui
recado da Rosa   : 404 não achei
o próprio recado : 200 apagado
meia hora depois : 401 entre de novo
```

Três escolhas merecem atenção.

**O `404` para o recado da Rosa.** Um `403` diria "existe, e não é seu". Com o `404`, quem experimenta números não aprende nem isso.

**A comparação `iguais`.** Um `===` pode parar na primeira letra diferente, e o tempo da resposta vira uma pista. A função do Node compara tudo sempre. Os resumos deixam os dois lados do mesmo tamanho, que ela exige.

**A ordem.** Primeiro quem, depois de onde, depois de quem é. Nenhum recado é mexido antes das três.

Faltam duas coisas, para caber na página: apagar do servidor as sessões vencidas e, quando a pessoa entra de novo, a sessão anterior.

## O pedido forjado
O nome é **CSRF**. A receita tem três ingredientes: a pessoa está com a conta aberta, o navegador manda o *cookie* sozinho, e o pedido é fácil de adivinhar.

O código do formulário quebra o terceiro. Ele nasce no servidor, vai escondido na página e volta no envio. Outra página não consegue **ler** a sua, e não sabe o código.

O `SameSite` quebra o segundo. É boa camada, e não deve ser a única: para ele, `recados.radio.example` e `radio.example` são [o mesmo *site*](https://developer.mozilla.org/en-US/docs/Glossary/Site). E uma regra de desenho evita muitos casos: **abrir um endereço nunca muda nada**. Apagar, pagar e publicar não ficam em links; ficam em envios.

Um aviso: se um programa estranho rodar **dentro** da sua página ([capítulo 5](/disciplinas/desenvolvimento-de-software-seguro/o-que-sai-tambem-conta)), ele lê o código do formulário e faz o que quiser. As defesas dependem umas das outras.

## O dono vai na consulta
Conferir depois de buscar funciona, até alguém esquecer o `if`. Mais firme é não conseguir buscar:

```js
const { DatabaseSync } = require('node:sqlite');
const b = new DatabaseSync(':memory:');
b.exec("CREATE TABLE recado (id INTEGER, dono TEXT, texto TEXT); INSERT INTO recado VALUES (7,'lia','oi, mãe'), (8,'rosa','segredo')");
const meu = (id, pessoa) => b.prepare('SELECT texto FROM recado WHERE id = ? AND dono = ?').get(id, pessoa)?.texto ?? 'não achei';
console.log('lia pede 7:', meu(7, 'lia'));
console.log('lia pede 8:', meu(8, 'lia'));
```
```tela
lia pede 7: oi, mãe
lia pede 8: não achei
```

A `pessoa` vem da **sessão**. Se viesse do pedido, a Lia diria que é a Rosa.

Trocar os números 7 e 8 por códigos sorteados dificulta o chute, e só. O código aparece em link, em histórico, em mensagem. Quem confere o dono não precisa que ele seja secreto.

## Passo a passo: conferir uma rota
1. Escreva a rota e o que ela **muda**.
2. Sem sessão, ela recusa?
3. Com sessão vencida, ela recusa?
4. Mandada por outra página, ela recusa?
5. Com a conta A e um dado da conta B, ela recusa?
6. Com a conta de um ouvinte numa rota do painel, ela recusa?
7. Transforme os cinco "recusa" em cinco testes.

## Para fazer hoje
- [ ] Crie duas contas num sistema seu. Com a primeira, tente abrir um dado da segunda trocando o número.

# O defeito que vira porta

A Rádio Girassol é a rádio comunitária do bairro. A Dalva apresenta, e o Rui cuida do site, onde os ouvintes mandam recados e pedem música. Num sábado, dois problemas chegaram juntos. Um: o relógio da página atrasava um minuto. Outro: quem mexesse num número do endereço lia recados que ainda não tinham ido ao ar. Os dois são defeitos. Só um deles deixa alguém entrar.

**Para quem é.** Quem já escreve programas e quer que eles aguentem gente mal-intencionada. **Para ir mais fundo:** ameaça, ponto fraco e golpes, em [Por onde entram](/disciplinas/seguranca-da-informacao/por-onde-entram).

## A ideia central: o que o defeito deixa fazer?
Um defeito vira **vulnerabilidade** quando deixa alguém fazer o que não devia: ler, mudar, apagar, parar ou mandar. A pergunta não é "está errado?", e sim "**quem ganha o quê com esse erro?**".

| Palavra | O que é | Na rádio |
|---|---|---|
| defeito | o programa faz diferente do combinado | o relógio atrasa |
| vulnerabilidade | um defeito, uma configuração ou uma decisão que abre passagem | recado aberto a qualquer número |
| *exploit* | o código ou a sequência que usa a passagem | trocar o número no endereço |
| *payload* | o que se faz depois de passar | copiar os telefones |

Nem toda vulnerabilidade é erro de digitação. Uma senha de fábrica que ninguém trocou e um desenho mal pensado também abrem portas, com todo o código "certo".

E **confiável** não é o mesmo que **seguro**. Confiável é acertar com quem usa direito. Seguro é também não ceder a quem usa **torto de propósito**. O usuário comum tropeça no erro uma vez. O outro procura, acha e repete.

## Exemplo completo: a pergunta que pede demais
O site tem um teste de conexão: o navegador manda uma palavra, diz o tamanho dela, e o servidor devolve igual.

```js
const memoria = 'oi' + '|recado da Lia: ligue 0000-0000|senha do painel: girassol';
const eco = (tamanho) => memoria.slice(0, tamanho);
console.log('pedido honesto  :', eco(2));
console.log('pedido exagerado:', eco(47));
```
```tela
pedido honesto  : oi
pedido exagerado: oi|recado da Lia: ligue 0000-0000|senha do pain
```

O programa nunca falhou com quem disse a verdade. Passou em todos os testes. O defeito estava em **acreditar no tamanho informado** por quem está do outro lado.

O conserto compara o que foi dito com o que chegou:

```js
function ecoSeguro(palavra, tamanho) {
  if (!Number.isInteger(tamanho) || tamanho !== palavra.length) return 'recusado';
  return palavra;
}
console.log(ecoSeguro('oi', 2), '|', ecoSeguro('oi', 47), '|', ecoSeguro('oi', -1));
```
```tela
oi | recusado | recusado
```

O nosso exemplo é um brinquedo. O defeito é de verdade, e tem nome: volta no trabalho, logo abaixo.

## Quando dá errado, para que lado cai?
Todo programa um dia falha: o banco some, a rede cai, chega um valor estranho. A escolha é feita antes. **Falhar fechado** quer dizer que, na dúvida, a resposta é "não".

```js
const consultar = () => { throw new Error('banco fora do ar'); };
function podeAberto(quem) { try { return consultar(quem); } catch { return true; } }
function podeFechado(quem) { try { return consultar(quem) === true; } catch { return false; } }
console.log('falha aberta :', podeAberto('qualquer um'));
console.log('falha fechada:', podeFechado('qualquer um'));
```
```tela
falha aberta : true
falha fechada: false
```

A versão aberta costuma nascer de boa intenção: "não vamos travar o usuário". Aí basta derrubar o banco para virar administrador.

Há exceção. A saída de incêndio [falha **aberta**](https://en.wikipedia.org/wiki/Fail-safe), porque ali o pior é prender gente. Decida pelo dano, e escreva a decisão.

## Quatro hábitos de desenho
1. **Pequeno.** Cada tela, opção e porta a mais é um lugar a mais para defender. O que ninguém usa sai.
2. **Na dúvida, não.** Diga o que pode. O resto é recusado.
3. **Sem depender de segredo no desenho.** Suponha que leram o seu código. O segredo é a chave, que se troca, e não o jeito de funcionar.
4. **Mais de uma camada.** Uma barreira vai falhar um dia. A seguinte limita o estrago.

O terceiro confunde. Mostrar o código não o deixa seguro por si: alguém ainda precisa **ler**. E esconder também não basta: quem ataca testa por fora.

## Passo a passo: olhar um defeito com outros olhos
1. Escreva o defeito em uma linha.
2. Pergunte: quem consegue provocar? Qualquer um, quem tem conta ou só a equipe?
3. Pergunte: o que a pessoa lê, muda, apaga ou para?
4. Se a resposta não for "nada", trate como vulnerabilidade: avise pouca gente e conserte antes de contar.
5. Procure o mesmo erro em outros lugares. Quem errou uma vez copiou a linha.
6. Escreva um teste que tenta de novo.

## Para fazer hoje
- [ ] Pegue o último defeito que você consertou e responda: quem ganharia o quê com ele?

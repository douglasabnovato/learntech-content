# A porta dos fundos

Numa terça-feira, a internet da queijaria ficou lenta. O técnico do provedor ligou: "Dona Celeste, a sua queijaria está mandando um volume enorme de dados para um site que a senhora nunca visitou."

Não era a câmara fria. Era a câmera barata do portão, que o Ravi instalou em cinco minutos, com a senha que veio na caixa: `admin`.

— Mas a câmera funciona direitinho! — disse a Dona Celeste.
— Pois é — disse o Ravi. — Para os dois donos.

**Para quem é.** Para quem vai pôr um aparelho na rede e responder por ele nos próximos anos. **Para ir mais fundo:** a disciplina [Desenvolvimento de Software Seguro](/disciplinas/desenvolvimento-de-software-seguro).

## A ideia central: o aparelho vive mais que o entusiasmo
Um site é corrigido em minutos. Um aparelho fica dez anos num poste, com o programa do dia em que saiu da caixa. Por isso a segurança dele se decide **antes de instalar**, em cinco perguntas:

| Pergunta | Resposta ruim | Resposta boa |
|---|---|---|
| **quem é ele?** | todos usam a mesma senha | cada um tem a sua identidade |
| **com quem fala?** | aceita conversa de qualquer um | só ele começa, e só com a plataforma |
| **alguém escuta?** | tudo em texto aberto | conversa cifrada, com certificado conferido |
| **como se corrige?** | com a escada | à distância, com pacote assinado |
| **e quando acabar?** | ninguém pensou | há data, exportação e jeito de apagar |

O **NIST**, órgão americano de padrões, publica [atividades de segurança para fabricantes](https://csrc.nist.gov/pubs/ir/8259/r1/final) desses aparelhos. A [versão anterior](https://csrc.nist.gov/pubs/ir/8259/final), já substituída, tem tradução para o português. A mesma lista serve para quem compra: se o fabricante não responde, você já tem a resposta.

## Exemplo completo: atualizar sem perder a placa
Atualizar à distância é a melhor defesa e também o maior risco: um pacote falso toma conta de tudo, e um pacote ruim mata a placa no alto do poste. Quatro cuidados reduzem muito o risco: **assinatura**, **versão que só sobe**, **dois espaços** e **volta automática**.

```js
const { generateKeyPairSync, sign, verify } = require('node:crypto');
const fabrica = generateKeyPairSync('ed25519');
const intruso = generateKeyPairSync('ed25519');
const texto = (p) => JSON.stringify([p.versao, p.programa]);
const empacotar = (p, chave) => ({ ...p, assinatura: sign(null, texto(p), chave.privateKey) });

class Placa {
  constructor() { this.espacos = { A: { versao: 3, programa: 'ok' }, B: null }; this.ativo = 'A'; }
  atualizar(pacote) {
    if (!verify(null, texto(pacote), fabrica.publicKey, pacote.assinatura)) return 'recusado: assinatura';
    if (pacote.versao <= this.espacos[this.ativo].versao) return 'recusado: versão antiga';
    const antigo = this.ativo, novo = antigo === 'A' ? 'B' : 'A';
    this.espacos[novo] = { versao: pacote.versao, programa: pacote.programa };
    this.ativo = novo;                                  // reinicia no espaço novo
    if (pacote.programa !== 'ok') { this.ativo = antigo; return `falhou ao ligar; voltou para a ${this.espacos[antigo].versao}`; }
    return `rodando a ${pacote.versao}`;
  }
}
const p = new Placa();
console.log('do intruso:  ', p.atualizar(empacotar({ versao: 9, programa: 'ok' }, intruso)));
console.log('versão velha:', p.atualizar(empacotar({ versao: 2, programa: 'ok' }, fabrica)));
console.log('com defeito: ', p.atualizar(empacotar({ versao: 4, programa: 'trava' }, fabrica)));
console.log('corrigida:   ', p.atualizar(empacotar({ versao: 5, programa: 'ok' }, fabrica)));
const mexido = { ...empacotar({ versao: 6, programa: 'ok' }, fabrica), programa: 'espião' };
console.log('mexido:      ', p.atualizar(mexido));
```
```tela
do intruso:   recusado: assinatura
versão velha: recusado: versão antiga
com defeito:  falhou ao ligar; voltou para a 3
corrigida:    rodando a 5
mexido:       recusado: assinatura
```

Num sistema de verdade, o pacote assinado diz também para que **modelo** de placa ele serve, e a chave da fábrica fica muito bem guardada. A placa guarda só a chave **pública**, que confere e não assina. Quem abrir uma placa não consegue fabricar atualizações para as outras. A versão velha é recusada, mesmo assinada, porque pode trazer de volta uma falha já corrigida.

Mande para poucas primeiro. Se a versão nova tem um defeito que só aparece no frio, é melhor descobrir em cinco placas do que em duzentas:

```js
const ondas = (total, tamanhos) => {
  let feitas = 0;
  return tamanhos.map((parte) => { const n = Math.ceil(total * parte) - feitas; feitas += n; return n; });
};
console.log('200 placas, em ondas:', ondas(200, [0.02, 0.1, 0.4, 1]).join(', '));
```
```tela
200 placas, em ondas: 4, 16, 60, 120
```

### A nuvem também tem conta e porta
As leituras vão para a nuvem, e valem ali as regras de qualquer sistema: cada aparelho escreve só nos assuntos dele, a chave da nuvem não fica escrita no programa da placa, e há um alerta de gasto. Um aparelho com defeito que manda mil mensagens por segundo também aparece na fatura. A conta está em [Quanto custa e quem cuida](/disciplinas/big-data-em-python/quanto-custa-e-quem-cuida).

### O dia em que acaba
O fabricante fecha, a nuvem muda o serviço, o aplicativo some da loja. Antes de comprar, pergunte: **sem a internet do fabricante, o que ainda funciona?** A câmara da Dona Celeste continua fria, porque a regra que protege está na placa. O gráfico no celular para. É a diferença entre um incômodo e um prejuízo.

E quando for a sua vez de jogar fora: apague a senha do Wi-Fi guardada, tire o aparelho do cadastro e leve ao descarte de eletrônicos. Pilha não é lixo comum.

## Passo a passo: antes de pôr na rede
1. Anote o aparelho: o que é, onde está, versão, dono.
2. Troque a senha de fábrica por uma só dele. Se não der para trocar, não ponha na rede.
3. Ponha os aparelhos numa rede separada da dos computadores.
4. Desligue o acesso que vem de fora e o que não for usado.
5. Confira se há atualização, quem a publica e até quando.
6. Teste sem internet e escreva o que para.
7. Marque uma data para olhar tudo de novo.

## Para fazer hoje
- [ ] Abra a lista de aparelhos conectados no roteador da sua casa. Há algum que você não reconhece ou que ainda usa a senha da caixa?

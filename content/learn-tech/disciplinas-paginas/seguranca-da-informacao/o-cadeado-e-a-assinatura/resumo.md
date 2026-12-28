# O cadeado e a assinatura

Nair manda a receita ao laboratório. Três medos diferentes: que alguém **leia**, que alguém **mude** a dose, que alguém mande uma receita **no lugar dela**. Existe ferramenta para cada um. Usar a errada dá a sensação de segurança, sem a segurança.

**Para quem é.** Quem ouviu falar de criptografia e se perdeu nos nomes. **Para ir mais fundo:** como dois desconhecidos combinam uma chave, e o que o `https` garante, em [Combinar um segredo em voz alta](/disciplinas/redes-de-computadores/combinar-um-segredo-em-voz-alta).

## A ideia central: escolha pelo medo
| Medo | Ferramenta | Imagem |
|---|---|---|
| que **leiam** | cifra de uma chave só (simétrica) | cofre com duas cópias da mesma chave |
| que **leiam**, e nunca combinamos chave | cifra de duas chaves (assimétrica) | caixa de correio: todos põem, só o dono abre |
| que **mudem** sem querer | resumo (*hash*) | peso do pacote, na saída e na chegada |
| que **finjam** ser eu | assinatura digital | meu selo, que todos sabem conferir |

Não há "a mais segura". A cifra de uma chave é rápida e serve para o conteúdo. A de duas é lenta e resolve a **entrega da chave**. No dia a dia, usam-se juntas.

## O resumo
Uma função de resumo transforma qualquer texto num número de tamanho fixo. Mudou uma vírgula, muda tudo. E não existe conta de volta, do resumo para o texto. Mas, se o texto é curto ou previsível, como um CPF, dá para testar um por um até bater.

```js
const crypto = require('node:crypto');
const resumo = (texto) => crypto.createHash('sha256').update(texto).digest('hex');
console.log(resumo('Pipoca: 2 ml').slice(0, 16));
console.log(resumo('Pipoca: 20 ml').slice(0, 16));
console.log(resumo('Pipoca: 2 ml').length * 4, 'bits');
```
```tela
093c9ae7a8cd2e9e
e3fc926856f56a1f
256 bits
```

Três avisos:

- **Resumo não é cifra.** Não há chave, e ninguém "abre" um resumo.
- **MD5 e SHA-1 estão aposentados** para segurança: já se sabe fabricar dois textos com o mesmo resumo. Use SHA-256.
- **Senha não se guarda com SHA-256 puro.** Ele é rápido demais, e quem rouba a lista testa bilhões de palpites. Para senha, há funções **lentas de propósito**, com um tempero (*sal*) diferente para cada pessoa. A OWASP indica a [Argon2id como primeira escolha](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) e a `scrypt` quando ela não existe. O exemplo usa a `scrypt`, que já vem no Node, com um dos ajustes mínimos daquela página. O padrão do Node é mais fraco:

```js
const guardar = (senha, sal) => crypto.scryptSync(senha, sal, 32, { N: 16384, r: 8, p: 5 }).toString('hex');
const nair = guardar('abacaxi azul', 'sal-da-nair');
const teo = guardar('abacaxi azul', 'sal-do-teo');
console.log('mesma senha, mesmo registro?', nair === teo);
console.log('confere na entrada?', guardar('abacaxi azul', 'sal-da-nair') === nair);
```
```tela
mesma senha, mesmo registro? false
confere na entrada? true
```

O sal faz duas senhas iguais ficarem diferentes na lista. Assim, tabelas prontas não servem. No exemplo ele é fixo só para o resultado se repetir. No sistema real, **sorteie** um para cada pessoa e compare com `crypto.timingSafeEqual`, que leva o mesmo tempo acertando ou errando.

## Exemplo completo: assinar a receita
Assinar é uma conta feita com a chave **privada**, que só a dona tem. Qualquer um confere com a **pública**.

```js
const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
const receita = 'Pipoca: 2 ml, 2 vezes ao dia';
const assinatura = crypto.sign(null, receita, privateKey);

const confere = (texto, chave) => crypto.verify(null, texto, chave, assinatura);
console.log('receita original:', confere(receita, publicKey));
console.log('dose trocada:', confere('Pipoca: 20 ml, 2 vezes ao dia', publicKey));

const outra = crypto.generateKeyPairSync('ed25519');
console.log('chave de outra pessoa:', confere(receita, outra.publicKey));
```
```tela
receita original: true
dose trocada: false
chave de outra pessoa: false
```

Uma assinatura entrega três respostas: veio de quem tem a chave, não mudou, e a pessoa não pode dizer "não fui eu". Essa última vale **enquanto só ela tiver a chave**. A assinatura **não esconde** nada: a receita continua legível.

## A conta por dentro, em miniatura
Com números pequenos dá para ver a mágica. É o [RSA](/disciplinas/teoria-dos-numeros/um-cadeado-aberto-na-praca), com valores que qualquer um quebraria. Serve só para entender:

1. Escolha dois [primos](/disciplinas/teoria-dos-numeros/os-tijolos): 11 e 17. O produto é **187**, e será público.
2. Calcule (11 − 1) × (17 − 1) = 160.
3. Escolha **3** para a chave pública.
4. Ache a privada: o número que, vezes 3, dá resto 1 na divisão por 160. É **107**, pois 321 = 2 × 160 + 1.

```js
function potencia(base, expoente, modulo) {
  let r = 1;
  for (let i = 0; i < expoente; i++) r = (r * base) % modulo;
  return r;
}
const mensagem = 42;
const selo = potencia(mensagem, 107, 187);
console.log(`assina com a privada: ${selo}; confere com a pública: ${potencia(selo, 3, 187)}`);
const fechada = potencia(mensagem, 3, 187);
console.log(`fecha com a pública: ${fechada}; abre com a privada: ${potencia(fechada, 107, 187)}`);
```
```tela
assina com a privada: 70; confere com a pública: 42
fecha com a pública: 36; abre com a privada: 42
```

Uma chave desfaz o que a outra fez. No RSA de verdade, não se assina a mensagem direto: assina-se o **resumo** dela, com um enchimento padronizado. Fechar também usa enchimento (o nome é OAEP). Quem quiser achar o 107 precisa separar 187 em 11 × 17. Aqui é fácil. Com números de centenas de algarismos, ninguém conhece um jeito viável com os computadores de hoje.

## De quem é essa chave pública?
O laboratório recebeu "a chave da Nair". Quem garante? O **certificado digital**: um documento com o nome, a chave pública, o número de série e a validade, assinado por uma **autoridade certificadora**. O pedido passa antes por uma **autoridade de registro**, que confere os documentos da pessoa.

Se a chave privada for roubada, o certificado é **revogado** antes do prazo. Por isso quem confere olha quatro coisas: se o **nome** é o esperado, se uma autoridade confiável assinou, a validade e se não foi revogado.

## Passo a passo: que ferramenta usar?
1. Escreva o medo: ler, mudar ou fingir.
2. Escolha na primeira tabela.
3. Use a biblioteca pronta da linguagem. Nunca invente a conta.
4. Decida onde a chave mora. Junto do arquivo cifrado, ela não protege nada.
5. Planeje a troca: quem faz, quando, e o que acontece se ela vazar.

## Para fazer hoje
- [ ] Veja se o disco do seu computador e o do celular estão cifrados. Onde está guardada a chave de recuperação?

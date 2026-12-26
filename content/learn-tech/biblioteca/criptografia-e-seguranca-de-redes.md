# Criptografia e Segurança de Redes, de William Stallings: saber o que cada peça promete

**O que é.** Um livro de faculdade, na 6ª edição: cifras simétricas, chave pública, hash, autenticação e segurança na rede.

**Para quem.** Quem quer entender o cadeado do navegador. Pede matemática nos capítulos de números.

**O que foi lido para esta página.** Partes do capítulo 1 (conceitos e ataques), do 2 (modelo simétrico e a cifra de César), do 6 (o modo ECB), do 9 (chave pública e RSA), do 11 (usos do hash) e do 12 (autenticação). O resto não é avaliado aqui. Os exemplos são nossos.

## A ideia central: segurança é uma lista de promessas
Antes da ferramenta, diga o que quer proteger:

- **confidencialidade:** só lê quem pode;
- **integridade:** ninguém muda sem que se perceba;
- **disponibilidade:** está lá quando precisam.

O livro acrescenta duas: **autenticidade**, que é ser de quem diz ser, e **responsabilização**, que é poder saber quem fez.

E há dois tipos de ataque. O **passivo** só escuta: é difícil de perceber, e por isso se previne. O **ativo** mexe: é difícil de impedir por completo, e por isso se detecta e se recupera.

## Cinco peças que se confundem

| Peça | Promete | Não promete |
|---|---|---|
| Codificar (Base64) | caber no transporte | segredo nenhum |
| Cifrar | segredo, com chave | sozinha, que ninguém mexeu |
| Hash | mostrar que mudou | quem mudou |
| Código com chave (MAC) | que veio de quem tem a chave | qual dos dois a usou |
| Assinatura | quem fez, e que não mudou | segredo |

**Regra de ouro:** não invente criptografia. Use a biblioteca conhecida, com as opções atuais. O livro serve para você entender por que ela pede cada coisa.

## Exemplo completo: guardar um bilhete do jeito certo
O bilhete precisa ficar secreto **e** ninguém pode mudá-lo sem ser notado. Uma cifra que faz as duas coisas se chama **autenticada**. Aqui, AES no modo GCM:

```js
import { randomBytes, createCipheriv, createDecipheriv } from 'node:crypto';

export function cifrar(texto, chave) {
  const nonce = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', chave, nonce);
  const dados = Buffer.concat([c.update(texto, 'utf8'), c.final()]);
  return { nonce, dados, selo: c.getAuthTag() };
}

export function decifrar({ nonce, dados, selo }, chave) {
  const d = createDecipheriv('aes-256-gcm', chave, nonce, { authTagLength: 16 });
  d.setAuthTag(selo);
  return Buffer.concat([d.update(dados), d.final()]).toString('utf8');
}
```

- A **chave** tem 32 bytes sorteados: `randomBytes(32)`. Não é uma senha digitada.
- O **nonce** é sorteado a cada bilhete e pode ficar à vista. **Nunca repita** com a mesma chave.
- O **selo** denuncia a mudança: troque um só bit dos dados, e `decifrar` lança um erro em vez de devolver lixo.

**O que falta, e é o mais difícil:** onde guardar a chave. Ao lado dos dados, ela não protege nada. Fora do código, num cofre de segredos, com poucos acessos.

## Passo a passo antes de proteger um dado
1. **Preciso guardar?** O que não existe não vaza.
2. Qual promessa? Segredo, integridade, autoria?
3. Escolha a peça na tabela.
4. Quem tem a chave? Como troco se ela vazar?
5. Use a biblioteca. Teste o caminho ruim: chave errada, dado mexido.
6. Escreva o que fazer no dia do vazamento.

## Exercícios resolvidos
### 1. A cifra de brinquedo
Trocar cada letra pela que está 3 à frente. Quantas chaves há?

<details>
<summary>Resposta do exercício 1</summary>

```js
const girar = (texto, n) => texto.replace(/[a-z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 97 + n + 26) % 26 + 97));
const todas = (cifrado) => Array.from({ length: 25 }, (_, i) => girar(cifrado, -(i + 1)));
```

**25.** `girar('horta', 3)` dá `kruwd`, e `todas('kruwd')` tem `horta` na terceira posição. Testa-se tudo num instante.

</details>

### 2. Mais chaves bastam?
Embaralhar o alfabeto inteiro dá 26!, cerca de 4 × 10²⁶ chaves. É seguro?

<details>
<summary>Resposta do exercício 2</summary>

Não. Ninguém testa todas: conta-se quais letras aparecem mais. **Muitas chaves são necessárias, e não suficientes.**

</details>

### 3. Quanto tempo?
Um atacante testa 1 trilhão de chaves por segundo. Em média, acerta na metade. Quanto leva com 56 bits? E com 128?

<details>
<summary>Resposta do exercício 3</summary>

2⁵⁵ ÷ 10¹² = 36.029 segundos, cerca de **10 horas**. Com 128 bits, mais de 5 × 10¹⁸ anos. Cada bit a mais dobra o trabalho.

</details>

### 4. Segredo ou não?
`c2VuaGEgZm9ydGU=` está numa configuração. Está protegido?

<details>
<summary>Resposta do exercício 4</summary>

Não. É Base64, e qualquer um desfaz: "senha forte".

</details>

### 5. Blocos iguais
No modo ECB, cada bloco é cifrado sozinho, com a mesma chave. O que vaza?

<details>
<summary>Resposta do exercício 5</summary>

A **repetição**. Dois blocos iguais dão dois resultados iguais, e quem olha vê o desenho dos dados sem ter a chave. Por isso ele não serve para mensagens comuns.

</details>

### 6. O hash na mesma página
Um site publica o programa e, ao lado, o hash dele. Alguém invade o site. O hash protege?

<details>
<summary>Resposta do exercício 6</summary>

Não. Quem troca o programa troca o hash. Ele serve contra erro de transmissão. Contra o invasor, precisa vir por outro caminho ou ser **assinado**.

</details>

### 7. Um hash ruim
Somar os códigos das letras serve para detectar mudança?

<details>
<summary>Resposta do exercício 7</summary>

Não. "amor" e "roma" dão a mesma soma. Num hash criptográfico, achar dois textos com o mesmo resultado precisa ser inviável.

</details>

### 8. Chave pública na mão
Com p = 5 e q = 11, temos n = 55 e (p − 1)(q − 1) = 40. A chave pública usa e = 3, e a privada, d = 27. Cifre o 9.

<details>
<summary>Resposta do exercício 8</summary>

Primeiro, 3 × 27 = 81, que deixa resto 1 na divisão por 40: o par serve. Cifrar: 9³ = 729, e 729 mod 55 = **14**. Decifrar: 14²⁷ mod 55 = **9**. É só para entender: com n pequeno, qualquer um fatora 55. Na vida real, use a biblioteca.

</details>

### 9. Qual chave?
Ana quer mandar um segredo para Beto. E Ana quer provar que um texto é dela.

<details>
<summary>Resposta do exercício 9</summary>

Segredo: cifra com a chave **pública de Beto**, e só ele abre. Autoria: assina com a **privada dela**, e todos conferem com a pública.

</details>

### 10. Guardar senhas
Por que não basta um hash rápido?

<details>
<summary>Resposta do exercício 10</summary>

Porque quem rouba a tabela testa palpites aos bilhões. E senhas iguais teriam hashes iguais. A solução é o **sal**, um valor sorteado por pessoa, e uma função feita para ser **lenta**:

```js
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const CUSTO = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };

export function guardar(senha) {
  const sal = randomBytes(16);
  return `${sal.toString('hex')}:${scryptSync(senha, sal, 32, CUSTO).toString('hex')}`;
}

export function confere(senha, guardado) {
  const [sal, hash] = guardado.split(':').map((p) => Buffer.from(p, 'hex'));
  if (hash?.length !== 32) return false;
  return timingSafeEqual(scryptSync(senha, sal, 32, CUSTO), hash);
}
```

Guardar a mesma senha duas vezes dá resultados **diferentes**, e as duas conferem. Se o valor guardado vier cortado, a resposta é `false`, e não um erro. O custo segue o mínimo da [recomendação da OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) para o `scrypt`; o padrão do Node é mais fraco. O `maxmem` libera a memória que esse custo pede. A OWASP põe o Argon2id em primeiro lugar, e o `scrypt` quando ele não está disponível. Num servidor, use a versão assíncrona.

</details>

## O que envelheceu
A edição estuda algoritmos que hoje se evitam, como o DES, de 56 bits: veja o exercício 3. E apresenta o ECB como bom para dados pequenos, como uma chave. Para mensagens, prefira um modo autenticado. Para guardar uma chave, existe o [AES-KW](https://csrc.nist.gov/pubs/sp/800/38/f/final), do NIST. Leia o resto como fundamento, e confira o que é recomendado hoje.

## Onde encontrar
William Stallings, Pearson Education do Brasil. Lemos a 6ª edição brasileira, de 2015. O autor mantém uma página do livro, em inglês, em `williamstallings.com/Cryptography`.

## Para fazer hoje
- [ ] Escolhi um dado do meu projeto e escrevi qual promessa ele precisa.

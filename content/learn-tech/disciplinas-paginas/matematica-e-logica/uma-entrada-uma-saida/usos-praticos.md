# Uma entrada, uma saída: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O relógio que andou para trás
Na virada para 2017, os relógios ganharam um segundo extra. Um programa da Cloudflare subtraía dois horários e obteve um número negativo. Outra parte não aceitava negativos, e algumas buscas de endereço falharam. A empresa resumiu a causa: a crença de que o tempo não volta.

**O que fazer:** para medir duração, use o relógio próprio para isso, que não é acertado no meio do caminho. No navegador e no Node, é `performance.now()`.

**Fonte:** [Cloudflare, o segundo extra (em inglês)](https://blog.cloudflare.com/how-and-why-the-leap-second-affected-cloudflare-dns/)
## 2. A senha que não deve ter volta
O guia da OWASP para guardar senhas pede uma função de resumo, de mão única: do resumo não se volta à senha. E pede uma que seja lenta de propósito, como o Argon2id, para dificultar quem testa muitas. O bcrypt aparece para sistemas antigos.

**O que fazer:** se um sistema consegue mandar a sua senha antiga por mensagem, ele a guarda com volta. Troque essa senha e não a use em outro lugar.

**Fonte:** [OWASP, guardar senhas (em inglês)](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
## 3. O nome que virou código
**Exemplo nosso, inventado:** uma escola identificava alunos pelas três primeiras letras do nome e pelo ano de nascimento. Dois alunos, Marcos e Marcela, nascidos no mesmo ano, dividiram o boletim por um mês.

**O que fazer:** antes de usar um dado como identificação, procure duas pessoas com a mesma saída. Achou? Use um número dado pelo sistema.

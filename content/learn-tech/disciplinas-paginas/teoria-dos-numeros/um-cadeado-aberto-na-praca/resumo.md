# Um cadeado aberto na praça

Deixe mil cadeados abertos na praça, e guarde a chave em casa. Qualquer pessoa pode trancar uma caixa para você. Nem ela consegue reabrir. A matemática deste curso, inteira, serve para fabricar esse cadeado.

**Antes de começar:** Euler, do [capítulo 8](/disciplinas/teoria-dos-numeros/potencias-que-voltam), e Bézout, do [capítulo 4](/disciplinas/teoria-dos-numeros/a-maior-medida-comum). Para que serve a chave pública, e quando usar, está em [O cadeado e a assinatura](/disciplinas/seguranca-da-informacao/o-cadeado-e-a-assinatura).

## A ideia central: o fácil e o difícil
Multiplicar dois primos grandes é fácil. Voltar do produto aos primos, ninguém sabe fazer depressa num computador comum. O **RSA** põe uma informação de cada lado dessa diferença.

## Fabricar as chaves
1. Sorteie dois primos, **p** e **q**, diferentes.
2. Faça **n** = p·q e **φ(n)** = (p − 1)(q − 1).
3. Escolha **e** com mdc(e, φ) = 1.
4. Ache **d**, o inverso de e módulo φ: e·d ≡ 1 (mod φ). É Euclides com volta.

**Pública:** (n, e). **Privada:** d. Os primos e φ também são segredo.

- cifrar m, com 0 ≤ m < n: **c = mᵉ mod n**;
- decifrar: **m = cᵈ mod n**.

## Exemplo completo: com números de brinquedo
p = 13 e q = 19. `13 * 19` = `247` e `12 * 18` = `216`.

e = 5, porque o mdc de 5 e 216 é 1. O inverso é 173:

> `5 * 173 ≡ 1 (mod 216)`

A mensagem é 42. Cifrar:

> `42^5 ≡ 74 (mod 247)`

Decifrar:

> `74^173 ≡ 42 (mod 247)`

Voltou.

A [demonstração](/laboratorio/um-cadeado-aberto-na-praca) fabrica as chaves com 13 e 19, manda o 42 e mostra três ataques.

## Por que volta?
e·d = 1 + k·φ(n). Então mᵉᵈ = m × (m elevado a φ)ᵏ. Se m é primo com n, Euler diz que o parêntese é 1. Sobra m.

**E se m é múltiplo de p?** Olhe cada primo. Módulo p, os dois lados são 0. Módulo q, vale Fermat, porque (q − 1) | φ. Os dois restos batem, e o resto chinês diz que o número é o mesmo módulo n. Se m é múltiplo dos dois, é 0. Vale para **todo** m.

## Quem quebra?
Quem quebra n em primos calcula φ e d. Com 247, leva um minuto. Com os tamanhos recomendados, de 2.048 bits ou mais, não há jeito conhecido em computador comum.

**φ também entrega tudo.** p + q = n − φ + 1 = 32, e p·q = 247. Os dois números são 13 e 19.

**Primos repetidos entregam dois de uma vez.** Se duas pessoas têm 247 e 299, o mdc de 247 e 299 é 13. Euclides, em uma linha, abre as duas. Sorteio ruim já causou isso com chaves de verdade.

E um computador quântico grande o bastante quebraria o RSA. Ainda não existe um assim, até onde se sabe publicamente. A troca por outros sistemas já começou, e tem data: nas regras do NIST, dos Estados Unidos, o RSA fica **desaconselhado depois de 2030** e **proibido depois de 2035**, com chave de qualquer tamanho. Aumentar a chave não estica esse prazo.

## Assinar
Ao contrário: quem tem d calcula s = mᵈ mod n. Qualquer um confere: sᵉ mod n dá m? A ideia é que só o dono da chave privada poderia ter feito. Na prática, assina-se um **resumo** da mensagem, com um **enchimento padronizado**. Sem os dois, a assinatura se falsifica, como se vê a seguir.

## Isto é estudo, e não ferramenta
O RSA "de livro", como acima, **não é seguro** nem com primos enormes:

- a mesma mensagem dá sempre o mesmo resultado: quem suspeita de "sim" ou "não" cifra as duas e compara;
- c₁ × c₂ é o cifrado de m₁ × m₂: dá para mexer sem abrir;
- mensagem pequena com e pequeno pode nem dar a volta no módulo. Aí basta tirar a raiz comum: com n = 247 e e = 3, o 5 vira 125, e a raiz cúbica devolve o 5;
- a **assinatura** também se falsifica. Escolha s = 2 e calcule `2^5 ≡ 32 (mod 247)`. Pronto: 2 é uma assinatura válida da "mensagem" 32, e ninguém usou d. E duas assinaturas multiplicadas assinam o produto. O resumo e o enchimento fecham essa porta: a "mensagem" que sai assim não tem o formato exigido.

Há outras portas: a mesma mensagem, com e pequeno, mandada a várias pessoas; d pequeno demais; p e q próximos um do outro; e a máquina que revela a chave pelo **tempo** ou pela energia que gasta na conta.

Os programas de verdade misturam sorteio à mensagem antes, com regras publicadas: **OAEP** para cifrar e **PSS** para assinar. São os nomes a procurar na biblioteca. Use uma biblioteca conhecida, e nunca escreva a sua.

## Passo a passo: conferir uma conta de RSA
1. p e q são primos, e diferentes?
2. mdc(e, φ) = 1?
3. e·d deixa resto 1 por **φ**, e não por n?
4. m é menor que n?
5. Cifre e decifre com quadrados sucessivos, reduzindo.
6. Voltou?

## Para fazer hoje
Fabrique a sua chave com primos até 30. Dê (n, e) a alguém e receba um número cifrado.

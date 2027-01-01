# TIC em 2008: o que envelheceu e o que ainda vale

**O que é.** Uma releitura de um curso básico de tecnologia da informação e comunicação, a TIC: sistemas, hardware, internet, segurança e mercado de trabalho.

**Para quem.** Quem quer uma visão geral antes de escolher uma área, ou achou um curso antigo e não sabe se ainda serve.

**O que foi lido.** Parte das anotações de um curso gratuito e a distância, feito em dezembro de 2008. As explicações, os exemplos e os exercícios são nossos.

## A ideia central: princípio ou produto?
Diante de cada página de um curso antigo, pergunte: isto é um princípio ou um produto? "Tenha uma cópia dos seus arquivos" é princípio, e fica. "Grave em CD" é produto, e pede uma busca com o ano atual.

## Envelheceu
| Em 2008 | Hoje |
|---|---|
| computador de mão, separado do telefone | o celular faz os dois papéis |
| comprar pelo celular era novidade | é comum |
| "troque a senha sempre" | senha longa e única, com segundo fator |
| antivírus como defesa principal | atualização, cópia de segurança e desconfiança |

A terceira linha surpreende. O guia do governo dos Estados Unidos para senhas, o [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html), diz que os serviços **não devem** obrigar a troca de tempos em tempos. A troca é obrigatória quando há sinal de que a senha vazou.

## Continua valendo
### Dado, informação e conhecimento
`38` é um dado. "A febre é de 38 graus" é informação. "Com 38, observo e bebo água" é conhecimento: junta a informação com o que você já sabe e vira ação.

### Três tipos de sistema
- **O que registra:** a venda no caixa.
- **O que resume:** as vendas de cada loja no mês.
- **O que ajuda a decidir:** onde abrir a próxima loja.

Cada um se apoia no anterior. Se o registro está errado, os outros dois também estarão.

### Cópia de segurança
Três cópias, em dois tipos de lugar, uma fora de casa. E teste se dá para restaurar: cópia nunca testada é esperança.

## Exemplo completo: a padaria que assava demais
Uma padaria anota no caixa cada pão doce vendido. No fim do mês, a dona olha o resumo e decide quantos assar.

1. **Registro:** em 29 dos 30 dias, foram 10 vendas. No outro também, mas alguém digitou 100.
2. **Resumo:** o sistema soma 29 × 10 + 100 = 390 e divide por 30: **13 por dia**. A conta está certa, e o número é falso.
3. **Decisão:** ela assa 13 e vende 10. Sobram 3 por dia, ou 90 no mês.

Nenhum programa quebrou. O erro entrou pela primeira porta e atravessou as outras duas. O conserto também fica na primeira: perguntar "100 mesmo?" quando o número foge muito do costume.

## Senha: a conta que decide
Imagine alguém que rouba uma lista de senhas embaralhadas e testa 10 bilhões de palpites por segundo. A velocidade é uma suposição; a comparação é o que importa.

| Senha sorteada | Combinações | Tempo para testar todas |
|---|---|---|
| 8 letras minúsculas | 26⁸, cerca de 209 bilhões | 21 segundos |
| 10 letras minúsculas | 26¹⁰, cerca de 141 trilhões | 3 horas e 55 minutos |
| 4 palavras de uma lista de 7.776 | 7.776⁴, cerca de 3,7 quatrilhões | 4,2 dias |
| 5 palavras da mesma lista | 7.776⁵ | cerca de 90 anos |

**Só vale se for sorteada.** "amor da minha vida" tem quatro palavras e está nas listas de quem ataca. A lista de 7.776 palavras sai de cinco dados: 6 × 6 × 6 × 6 × 6. A [EFF explica como sortear](https://www.eff.org/dice) e sugere seis palavras.

E use uma senha para cada conta. A [CISA](https://www.cisa.gov/secure-our-world/use-strong-passwords), agência de segurança digital dos Estados Unidos, pede ao menos 16 caracteres, sorteados e diferentes em cada serviço. Um gerenciador guarda tudo isso por você.

## Exercícios resolvidos
### 1. Que tipo de sistema é cada um?
a) A padaria anota cada pão vendido. b) A dona vê que às terças sobra pão. c) O sistema sugere quantos assar na terça.

<details>
<summary>Resposta do exercício 1</summary>

a) registra; b) resume; c) ajuda a decidir. A decisão continua sendo dela: o sistema não sabe que terça é feriado.

</details>

### 2. Dado, informação ou conhecimento?
a) `4,50`. b) "O quilo do pão subiu de 4,50 para 5,00." c) "Subiu duas vezes neste mês; vou comprar farinha hoje."

<details>
<summary>Resposta do exercício 2</summary>

a) dado; b) informação; c) conhecimento.

</details>

### 3. De 4,50 para 5,00, quanto subiu em porcentagem?

<details>
<summary>Resposta do exercício 3</summary>

0,50 ÷ 4,50 = **11,1%**. Divida pelo preço **antigo**. Se voltar de 5,00 para 4,50, a queda é de 10%, e não de 11,1%.

</details>

### 4. Quanto demora baixar 700 megabytes a 1 megabit por segundo? E a 100?

<details>
<summary>Resposta do exercício 4</summary>

1 byte tem 8 bits: 700 × 8 = 5.600 megabits, ou 5.600 segundos. É **1 hora e 33 minutos**. A 100 megabits por segundo, **56 segundos**. Quem vende internet fala em bits; o tamanho do arquivo aparece em bytes.

</details>

### 5. A primeira cópia de 500 gigabytes vai para a nuvem a 10 megabits por segundo. Quanto demora?

<details>
<summary>Resposta do exercício 5</summary>

500 × 1.000 × 8 = 4.000.000 de megabits. Dividido por 10, são 400.000 segundos: **4 dias e 15 horas**. Por isso, veja a velocidade de **envio** do seu plano, que costuma ser menor que a de baixar, e faça antes uma cópia num disco.

</details>

### 6. As fotos estão no notebook e num pendrive, os dois na mesma mochila. Está protegido?

<details>
<summary>Resposta do exercício 6</summary>

Não. São duas cópias, e um furto leva as duas. Falta a terceira, em outro lugar.

</details>

### 7. O serviço manda trocar a senha todo mês, e a pessoa usa `Verao01`, `Verao02`, `Verao03`. O que deu errado?

<details>
<summary>Resposta do exercício 7</summary>

Quem descobre uma adivinha as próximas. A regra feita para proteger ensinou um padrão. Uma senha longa, sorteada e usada só ali, com segundo fator, protege mais; troque se houver sinal de vazamento.

</details>

### 8. Acrescentar uma palavra sorteada multiplica o tempo por quanto? E uma letra minúscula?

<details>
<summary>Resposta do exercício 8</summary>

A palavra, por **7.776**. A letra, por **26**. Uma palavra vale quase três letras: 26 × 26 × 26 = 17.576, e 26 × 26 = 676.

</details>

### 9. No exemplo da padaria, qual número teria mostrado o costume sem o erro?

<details>
<summary>Resposta do exercício 9</summary>

A **mediana**. Em ordem, os 30 dias são 29 vezes o 10 e um 100: o meio é **10**. A média foi puxada para 13 por um único registro.

</details>

### 10. Um curso de 2008 diz: "desconfie de anexo de quem você não conhece". Princípio ou produto?

<details>
<summary>Resposta do exercício 10</summary>

Princípio, e ficou maior: hoje desconfie também de **link**, e de quem você conhece, porque a conta da pessoa pode ter sido tomada. Confirme por outro caminho, como uma ligação.

</details>

## Para fazer hoje
- [ ] Ativei o segundo fator no meu e-mail.
- [ ] Restaurei um arquivo da minha cópia de segurança.
- [ ] Peguei um curso antigo e separei princípios de produtos.

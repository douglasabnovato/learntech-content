# Dois leitores valem uma conta

Duas pessoas revisam o mesmo código, sem conversar. Uma acha 12 defeitos; a outra, 10. Seis são os mesmos. Quantos existem ao todo, contando os que **ninguém** viu? Dá para estimar, com a conta que os biólogos usam para contar peixes.

**Antes de começar:** o [capítulo 4](/disciplinas/engenharia-de-software/todos-os-testes-passaram-e-dai), sobre testes.

## A ideia central: ler acha o que rodar não acha
São duas perguntas diferentes:

- **Verificar:** fizemos direito o que foi pedido?
- **Validar:** o que foi pedido é o que a pessoa precisava?

O teste precisa de algo que rode. A leitura serve para tudo: um pedido, um desenho, um texto, um código. E ela aponta o lugar do defeito, enquanto o teste mostra só o sintoma.

## Exemplo completo: contar os que ninguém viu
Pense num lago. Marque 12 peixes e solte. Depois pesque 10: 6 têm marca, ou 60%. Então os 12 marcados devem ser 60% do lago, que tem uns 20 peixes.

| \ | Defeitos |
|---|---|
| Ana achou | 12 |
| Beto achou | 10 |
| os dois acharam | 6 |
| **ao todo, diferentes** | 12 + 10 − 6 = **16** |
| **estimativa do total** | 12 × 10 ÷ 6 = **20** |
| **faltam** | **4** |

Se só 2 fossem comuns, a estimativa subiria para 60. **Pouca coincidência é mau sinal**: cada um viu um pedaço de algo muito maior.

É uma estimativa, e supõe que os defeitos são igualmente fáceis de achar. Não são: os óbvios os dois veem. Então o total real costuma ser **maior**.

A [demonstração](/laboratorio/dois-leitores-valem-uma-conta) muda quantos defeitos os dois acharam em comum, testa a versão de Chapman e mostra por que a conta fica para menos.

## Revisar bem
- **Pouco por vez.** O guia do Google diz que [100 linhas](https://google.github.io/eng-practices/review/developer/small-cls.html) costumam ser um bom tamanho e que 1.000 são demais.
- **Com lista.** Cada um procura uma coisa: um olha os erros, outro a segurança, outro os nomes.
- **O código, e não a pessoa.** "Aqui falta tratar o vazio", e não "você esqueceu".
- **Aponte, não conserte ali.** Senão a revisão vira discussão de solução.
- **O que a máquina faz, a máquina faz.** Espaço, aspas e formato não merecem gente.

## A inspeção, com papéis
Quando o erro custa muito, a revisão vira reunião com regra. É a **inspeção**, que Michael Fagan [publicou em 1976](https://en.wikipedia.org/wiki/Fagan_inspection), na IBM:

| Papel | Faz |
|---|---|
| quem escreveu (*autor*) | responde dúvidas; não defende |
| quem conduz (*moderador*) | marca, cuida do tempo e decide se precisa repetir |
| quem lê (*leitor*) | explica o texto em voz alta, com as suas palavras |
| quem procura (*inspetores*) | todos, com a lista na mão |
| quem anota (*registrador*) | defeito, lugar e gravidade |

São seis passos: planejar, apresentar, **ler sozinho**, reunir, consertar e conferir. Não corte o terceiro: se ninguém leu antes, a reunião só lê em grupo. Onde se acha mais, sozinho ou na reunião, é assunto em que os estudos discordam. Conte nos dois, e veja o seu caso. O chefe não participa: a conta de defeitos não pode virar nota de ninguém.

Em que documento, por quem e quando se confere é o **plano de qualidade**, uma folha que está em [Medir a qualidade](/disciplinas/engenharia-de-software-ads/medir-a-qualidade). Acrescente a ela uma coluna: **o que fazer se não passar**. Sem isso, todo mundo descobre no dia da entrega que o critério era enfeite.

## Da pessoa ao processo
Se o mesmo defeito aparece em toda revisão, o problema é o **jeito de trabalhar**. Modelos de maturidade tratam disso. No Brasil, há o [MPS.BR](https://softex.br/mpsbr/), da Softex, com sete níveis, do **G**, parcialmente gerenciado, ao **A**, em otimização. No mundo, o mais conhecido é o CMMI.

A ideia geral, em três degraus:

| Degrau | A pergunta |
|---|---|
| gerenciado | este projeto sabe o que prometeu e onde está? |
| definido | a empresa tem um jeito comum, que cada projeto adapta? |
| medido | os números mostram se o jeito funciona? |

Pular degrau não dá certo: medir um processo que muda a cada semana não diz nada. E o certificado atesta o processo. Não atesta que o produto é bom.

## Passo a passo: uma revisão de 30 minutos
1. Quem escreveu diz o objetivo em duas linhas e o que já testou.
2. Leia o teste antes do código: ele conta a intenção.
3. Pergunte: o que acontece com vazio, erro e dois ao mesmo tempo?
4. Marque o que **impede** e o que é gosto. Sem misturar.
5. Escreva um elogio verdadeiro, se houver.
6. Volte uma vez para conferir o conserto. Não abra assunto novo.

## Para fazer hoje
Peça a duas pessoas que leiam a mesma página sua, em separado. Faça a conta.

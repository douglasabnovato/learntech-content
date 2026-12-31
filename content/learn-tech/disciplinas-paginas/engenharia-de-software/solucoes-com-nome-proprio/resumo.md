# Soluções com nome próprio

"Põe um observador ali." Quatro palavras, e a outra pessoa entende meia hora de desenho. **Padrões de projeto** são isso: soluções que muita gente encontrou para o mesmo problema, com um nome. O perigo é gostar tanto do nome que se procura o problema.

**Antes de começar:** separar o que muda, em [Do pedido ao desenho](/disciplinas/engenharia-de-software-ads/do-pedido-ao-desenho).

## A ideia central: isolar o que varia
Três perguntas, três padrões:

| O que varia | Padrão | Em uma frase |
|---|---|---|
| a **regra** | estratégia | troque a regra sem mexer em quem a usa |
| **quem quer saber** | observador | avise sem conhecer quem escuta |
| o **jeito do outro** falar | adaptador | traduza na porta de entrada |

## Exemplo completo: as três na rede de ferramentas
**1. Estratégia.** A multa depende do tipo de pessoa (aqui, numa regra simplificada, sem folga nem teto). Sem o padrão, um `if` cresce a cada tipo, em cada lugar que calcula. Com ele, as regras ficam numa tabela:

```js
export const regras = {
  comum: (dias) => dias * 2,
  socio: (dias) => dias,
  escola: () => 0,
};
```

Um tipo novo é **uma linha**. Quem cobra não muda. E um tipo desconhecido dá erro, em vez de cobrar zero calado.

**2. Observador.** Quando uma ferramenta volta, é preciso avisar quem espera, atualizar o painel e anotar no histórico. O empréstimo não deve conhecer os três:

```js
      for (const f of [...ouvintes]) try { f(fato); } catch (e) { erros.push(e); }
```

Dois cuidados estão nessa linha. A cópia da lista, porque um ouvinte pode sair durante o aviso. E o `try`, porque o defeito de um não pode calar os outros.

**3. Adaptador.** O serviço de e-mail quer `postMessage(endereço, { body, kind })`. O nosso sistema diz `enviar({ para, texto })`. A tradução fica **num lugar só**. Trocar de serviço é escrever outro adaptador. E, no teste, entra um de mentira que só anota.

A [demonstração](/laboratorio/solucoes-com-nome-proprio) cobra por tabela, avisa três ouvintes com um deles quebrado, troca o serviço de e-mail e mostra o ouvinte que nunca sai.

## O preço
Todo padrão põe uma camada a mais. Com o observador, lendo o empréstimo não se vê **quem** reage: é preciso procurar. Com um só ouvinte, e nenhum outro à vista, uma chamada direta é melhor.

Muitos padrões dos livros nasceram para contornar linguagens da época. Em JavaScript, uma estratégia é uma função num objeto: não precisa de três classes. Quem mostrou isso está em [Um nome para a solução](/disciplinas/padroes-de-projeto-em-java/um-nome-para-a-solucao).

## Reusar mais que uma ideia
Um padrão se reusa na cabeça. Há coisas maiores para reusar:

| O que se reusa | Quem manda no fluxo | Exemplo |
|---|---|---|
| **biblioteca** | você chama | uma que formata datas |
| **estrutura** (*framework*) | ela chama você: a *inversão de controle* | a que cuida das páginas do site |
| **sistema pronto** (*COTS*) | ele; você configura | uma loja de aluguel |
| **linha de produtos** | depende: aqui a questão é quem é dono do miolo, e é você | o mesmo miolo para dez redes de bairro |

Na [linha de produtos](https://en.wikipedia.org/wiki/Software_product_line), o que é comum se faz uma vez, e as diferenças têm lugar marcado.

Antes de fazer, compare com comprar ou adaptar: [Comprar, adaptar ou fazer](/disciplinas/introducao-a-analise-de-sistemas/comprar-adaptar-ou-fazer).

**Quando se paga?** Suponha que fazer direto custe 10 dias; fazer de um jeito geral, 15; e cada novo uso, 3:

| Usos | Fazer cada um | Fazer geral |
|---|---|---|
| 1 | 10 | 15 |
| 2 | 20 | 18 |
| 3 | 30 | 21 |
| 4 | 40 | 24 |

Os números são inventados, e a pergunta é real: **o segundo uso existe?** Se não vier, foram 5 dias à toa. E a tabela esconde um custo: quem reusa depende de quem mantém. Antes de trazer algo de fora, veja a licença, a última atualização e como você sairia dela.

## Passo a passo: usar ou não?
1. Descreva o problema **sem** o nome do padrão.
2. A variação já existe, ou é imaginada?
3. Existe em dois lugares ou mais? No primeiro, faça o simples.
4. Escreva as duas versões, a direta e a com padrão. Qual você explicaria a alguém novo?
5. Se usar, dê ao código o nome do **assunto**: `regras`, e não `FabricaDeEstrategia`.
6. Deixou de variar? Tire.

## Para fazer hoje
Ache no seu projeto o maior `if` por tipo. Ele se repete em outro lugar? Então vale a tabela.

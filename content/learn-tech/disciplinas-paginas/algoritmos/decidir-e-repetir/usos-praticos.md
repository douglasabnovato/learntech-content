# Decidir e repetir: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. A linha repetida que desligou uma proteção
Em fevereiro de 2014, a Apple corrigiu uma falha no iPhone. Quem estivesse na mesma rede podia ler ou alterar dados de conexões que deveriam ser protegidas.

O código, em C, fazia uma série de testes. Se algum falhasse, uma linha mandava pular para o fim. Uma dessas linhas estava **repetida**. A segunda ficou fora do `if`, apesar do recuo, e rodava sempre. O último teste nunca era feito, e o resultado saía como "tudo certo".

É o exercício 6 deste capítulo. As chaves mostram o que pertence ao `if`, mas não bastam: quem estudou o caso lembra que o recuo pode enganar mesmo com elas. Lembra também que um teste feito para esse caso teria mostrado o erro.

**Fontes:** [Apple, iOS 7.0.6](https://support.apple.com/kb/HT6147) e [ImperialViolet, a análise do código](https://www.imperialviolet.org/2014/02/22/applebug.html)

## 2. O aparelho que travou no último dia do ano
Em 31 de dezembro de 2008, os tocadores de música Zune de 30 GB travaram. O ano era bissexto, e aquele era o dia 366.

Um programa do aparelho calculava a data com um `if` dentro de um `while`. No dia 366, nada mudava dentro do laço, e ele repetia até o dia acabar. A solução indicada foi deixar a bateria esgotar e recarregar no dia seguinte.

É a cena "O laço sem fim". A pergunta que evita o erro: **em todos os caminhos, alguma coisa muda?** E o teste que o acharia é o do valor mais raro, o dia 366.

**Fonte:** [Wikipédia em inglês, Zune 30](https://en.wikipedia.org/wiki/Zune_30)

## 3. Tentar de novo, mas com calma
Quando um pedido pela internet falha, o programa pode tentar outra vez. Se milhares de programas repetem sem parar, o serviço piora.

As ferramentas do Google Cloud esperam cada vez mais entre as tentativas. Na de Python, a espera **dobra** a cada volta, até o máximo de 60 segundos.

É um `while` com duas variáveis que mudam: quantas vezes já tentou e quanto esperar. E tem um limite, para o laço terminar.

**Fonte:** [Google Cloud, estratégia de novas tentativas](https://docs.cloud.google.com/storage/docs/retry-strategy)

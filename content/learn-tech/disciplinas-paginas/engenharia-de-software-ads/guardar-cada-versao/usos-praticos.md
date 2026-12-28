# Guardar cada versão: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A senha que entrou no histórico
O GitHub orienta: se o dado que vazou é uma senha ou uma chave, primeiro cancele ou troque. Depois disso, em geral, nem é preciso reescrever o histórico. Reescrever tem custo: quem tem uma cópia antiga pode trazer o dado de volta sem querer.

**O que fazer:** deixe escrito como trocar cada senha do projeto. No dia do vazamento, esse é o primeiro passo.

**Fonte:** [GitHub, remover dados sensíveis](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
## 2. Deixe o Git procurar sozinho
O comando `git bisect run` recebe um teste e procura a mudança que trouxe o defeito. O teste responde por um número: 0 quer dizer boa, 125 manda pular a versão que não dá para testar, e os outros, de 1 a 127, querem dizer ruim.

**O que fazer:** escreva um teste pequeno que falhe só com aquele defeito, e guarde-o fora do repositório: as versões antigas não teriam o teste. Marque uma versão boa e uma ruim, e deixe o comando trabalhar.

**Fonte:** [Git, manual do bisect](https://git-scm.com/docs/git-bisect)
## 3. Que peças estão em uso?
O DORA pede que a equipe consiga olhar qualquer ambiente e dizer, depressa e com precisão, a versão de cada peça usada para montá-lo. Sem isso, não dá para montar outro igual nem voltar ao anterior.

**O que fazer:** guarde junto do código o arquivo que trava as versões das peças. Anote também a versão da linguagem.

**Fonte:** [DORA, controle de versão](https://dora.dev/capabilities/version-control/)

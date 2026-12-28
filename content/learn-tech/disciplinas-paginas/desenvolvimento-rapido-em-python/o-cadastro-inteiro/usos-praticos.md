# O cadastro inteiro: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Uma regra, várias telas
Martin Fowler descreve a mesma divisão em três partes. Uma vantagem que ele aponta: dá para ter um site, um aplicativo e outras telas em cima das mesmas regras, sem copiá-las.

**O que fazer:** procure uma conta que aparece em duas telas do seu sistema. Ponha numa função só, e faça as duas telas chamarem essa função.

**Fonte:** [Martin Fowler, tela, regras e dados](https://martinfowler.com/bliki/PresentationDomainDataLayering.html)
## 2. O banco na pasta da rede
O SQLite avisa: em muitos sistemas de pasta em rede, a trava de arquivos tem defeito. Sem ela, dois programas podem mudar o mesmo pedaço ao mesmo tempo. E a rede ainda deixa tudo mais lento.

**O que fazer:** deixe o arquivo no computador que o usa. Se dois precisam gravar, ponha um banco em servidor.

**Fonte:** [SQLite, quando usar](https://www.sqlite.org/whentouse.html)
## 3. O preço em três cartazes
**Exemplo nosso:** a lanchonete tinha o preço do suco no cartaz, no cardápio e na cabeça do Caio. No aumento, mudaram dois. A freguesa pagou um preço e leu outro.

**O que fazer:** para cada regra, escreva onde ela mora. Se a resposta tiver um “e”, falta juntar.

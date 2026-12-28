# Do desenho às tabelas: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Uma palavra no código muda o banco
O Django, ferramenta de sites em Python, tem dois caminhos para a especialização. Se a classe geral leva a linha `abstract = True`, só as especializadas viram tabela. Sem ela, cada classe tem a sua, e elas se ligam uma a uma.

São dois dos três caminhos deste capítulo, com outros nomes.

**O que fazer:** antes de escolher, escreva quem vai apontar para o geral. Se o empréstimo aponta para "qualquer ferramenta", a tabela geral precisa existir.

**Fonte:** [Django, herança de modelos](https://docs.djangoproject.com/en/stable/topics/db/models/#model-inheritance)
## 2. A página que aponta para a edição atual
No MediaWiki, cada edição aponta para a sua página. A tabela de páginas também tem uma coluna, `page_latest`, que aponta para a edição atual.

É uma ligação nos dois sentidos, e parece repetida. Com ela, abrir a página não exige procurar a última edição no histórico.

**O que fazer:** se precisar de uma ligação de volta como essa, escreva o motivo ao lado da coluna e decida quem a atualiza. Ela pode ficar errada.

**Fonte:** [MediaWiki, a tabela de páginas](https://www.mediawiki.org/wiki/Manual:Page_table)
## 3. A inscrição em dobro
**Exemplo nosso:** um site de cursos conferia no programa se a pessoa já estava inscrita. Um dia, ela se inscreveu pelo site enquanto a secretaria a inscrevia pelo telefone. As duas conferências disseram "ainda não está", e ela apareceu duas vezes na lista.

**O que fazer:** ponha a regra na tabela, com a chave (pessoa, curso). O programa continua conferindo, para dar um aviso gentil. Quem garante é o banco.

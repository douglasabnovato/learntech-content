# O mesmo banco em três casas: exercícios resolvidos

O que é do Oracle, do MySQL e do PostgreSQL vem da documentação, e não foi executado por nós.

## Traduzir e carregar

### 1. Traduza
**Enunciado.** As tabelas `ferramenta` e `emprestimo` estão no começo dos exercícios do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira#exercicios-resolvidos). Escreva com `LEFT JOIN`, para qualquer banco: `SELECT f.nome, e.pessoa FROM ferramenta f, emprestimo e WHERE e.ferramenta (+) = f.id`

**Resolução.** O `(+)` fica do lado que pode faltar, o empréstimo:
```sql
SELECT f.nome, e.pessoa FROM ferramenta f LEFT JOIN emprestimo e ON e.ferramenta = f.id ORDER BY f.id, e.pessoa;
```
```tela
Furadeira | Bia
Furadeira | Rui
Serrote | NULL
Escada | Bia
Trena | Rui
Lixadeira | NULL
```
(O `ORDER BY` só fixou a ordem da lista.)

### 2. Em que ordem carregar?
**Enunciado.** Reserva, passageiro, voo, rota, aeroporto, companhia, aeronave.

**Resolução.** Aeroporto e companhia; aeronave e rota; voo e passageiro; reserva. Quem é apontado vem antes.

### 3. O passageiro que aponta para outro
**Enunciado.** `responsavel` aponta para a própria tabela, e o filho pode vir antes do pai no arquivo. O que fazer?

**Resolução.** Três caminhos: ordenar o arquivo com os responsáveis primeiro; criar a chave estrangeira depois da carga, como o material da aula fazia, com um `ALTER TABLE`; ou carregar sem responsável e preencher depois.

## O vazio na viagem

### 4. Escreva a linha do CSV
**Enunciado.** Código `X1`, nome `Loja "A, B"`, cidade sem informação.

**Resolução.** `X1,"Loja ""A, B""",`. A linha termina na vírgula: depois dela não há nada, e isso é o vazio.

### 5. O cadastro que mudou
**Enunciado.** Num sistema em Oracle, "sem apelido" foi gravado como `''`. Depois de migrar para o PostgreSQL, `WHERE apelido IS NULL` acha essas pessoas?

**Resolução.** Sim. O Oracle já guardou `NULL`. O problema aparece com os cadastros **novos**: se o programa continuar gravando `''`, eles ficam como texto vazio, e a consulta não os acha. Mude o programa junto.

## Provar que chegou

### 6. Zero erros
**Enunciado.** A importação não deu nenhum erro, e o destino usa MyISAM. Isso prova que não há órfãos?

**Resolução.** Não. Ele não confere. Procure com uma consulta, como no [capítulo 1](/disciplinas/banco-de-dados-if/a-chave-que-deixou-81-voos-de-fora).

### 7. Quantas linhas?
**Enunciado.** Alguém esqueceu a condição e juntou 1.500 passageiros com 4.000 reservas. Quantas linhas saem?

**Resolução.** 1.500 × 4.000 = **6.000.000**. A demora é o primeiro aviso.

### 8. Prova curta
**Enunciado.** Você só pode comparar três números entre a origem e o destino da tabela de rotas. Quais?

**Resolução.** Linhas, soma dos preços e preços vazios. O primeiro pega linha perdida, o segundo pega valor trocado, e o terceiro, o vazio que virou zero ou texto.

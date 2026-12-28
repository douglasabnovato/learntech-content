# Normalizar, e saber parar: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Quantos livros o autor tem?
No Rails, ferramenta de sites em Ruby, a opção `counter_cache` guarda no autor quantos livros ele tem, para não contar a cada visita. É uma repetição de propósito.

O guia avisa: numa tabela grande que já existe, os números precisam ser preenchidos antes de usar a opção, ou o resultado pode sair errado.

**O que fazer:** antes de guardar um total, escreva a consulta que confere se ele bate com a contagem.

**Fonte:** [Rails, contador guardado](https://guides.rubyonrails.org/association_basics.html)
## 2. O número que é quase certo
O MediaWiki guarda quantas edições cada pessoa fez. O manual conta que o número deve ser mais ou menos certo e lista motivos para ele falhar, como um programa de atualização que ninguém rodou.

Mesmo assim, ele é usado a sério, por exemplo, para dar novas permissões a uma conta.

**O que fazer:** ao guardar um total, decida quanto erro você aceita. Para mostrar no perfil, um pouco serve. Para cobrar, não.

**Fonte:** [MediaWiki, a tabela de usuários](https://www.mediawiki.org/wiki/Manual:User_table)
## 3. Dois telefones para a mesma escola
**Exemplo nosso:** uma secretaria tinha a planilha de matrículas com o telefone da escola em cada linha. Quando o número mudou, alguém trocou parte das linhas. Metade dos pais ligava para o número velho.

**O que fazer:** agrupe pela escola e conte os telefones diferentes. Onde houver mais de um, pergunte qual é o certo antes de separar as tabelas.

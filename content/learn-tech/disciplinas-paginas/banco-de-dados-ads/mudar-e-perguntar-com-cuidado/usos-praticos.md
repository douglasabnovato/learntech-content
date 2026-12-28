# Mudar e perguntar com cuidado: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A coluna nova, em três passos
O guia do Django avisa que criar um campo único e obrigatório numa tabela que já tem linhas dá erro. O caminho é dividir em três mudanças: criar aceitando vazio, preencher as linhas antigas e só então exigir.

Lá, o erro acontece porque todas as linhas antigas receberiam o mesmo valor, e ele deveria ser único. O caminho é parecido com o do nível dos cursos.

**O que fazer:** guarde os três passos em arquivos separados. Se o segundo falhar, o primeiro não precisa ser refeito.

**Fonte:** [Django, mudanças com campos únicos](https://docs.djangoproject.com/en/stable/howto/writing-migrations/)
## 2. Trocar o nome sem parar o sistema
O GitLab explica que trocar o nome de uma coluna do jeito direto exige parar o sistema, porque o programa pode continuar usando o nome antigo durante a mudança. Para não parar, a troca é feita em duas etapas, uma antes e outra depois de entrar no ar a versão nova.

**O que fazer:** antes de mudar um nome, procure todos os lugares que o usam: o programa, os relatórios e as planilhas que leem do banco.

**Fonte:** [GitLab, mudar o banco sem parar](https://docs.gitlab.com/development/database/avoiding_downtime_in_migrations/)
## 3. Mudar uma tabela enorme
O GitHub criou o gh-ost para alterar tabelas de MySQL com o sistema no ar. Ele monta uma tabela nova ao lado, chamada fantasma, e vai levando para ela as mudanças que chegam na original. Dá para pausar no meio.

**O que fazer:** antes de alterar uma tabela grande, meça quanto a mudança leva numa cópia do mesmo tamanho. Dez segundos no seu computador podem ser uma hora no banco de verdade.

**Fonte:** [GitHub, gh-ost](https://github.com/github/gh-ost)

# O que pode dar errado: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Comece pela dúvida que derruba tudo
O serviço britânico de registro de eleitores dependia de conversar com os sistemas de mais de 400 prefeituras. Se isso não fosse possível, o serviço não funcionaria. A equipe cuidou disso primeiro, ainda na fase de testar ideias.

**O que fazer:** escreva a frase “se isto não der certo, o resto não serve”. O que vier depois dela é a primeira coisa a testar.

**Fonte:** [Governo britânico, a fase alfa](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works)
## 2. Quanto erro cabe no trimestre
Equipes do Google combinam quanto um serviço pode falhar num trimestre. Enquanto sobra parte desse limite, dá para publicar novidades. A decisão deixa de ser uma queda de braço entre quem quer mudar e quem quer estabilidade.

**O que fazer:** combine antes quanto de falha é aceitável e o que acontece quando o limite acabar. No calor do problema, ninguém combina bem.

**Fonte:** [Google, aceitar o risco](https://sre.google/sre-book/embracing-risk/)
## 3. O aviso que ninguém recebeu
No caso do GitLab, em 2017, a rotina de cópia falhava e mandava um e-mail de aviso. O servidor de quem recebia recusava essas mensagens. A equipe só soube quando precisou dessas cópias, e a pasta estava vazia. Salvou-se com outra cópia, tirada umas 6 horas antes.

**O que fazer:** provoque uma falha de propósito e veja se o aviso chega a uma pessoa. Desconfie também do silêncio: peça um “deu certo” por semana.

**Fonte:** [GitLab, relato da falha de 31 de janeiro](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)

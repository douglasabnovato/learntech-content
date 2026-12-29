# Quem manda quando o chefe some: usos práticos

A fonte foi lida em 27/12/2026.

## 1. Quarenta e três segundos sem cabo, um dia de conserto
Em 21 de outubro de 2018, uma manutenção cortou por **43 segundos** a ligação entre um ponto da rede do GitHub e o seu centro de dados principal, na costa leste dos Estados Unidos. O programa que escolhe o banco principal, baseado no Raft, fez o combinado: a maioria que ainda se enxergava elegeu bancos na costa oeste.

Só que o lado antigo tinha gravações que ainda não haviam atravessado, e o novo juntou cerca de 40 minutos das suas. Cada lado tinha o que faltava ao outro. A equipe preferiu não perder dados e ficar devagar: foram **24 horas e 11 minutos** de serviço ruim. A eleição funcionou. O que faltava era decidir antes o que fazer com o atrasado.

**Fonte:** [GitHub, análise do incidente de 21 de outubro](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/), em inglês

## 2. O banco reserva que assumiu cedo demais
**Exemplo nosso.** A regra trocava de banco depois de 2 segundos de silêncio. Toda noite, a cópia de segurança deixava o principal lento por 3. Toda noite, havia uma troca. Passaram a espera para 15 segundos e a exigir a opinião de três vigias, e não de um.

## 3. Quem decide no feriado?
**Exemplo nosso.** O sistema caiu num feriado, e quatro pessoas podiam mandar religar. Cada uma esperou pela outra. A equipe escreveu uma lista em ordem: a primeira que responder em dez minutos decide, e avisa as outras. É a eleição, com gente.

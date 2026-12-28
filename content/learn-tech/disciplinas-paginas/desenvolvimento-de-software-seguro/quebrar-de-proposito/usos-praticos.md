# Quebrar de propósito: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Uma regra de uma linha
No trabalho de Wisconsin, a regra para saber se um programa passou era simples: se travou ou não voltou, falhou; senão, passou. O programa nem precisava responder algo que fizesse sentido.

**O que fazer:** comece por essa regra. Ela serve para qualquer função e não exige saber a resposta certa.

**Fonte:** [Universidade de Wisconsin, o projeto *fuzz*](https://pages.cs.wisc.edu/~bart/fuzz/)
## 2. Quando desfazer também demora
Em 2019, uma regra nova derrubou o serviço da Cloudflare. No relato, a empresa conta que voltar atrás exigia montar duas vezes o sistema de regras de proteção, e isso demorava demais.

**O que fazer:** teste a volta como quem testa a ida. Publique numa cópia, desfaça e marque os minutos.

**Fonte:** [Cloudflare, a queda de 2 de julho de 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)
## 3. A trava do portão
**Exemplo nosso:** o portão novo foi testado: abre, fecha, abre. Na primeira semana, alguém apertou o botão no meio do caminho, e ele parou meio aberto. Ninguém tinha testado essa ordem.

**O que fazer:** escreva os botões de uma tela sua e aperte-os fora de ordem, duas vezes seguidas e no meio da espera.

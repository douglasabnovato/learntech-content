# Seguir todos os caminhos ao mesmo tempo: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Vinte e sete minutos
Em 2 de julho de 2019, a Cloudflare publicou uma regra nova no filtro que protege sites. A expressão tinha o trecho `.*(?:.*=.*)`. Ela voltou atrás tantas vezes que ocupou os processadores no mundo todo, e o serviço caiu por 27 minutos.

A empresa mostrou a conta com uma versão curta, `.*.*=.*`. Para `x=x`, são 23 passos. Com vinte `x` depois do `=`, 555. Com vinte `x` e nenhum `=`, 4.067. Uma proteção contra gasto de processador tinha sido retirada por engano semanas antes. A solução anunciada foi trocar o motor por um que garante o tempo.

**Fonte:** [Cloudflare, detalhes da queda de 2 de julho de 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/), em inglês

## 2. O teste do "quase"
**Exemplo nosso.** Uma equipe tinha testes para textos certos e errados, e todos passavam num instante. Alguém incluiu um terceiro tipo: 30 letras certas e a última errada. Duas expressões do projeto não terminaram. Estavam ali havia três anos, à espera do texto.

## 3. A busca com hora para acabar
**Exemplo nosso.** Um painel deixava qualquer pessoa procurar nos registros com expressão regular. Às vezes a busca travava, e a página junto. Em vez de proibir expressões, trocaram a ferramenta por uma que anda com todos os caminhos juntos. Duas buscas antigas usavam `\1` e pararam de funcionar. Foram reescritas à mão.

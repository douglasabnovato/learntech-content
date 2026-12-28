# Combinar um segredo em voz alta: usos práticos

A fonte foi lida em 27/12/2026.

## 1. Como provar que o site é seu
A Let's Encrypt dá certificados sem ninguém olhar documentos. O programa do servidor pede um certificado, e a autoridade responde com um desafio: ponha este registro no DNS do domínio, ou este arquivo neste endereço do site.

Só quem manda no domínio consegue. A autoridade confere a partir de vários pontos da rede, para um impostor num caminho só não a enganar. Repare no que ficou provado: quem controla o **nome**. Se a loja é honesta, ninguém perguntou.

**Fonte:** [Let's Encrypt, como funciona](https://letsencrypt.org/how-it-works/), em inglês

## 2. A conferência desligada "só para testar"
**Exemplo nosso.** O programa não aceitava o certificado do servidor interno, e alguém desligou a conferência. Foi assim para a produção. A cifra continuou ligada, e qualquer um no meio serviria de servidor. O certo era ensinar ao programa qual autoridade da empresa aceitar.

## 3. Segunda-feira, site fora do ar
**Exemplo nosso.** O certificado venceu no domingo. O servidor estava bem, e nenhum navegador entrava. Hoje a renovação é automática, e um aviso chega quando faltam 15 dias, caso ela falhe.

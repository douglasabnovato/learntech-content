# A porta que ficou aberta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Fechado de nascença
No S3, da Amazon, um depósito de arquivos novo nasce sem acesso público. Quem administra ainda pode abri-lo. Há quatro travas contra isso, e a página recomenda ligar as quatro na conta.

**O que fazer:** antes de ligar, liste o que é público de propósito, como as imagens do site. Ligadas na conta inteira, as travas fecham isso também. Se algo precisa ficar aberto, ligue as travas em cada um dos outros depósitos, e não na conta.

**Fonte:** [AWS, bloqueio de acesso público do S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
## 2. Contas e chaves sem uso
O guia de acesso da Amazon recomenda credenciais temporárias, segunda confirmação de entrada e uma revisão regular, para tirar usuários, permissões e credenciais que ninguém usa.

**O que fazer:** marque uma data por mês para a revisão. Comece por quem saiu da equipe. Depois, veja as chaves que ninguém sabe para que servem.

**Fonte:** [AWS, boas práticas de acesso](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
## 3. A chave do portão
**Exemplo nosso:** o prédio trocou de zelador três vezes e nunca trocou a chave do portão. Ninguém sabe quantas cópias existem. Com um cartão por pessoa, bastaria apagar um.

**O que fazer:** dê a cada pessoa o acesso dela. Quando alguém sai, apaga-se um, e os outros nem percebem.

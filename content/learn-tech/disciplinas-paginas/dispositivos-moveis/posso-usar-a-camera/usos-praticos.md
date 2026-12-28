# Posso usar a câmera?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Só as fotos escolhidas
O Android tem um seletor de fotos pronto. Com ele, a pessoa dá ao app acesso só às imagens e aos vídeos que escolheu, e não à galeria inteira.

**O que fazer:** para trocar a foto do perfil, use o seletor. Não peça a galeria.

**Fonte:** [Android, seletor de fotos](https://developer.android.com/training/data-storage/shared/photopicker)
## 2. Perto já basta
O guia do Android diz que o app deve continuar funcionando quando a pessoa libera só a posição aproximada. Ela indica uma área de cerca de 3 quilômetros quadrados.

**O que fazer:** teste o app com a posição aproximada. Se algo parar, veja se aquilo precisa mesmo do ponto exato.

**Fonte:** [Android, permissão de localização](https://developer.android.com/training/location/permissions)
## 3. O papel do estacionamento
**Exemplo nosso:** o app do estacionamento lê o código do papel com a câmera. Quem nega a permissão fica preso, sem ter como pagar. A equipe pôs um campo para digitar o número, e ele serve também a quem está com o papel amassado.

**O que fazer:** para cada permissão, crie o caminho de quem diz “não”. Ele costuma ajudar mais gente do que se espera.

# Provar quem é sem mandar a senha: usos práticos

A fonte foi lida em 27/12/2026.

## 1. Cinco minutos de diferença, e ninguém entra
Muitas empresas usam o Kerberos para a entrada no Windows. Há um ajuste para a diferença máxima entre o relógio do computador e o do servidor. De fábrica, são **5 minutos**, e a Microsoft recomenda ficar assim.

O motivo é o deste capítulo: a hora dentro do pedido impede que alguém o grave e mande de novo. Com folga grande demais, a repetida passa. Com relógios desacertados, o pedido honesto é que parece velho. Antes de trocar a senha de quem "não consegue entrar", olhe o relógio.

**Fonte:** [Microsoft, diferença máxima entre relógios](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/maximum-tolerance-for-computer-clock-synchronization), em inglês

## 2. O botão escondido não protege
**Exemplo nosso.** Só a coordenação via o botão "mudar nota". Um aluno curioso descobriu o endereço que o botão chamava e mandou o pedido direto. Funcionou. Agora o servidor confere o papel da pessoa em cada pedido, e o botão some só por gentileza.

## 3. A credencial de quem saiu
**Exemplo nosso.** Uma pessoa deixou o projeto em março, e a credencial dela ainda abria o sistema em agosto. Não tinha validade, e ninguém sabia que existia. Todas passaram a valer por 90 dias, com uma lista de quem tem o quê, revista a cada mês.

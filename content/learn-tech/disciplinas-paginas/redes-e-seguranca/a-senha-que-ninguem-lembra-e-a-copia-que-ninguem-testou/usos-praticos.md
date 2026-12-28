# A senha e a cópia: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Saber se uma senha já vazou, sem contar qual é
Um site quer recusar senhas que já apareceram em vazamentos. Mandar a senha da pessoa para outro serviço conferir seria criar um vazamento novo.

O Have I Been Pwned resolve com um truque. O site calcula o resumo da senha e envia só os cinco primeiros caracteres dele. O serviço devolve o fim de todos os resumos que começam assim, com a contagem de cada um. A comparação acontece no próprio site. O serviço nunca fica sabendo qual senha era.

**Fonte:** [Have I Been Pwned, busca por parte do resumo, em inglês](https://haveibeenpwned.com/API/v3#SearchingPwnedPasswordsByRange)

## 2. Uma conferência que não abre os arquivos
O programa de cópia tem um comando "conferir", e ele diz que está tudo bem. Isso prova que a cópia volta?

Depende do que ele olhou. No restic, o comando `check` confere a organização da cópia. O manual avisa que ele não lê os arquivos guardados. Para isso, existe `--read-data`, que demora mais e pode gastar mais rede, ou uma opção que lê só uma parte. Mesmo assim, faça o teste do capítulo: recupere um arquivo e abra.

**Fonte:** [Manual do restic, conferir a cópia, em inglês](https://restic.readthedocs.io/en/stable/045_working_with_repos.html)

## 3. Quem saiu ainda entra
**Exemplo nosso.** Uma escola de música tem uma conta só na rede social, e a senha está num grupo de mensagens. Uma pessoa da equipe sai. Ninguém lembra de trocar.

A escola passou a usar um cofre compartilhado. Cada pessoa entra com a própria senha principal, e a da rede social é sorteada. Quando alguém sai, são dois passos: tirar o acesso ao cofre e trocar as senhas que a pessoa viu. O segundo é o que se esquece. Tirar o acesso não apaga o que já foi lido.

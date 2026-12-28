# O aparelho que o sistema não reconhece: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A placa sem adesivo, num Linux
Você ganhou um computador usado. A placa de rede não funciona, e não há marca nenhuma nela.

No Linux, o comando `lspci -nn` lista os aparelhos com o nome e o código do fabricante e do modelo. Com `-k`, ele mostra também qual driver cuida de cada um. Se a placa está na lista e não há driver ao lado, a peça foi vista, e falta o tradutor. O código serve para procurar, mesmo que o nome venha errado ou em branco.

**Fonte:** [Manual do lspci, em inglês](https://man7.org/linux/man-pages/man8/lspci.8.html)

## 2. A impressora que parou depois da atualização
Na terça, o computador se atualizou. Na quarta, a impressora imprime folhas com símbolos. Trocar o cartucho não muda nada.

A pergunta "o que mudou?" aponta o driver. A Microsoft orienta a voltar ao anterior quando o problema começou depois de uma atualização, e diz que isso costuma resolver. O caminho é o Gerenciador de Dispositivos, com uma conta de administrador. Anote a versão de antes e a de depois: se a atualização voltar, você já sabe o que fazer.

**Fonte:** [Microsoft, atualizar e reverter drivers, em inglês](https://support.microsoft.com/en-us/windows/update-drivers-through-device-manager-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6)

## 3. Trinta computadores iguais, um sem som
**Exemplo nosso.** Um laboratório tem trinta computadores do mesmo modelo. Em um, o som não funciona. A primeira ideia foi formatar.

Quem cuidava do laboratório abriu o Gerenciador de Dispositivos em dois: o mudo e o do lado. O código do aparelho era o mesmo. A versão do driver, não. Bastou instalar no mudo a versão do vizinho, reiniciar e testar o fone. O relatório de seis linhas ficou na pasta do laboratório e serviu em março, quando outros quatro ficaram mudos.

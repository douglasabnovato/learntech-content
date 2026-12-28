# O aparelho que o sistema não reconhece

Depois de reinstalar o sistema, o som sumiu. A placa de som está lá, inteira. Falta o **tradutor** entre ela e o sistema: o *driver*.

**Antes de começar:** o sistema operacional, como o Windows ou o Linux, é o programa que cuida das peças e atende aos pedidos dos outros programas. O papel dele está em [Um processador e vinte programas](/disciplinas/sistemas-operacionais-if/um-processador-e-vinte-programas).

## A ideia central: pergunte ao aparelho quem ele é
O sistema sabe pedir "toque este som". A placa só entende os comandos dela. O driver fica no meio e, em geral, quem o escreve é quem fez a placa.

Para achar o certo, não adianta "driver de som". O aparelho diz quem é, com um código:

`PCI\VEN_1234&DEV_ABCD&SUBSYS_00000000&REV_01`

| Pedaço | Quer dizer |
|---|---|
| `VEN_1234` | quem fabricou |
| `DEV_ABCD` | qual aparelho |
| `SUBSYS`, `REV` | a versão exata |

(Este código é inventado.)

## Exemplo completo: o som que sumiu
**1. Veja se o sistema enxerga.** No Gerenciador de Dispositivos do Windows, há algo com um sinal amarelo ou "dispositivo desconhecido"? Se nada aparece, o problema pode ser a peça ou o encaixe.

**2. Pegue o código.** Propriedades, Detalhes, "IDs de hardware".

**3. Tente o caminho seguro, nesta ordem:**
1. o próprio Windows Update;
2. o site da marca do **computador**, com o modelo exato;
3. o site de quem fez a **peça**, com o código em mãos.

**4. Antes de instalar,** crie um ponto de restauração e guarde o driver atual.

**5. Instale um só. Reinicie. Teste.**

**6. Piorou?** Em Propriedades, Driver, há "Reverter driver".

> **Fuja dos "atualizadores de driver".** Um programa desconhecido pede permissão total para trocar peças do sistema. Muitos trazem propaganda, e alguns, coisa pior. O caminho acima não precisa deles.

## O relatório que outra pessoa entende
"Desinstalei e instalei o driver, funcionou." Daqui a um ano, isso não ajuda ninguém. Um relatório útil cabe em seis linhas:

| Linha | Exemplo |
|---|---|
| O que acontecia | sem som desde a reinstalação |
| O que vi | "dispositivo de áudio" com sinal amarelo |
| O que fiz, em ordem | Windows Update; depois, driver do site da marca |
| Versões | antes: nenhuma; depois: 6.0.1 |
| Como testei | som pela caixa e pelo fone; reiniciei e testei de novo |
| Como desfazer | ponto de restauração "antes do som" |

**Cuidado com os relatórios automáticos.** Programas que listam as peças também listam nome do computador, da pessoa, números de série e endereços de rede. Leia antes de mandar a alguém ou publicar.

## Passo a passo
1. O sistema enxerga o aparelho?
2. Pegue o código.
3. Windows Update, marca do computador, marca da peça.
4. Ponto de restauração.
5. Um por vez, com teste.
6. Relatório de seis linhas.

## Para fazer hoje
Abra o Gerenciador de Dispositivos e ache o código da sua placa de vídeo. Só olhe, sem mudar nada.

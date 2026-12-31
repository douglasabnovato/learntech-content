# Um computador dentro do outro

O curso de informática quer que cada aluno instale um Linux, erre, estrague e comece de novo. Há seis computadores, e eles também são da secretaria. A saída é dar a cada aluno um computador **de mentira**, que mora num arquivo.

**Para quem é.** Primeira leitura, para quem vai instalar um sistema ou publicar um programa.

## A ideia central: até onde vai a separação
| | Processo | Contêiner | Máquina virtual |
|---|---|---|---|
| O que parece ter | memória própria | pastas, rede e programas próprios | um computador inteiro |
| Núcleo | o da máquina | o da máquina | **o seu** |
| Para começar | instantes | por volta de um segundo | o tempo de ligar um sistema |
| Pode ser outro sistema? | não | não: precisa do mesmo núcleo | sim |
| Quem está dentro derruba o núcleo que usa | atinge todos | atinge todos | atinge só aquela máquina virtual |
| O núcleo da máquina de verdade parou | atinge todos | atinge todos | atinge todos |

Quem cria as máquinas virtuais é o **hipervisor**.

| Tipo | Onde roda | Exemplo |
|---|---|---|
| 1 | direto no hardware | Hyper-V |
| 2 | como programa, dentro de um sistema | VirtualBox |

## Exemplo completo: quantos cabem?
O computador tem 8 GB, e 2 já são do sistema dele. Cada aluno precisa do seu programa, de 300 MB. Numa máquina virtual, cada um leva também um sistema de 700 MB.

```js
const livres = 8 * 1024 - 2 * 1024;
const cabem = (porAluno) => Math.floor(livres / porAluno);
console.log('máquinas virtuais:', cabem(700 + 300));
console.log('contêineres:', cabem(300));
```
```tela
máquinas virtuais: 6
contêineres: 20
```

Qual escolher? **Depende do que o aluno vai estragar.** Se é o programa, contêiner. Se é o próprio sistema (partições, usuários, inicialização), só a máquina virtual serve. Os números são do exemplo; meça os seus.

## O que é "um Linux"?
Linux é só o núcleo. A **distribuição** junta o núcleo, os comandos, o instalador de programas e a tela.

| Pergunta | O que ela decide |
|---|---|
| Por quanto tempo recebe correções? | se dá para instalar e esquecer |
| Programas novos ou muito testados? | novidade ou sossego |
| Roda bem em 4 GB? | a tela escolhida |
| Quem da equipe conhece? | quem vai ajudar às 22h |

De onde ele veio, em quatro datas: o Multics (1965) foi um projeto grande de sistema para muita gente ao mesmo tempo. Ken Thompson fez uma versão pequena (1969), que virou o Unix e foi reescrita em C (1973). Em 1991, Linus Torvalds, inspirado no Minix, um sistema feito para ensinar, publicou o Linux. Muitos comandos do terminal vêm dessa família. O padrão **POSIX** existe para que o código feito para um deles possa ser levado aos outros com pouca ou nenhuma mudança.

## Posso usar, mudar e vender?
Gratuito não é o mesmo que livre. O que vale é a **licença**.

| | Usar | Ver o código | Mudar e repassar | Obrigação principal |
|---|---|---|---|---|
| Fechado | como o contrato permitir | não | não | o contrato |
| Livre, permissiva (MIT, Apache) | sim | sim | sim | manter o aviso de autoria e o texto da licença; na Apache, avisar também o que foi mudado |
| Livre, recíproca (GPL) | sim | sim | sim | ao repassar, entregar o código sob a mesma licença |

O núcleo do Linux usa a GPL versão 2 ([regras do projeto](https://docs.kernel.org/process/license-rules.html)).

## Cuidado com o que se lê por aí
- **MIT e Apache também são licenças livres.** Há apostila que diz que elas não respeitam as quatro liberdades do software livre, definidas pela Free Software Foundation. O Debian tem as próprias regras, parecidas, e a [lista dele](https://www.debian.org/legal/licenses/) traz as duas entre as aceitas. A diferença delas para a GPL é a obrigação ao repassar, não a liberdade.
- **O tipo 1 não foi substituído pelo tipo 2.** Os dois existem, para usos diferentes: a Microsoft descreve o [Hyper-V](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/overview) como tipo 1.

## Passo a passo: o laboratório do aluno
1. O que ele vai estragar: o programa ou o sistema?
2. Crie a máquina, com disco e memória contados.
3. Instale e atualize.
4. Tire um **instantâneo** (*snapshot*): é o ponto de volta.
5. Deixe errar. Antes de voltar ao instantâneo, copie para fora o que quiser guardar: tudo o que veio depois dele se perde.
6. Instantâneo não é cópia de segurança: ele mora no mesmo disco.

## Para fazer hoje
- [ ] Li a licença de uma biblioteca que uso e escrevi, em uma linha, a que ela me obriga.

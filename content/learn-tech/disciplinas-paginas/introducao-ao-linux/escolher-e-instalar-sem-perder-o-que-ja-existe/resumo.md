# Escolher e instalar, sem perder o que já existe

"Qual é o melhor Linux?" é a pergunta que mais trava quem começa. Melhor é perguntar: por quanto tempo ele recebe correção? Quem me ajuda? E posso experimentar sem apagar nada? As três têm resposta, e a última é sim.

**Antes de começar:** de onde o Linux veio, em [DOS, UNIX e Linux](/disciplinas/dos-unix-e-linux/dos-unix-e-linux-tres-decisoes-antigas-que-voce-usa-hoje).

## A ideia central: o núcleo é um, os pacotes são muitos
**Linux** é o núcleo: fala com o aparelho e divide o processador. Sozinho, não tem tela nem programas. Uma **distribuição** junta o núcleo, os programas, um jeito de instalar e um jeito de corrigir. Ubuntu, Debian, Fedora e Mint são distribuições.

**Livre** quer dizer que se pode usar, estudar, mudar e passar adiante. Não quer dizer de graça: há quem venda suporte. E um programa grátis pode não ser livre.

## Como escolher
| Pergunta | Por que importa |
|---|---|
| Até quando recebe **correções de segurança**? | sistema sem correção é porta aberta |
| Quem usa perto de mim? | ajuda na hora vale mais que qualquer recurso |
| Meu aparelho funciona nela? | rede sem fio, som e impressora |
| Preciso do **mais novo** ou do **mais estável**? | quase nunca dá para ter os dois |

O Ubuntu mostra a troca com clareza. A cada dois anos sai uma versão **LTS**, com 5 anos de correções comuns. No meio, a cada seis meses, sai uma versão com só **9 meses**. Para trabalhar e estudar, LTS.

O número é a data: 26.04 é de abril de 2026.

## Famílias de Linux, além do Ubuntu

Duas distribuições podem ter a mesma tela e se comportar de jeitos diferentes. A tela se troca. O que marca a família é **como os programas chegam** e **em que ritmo**. As famílias mais comuns nascem do Debian (Ubuntu e Mint), do Fedora, do openSUSE e do Arch Linux. Os comandos de cada uma estão no [capítulo 2](/disciplinas/introducao-ao-linux/a-janela-e-o-terminal-lado-a-lado).

**Dois ritmos:**

- **por versão:** o sistema fica quase parado, recebe correções e, de tempos em tempos, sai uma versão nova. É assim no [openSUSE Leap](https://en.wikipedia.org/wiki/OpenSUSE), com uma por ano, e no Ubuntu;
- **contínuo** (*rolling release*): não há versão grande; as novidades [chegam o tempo todo](https://en.wikipedia.org/wiki/Rolling_release). É assim no Arch Linux e no openSUSE Tumbleweed.

O contínuo traz o mais novo, e pede atenção em cada atualização.

**Um caso brasileiro.** O [Kurumin](https://pt.wikipedia.org/wiki/Kurumin) foi feito por Carlos E. Morimoto para uso próprio e cresceu quando ele o anunciou. Era voltado ao público brasileiro, baseado no Knoppix. Foi encerrado em 2008. A lição serve para qualquer escolha: olhe quem mantém a distribuição e até quando ela recebe correções.

## Quatro jeitos de ter um Linux
| Jeito | O que muda no computador | Bom para |
|---|---|---|
| **pendrive de teste** | nada, se você só testar | ver se o som e a rede funcionam |
| **dentro do Windows** (WSL) | um recurso do Windows | aprender comandos |
| **máquina virtual** | um arquivo grande | errar à vontade |
| **instalar no disco** | muda as partições | usar todo dia |

O curso de 2012 usava o **Wubi**, que instalava o Ubuntu como um programa do Windows. Foi oficial até 2013. Se um tutorial mandar usá-lo, é velho.

## Exemplo completo: do arquivo ao teste
**1. Baixe a imagem,** um arquivo .iso, do site oficial.

**2. Confira se chegou inteira.** O site publica uma **soma**: um número calculado com todos os bytes. Mude um byte, e a soma muda toda. Um ensaio, com um arquivo de mentira:

```bash
printf 'sistema inteiro' > imagem.iso
sha256sum imagem.iso > SOMAS.txt
sha256sum -c SOMAS.txt
```

```tela
imagem.iso: OK
```

Agora, um arquivo que chegou com um defeito:

```bash
printf 'sistema inteirO' > imagem.iso
sha256sum -c SOMAS.txt 2>/dev/null
```

```tela
imagem.iso: FAILED
```

Na vida real, o arquivo de somas vem do **site**, e não do seu computador. (A mensagem muda com o idioma.) A soma diz que o arquivo é igual ao anunciado. Quem garante que o **anúncio** é verdadeiro é a assinatura, que algumas distribuições também publicam.

A [demonstração](/laboratorio/escolher-e-instalar-sem-perder-o-que-ja-existe) mostra quando a soma ajuda e quando ela engana.

**3. Grave no pendrive,** com um programa próprio. Copiar o arquivo não funciona. E a gravação **apaga o pendrive**.

**4. Ligue por ele,** escolhendo o pendrive no menu de início. Escolha **experimentar**.

**5. Teste** rede, som, câmera, tela, suspender e acordar. Dez minutos aqui valem um dia depois.

## Instalar ao lado do Windows
Antes de tocar no disco:

1. **Cópia dos arquivos em outro aparelho.** E abra um deles lá, para ver se veio mesmo.
2. **O disco está cifrado?** Muitos notebooks já vêm com o BitLocker, ou a "criptografia do dispositivo", ligado, e a pessoa não sabe. Nesta ordem:
   - **guarde a chave de recuperação fora do computador**, no papel ou em outro aparelho. Mexer nas partições ou no início pode fazer o Windows pedi-la;
   - só então **desligue** a cifra, e espere terminar. Leva tempo;
   - com ela ligada, o instalador do Ubuntu não consegue ficar ao lado.
3. **Espaço.** O Ubuntu pede ao menos 25 GB. Encolha a partição do Windows **pelo próprio Windows**, no Gerenciamento de Disco.
4. **Desligue de verdade.** A Inicialização rápida do Windows deixa o disco "em uso". Desative-a, e use Desligar.
5. **O modo de início.** Máquinas atuais usam UEFI. Os dois sistemas têm de estar no **mesmo** modo. Se o Windows está em UEFI, inicie o pendrive em UEFI também.
6. **Tomada.** Nunca só na bateria.

**Tem outro disco?** Instale nele, e deixe o do Windows em paz. É a saída mais tranquila, e não pede encolher nada.

No instalador, leia a tela **duas vezes**:

- **instalar ao lado:** divide o disco, e um menu pergunta qual abrir;
- **apagar o disco:** é a mais fácil, e leva **tudo** embora, com o Windows junto;
- **manual:** para quem já sabe o que é cada partição.

Dois discos? Confira o **tamanho** e o nome de cada um. É assim que se apaga o errado.

## Conta comum e administrador
O **root** pode tudo. No Ubuntu você usa uma conta comum e pede o poder por um comando, com `sudo`. Isso limita o estrago de um erro. Quem pode ler, mudar e executar cada arquivo está em [Quem pode o quê](/disciplinas/sistemas-operacionais-if/quem-pode-o-que).

**"Linux não pega vírus"** é exagero. Programas maliciosos para Linux existem, e o golpe que chega por e-mail não depende do sistema. A permissão protege o sistema, mas os **seus** arquivos podem ser lidos e apagados por um programa que você mesmo abriu. O que protege é instalar do lugar certo, atualizar e ter cópia.

## Passo a passo
1. Para que vou usar? Que programas não posso perder?
2. Eles existem no Linux, ou no navegador?
3. LTS, de uma distribuição que alguém perto usa.
4. Baixar, conferir a soma, gravar.
5. Testar pelo pendrive.
6. Cópia dos arquivos. Só então instalar.
7. Primeiro ato: atualizar.

## Para fazer hoje
Descubra até quando o sistema do seu computador recebe correções.

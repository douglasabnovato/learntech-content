# Um computador dentro do outro: exercícios resolvidos

O cenário são os seis computadores da associação, usados pelo curso de informática e pela secretaria.

## Escolher o jeito

### 1. Windows num servidor Linux
**Enunciado.** É preciso testar um programa de Windows num servidor Linux, sem trocar o servidor. Contêiner ou máquina virtual?

**Resolução.** O contêiner usa o núcleo da máquina, que é Linux. O programa espera o do Windows.

**Resposta:** **máquina virtual, porque o núcleo é outro**.

### 2. Outra distribuição
**Enunciado.** Um contêiner foi feito com Ubuntu, e a máquina roda outra distribuição de Linux. Ele costuma funcionar?

**Resolução.** As duas têm núcleo Linux. Os comandos e as bibliotecas do Ubuntu vão dentro do contêiner.

**Resposta:** **em geral, sim: o que ele usa de fora é só o núcleo**.

### 3. Quatro virtuais
**Enunciado.** A máquina tem 8 GB, e 2 são do sistema dela. Cabem quatro máquinas virtuais de 1,5 GB?

**Resolução.** 8 − 2 = 6 GB livres. 4 × 1,5 = 6 GB.

**Resposta:** **cabem justas, sem folga: qualquer pico leva à troca com o disco**.

## Até onde vai o estrago

### 4. Apagou a pasta do sistema
**Enunciado.** Um aluno apagou a pasta `/etc` dentro da máquina virtual dele. A secretaria, que usa a máquina de verdade, sente alguma coisa?

**Resolução.** A pasta apagada fica no disco de mentira, que é um arquivo da máquina virtual.

**Resposta:** **não: o estrago ficou dentro da máquina virtual**.

### 5. Está em contêiner, está seguro?
**Enunciado.** Um colega diz: “instalei em contêiner, então está seguro”. O que falta nessa frase?

**Resolução.** O núcleo é o mesmo da máquina. E o contêiner alcança o que você deu a ele: pastas, rede, senhas.

**Resposta:** **está separado, mas não blindado: cuide do núcleo e do que foi compartilhado**.

### 6. Copiar a máquina
**Enunciado.** O professor quer levar para outro computador uma máquina virtual já pronta, com disco de 40 GB. Dá para copiá-la como arquivo?

**Resolução.** O disco dela é um arquivo da máquina que a hospeda. Se ela estiver ligada, ele muda durante a cópia.

**Resposta:** **sim, com a máquina virtual desligada**.

## Ler a licença

### 7. Grátis e fechado
**Enunciado.** Um programa é gratuito, mas o site não oferece o código. Ele é software livre?

**Resolução.** Gratuito fala do preço. Livre fala do direito de usar, estudar, mudar e repassar.

**Resposta:** **não: ele é gratuito, mas é fechado**.

### 8. Biblioteca com licença MIT
**Enunciado.** Um sistema fechado usa uma biblioteca com licença MIT. A empresa pode vendê-lo? O que precisa manter?

**Resolução.** A MIT é permissiva: deixa usar em sistema fechado e vender. Ela só pede que dois avisos acompanhem as cópias.

**Resposta:** **pode, desde que mantenha o aviso de autoria e o texto da licença da biblioteca**.

### 9. Mudou e não repassou
**Enunciado.** A associação mudou um programa com licença GPL e só o usa ali dentro. Ela precisa publicar o código mudado?

**Resolução.** A obrigação da GPL aparece quando se repassa o programa a outros.

**Resposta:** **não, enquanto não repassar**. Com a AGPL é diferente: quem usa pela rede a versão mudada tem direito ao código.

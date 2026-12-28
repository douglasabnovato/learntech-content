# A primeira tela: exercícios resolvidos

A tela é uma conta sobre o estado: muda o estado, e ela se refaz.

## O que guardar

### 1. Lista e total
**Enunciado.** O estado guarda a lista dos pássaros vistos e também o total. Qual é o risco?

**Resolução.** São duas anotações do mesmo fato. Um dia, alguém muda uma e esquece a outra.

**Resposta:** **os dois podem discordar**. Guarde só a lista: o total é o tamanho dela.

### 2. O filtro dos tucanos
**Enunciado.** A pessoa liga o filtro “só tucanos”. O filtro é estado? E a lista filtrada?

**Resolução.** O filtro foi uma escolha dela, e nada mais no programa diz qual foi.

**Resposta:** **o filtro é estado; a lista filtrada, não**. Ela se calcula com a lista e o filtro.

### 3. Duas telas, uma contagem
**Enunciado.** A contagem aparece na tela inicial e precisa aparecer também no mapa. Você copia o estado para a outra tela?

**Resolução.** Cópias se desencontram. As duas telas precisam da mesma coisa.

**Resposta:** **não copie: suba o estado** para um lugar acima das duas, e as duas leem de lá.

## As ações

### 4. Errei sem ter nada
**Enunciado.** A lista de vistos está vazia, e a pessoa toca em “errei”. A ação tira o último com `slice(0, -1)`. O que acontece?

**Resolução.** Tirar o último de uma lista vazia devolve outra lista vazia.

**Resposta:** **nada muda, e não há erro**. É o resultado certo.

### 5. Ação desconhecida
**Enunciado.** Chega uma ação com o nome escrito errado, “vii”. É melhor devolver o mesmo estado ou dar erro?

**Resolução.** Devolver o mesmo estado esconde o engano: o botão parece morto, e ninguém sabe por quê.

**Resposta:** **dar erro**. Ele aparece no primeiro teste, com o nome errado escrito.

### 6. Conserte o push
**Enunciado.** Este código não atualiza a tela: `estado.vistos.push(ave); return estado;`. O que mudar?

**Resolução.** O `push` mexe na lista antiga e devolve o mesmo objeto. Para o React, nada mudou.

**Resposta:** **devolva um estado novo**: `return { vistos: [...estado.vistos, ave] };`.

## A pessoa do outro lado

### 7. Zerar com cuidado
**Enunciado.** A Iara pediu um botão “zerar”. No código é fácil: volta ao estado inicial. O que falta pensar?

**Resolução.** O dedo escorrega, e a manhã inteira some num toque.

**Resposta:** **pedir confirmação ou oferecer “desfazer”**. O cuidado é da tela, e não da conta.

### 8. A lixeira muda
**Enunciado.** Um botão tem só o desenho de uma lixeira. O que ouve quem usa leitor de tela?

**Resolução.** O leitor fala o que tem nome. O desenho não tem.

**Resposta:** **algo como “botão”, sem dizer para quê**. Ponha um `accessibilityLabel`, como “apagar a última anotação”.

### 9. A tela vazia
**Enunciado.** No primeiro uso, a lista não tem nenhum pássaro. O que a tela deve mostrar?

**Resolução.** Uma tela em branco parece defeito. Quem chega precisa saber o que fazer.

**Resposta:** **o próximo passo**: “Nenhum pássaro ainda. Toque no que você viu.”

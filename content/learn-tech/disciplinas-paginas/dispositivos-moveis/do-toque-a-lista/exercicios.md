# Do toque à lista: exercícios resolvidos

Desenhar só o que está à vista, empilhar telas e pedir pouco no formulário.

## A janela da lista

### 1. No topo
**Enunciado.** As linhas têm 64 de altura, e a tela, 640. No topo da lista, quantas linhas são desenhadas com folga de 3?

**Resolução.** Cabem 640 ÷ 64 = 10. A folga só existe para baixo, porque não há nada acima.

**Resposta:** **13 linhas**: as 10 à vista e as 3 de baixo.

### 2. Rolou 6.430
**Enunciado.** Com linhas de 64 e tela de 640, a lista rolou 6.430. Quantas linhas aparecem, sem contar a folga?

**Resolução.** 6.430 ÷ 64 dá 100 e sobra um pedaço. A linha de cima está cortada, e a de baixo também.

**Resposta:** **11 linhas**, e não 10. São duas cortadas e nove inteiras.

### 3. Alturas diferentes
**Enunciado.** Algumas anotações têm uma linha de texto, e outras, cinco. A divisão pela altura ainda serve?

**Resolução.** A conta supõe que todas as linhas têm a mesma altura.

**Resposta:** **não serve**. É preciso medir cada uma. A `FlatList` faz isso quando você não passa o `getItemLayout`.

## Chaves e telas

### 4. A posição como chave
**Enunciado.** Usar a posição do item como chave é sempre um erro?

**Resolução.** O defeito aparece quando algo entra, sai ou troca de lugar: a marca passa para outro item.

**Resposta:** **numa lista que nunca muda, não dá defeito**. Como as listas costumam mudar, use um código do próprio item.

### 5. Depois de salvar
**Enunciado.** A pilha de telas é lista, detalhe, edição. A pessoa salva. Para que tela ela volta?

**Resolução.** Ela acabou de mudar um dado e quer ver se ficou certo.

**Resposta:** **para o detalhe, com o dado novo**. Ir direto para a lista esconde o que ela fez.

### 6. A Iara saiu do app
**Enunciado.** A Iara abre uma anotação, aperta “voltar” e sai do aplicativo. O que o programa fez de errado?

**Resolução.** O “voltar” tira a tela de cima. Se não havia nada embaixo, o app fecha.

**Resposta:** **trocou a tela em vez de empilhar**. A lista precisava continuar embaixo do detalhe.

## O formulário

### 7. Dois pássaros e meio
**Enunciado.** O campo de quantidade recebe “2.5”. O que o app deve responder?

**Resolução.** Só valem números inteiros, e a mensagem precisa ajudar.

**Resposta:** **recusar, com um exemplo**: “use só números, como 3”. E sem apagar o que a pessoa digitou.

### 8. Sete campos
**Enunciado.** O formulário pede data, hora, lugar, espécie, quantidade, clima e observação. O que cortar?

**Resolução.** Veja o que o aparelho já sabe e o que vale para a saída inteira.

**Resposta:** **data e hora saem do aparelho; lugar e clima se dizem uma vez por saída**. Ficam espécie, quantidade e a observação, opcional.

### 9. O app já conferiu
**Enunciado.** O app confere todos os campos antes de enviar. O servidor pode confiar e gravar direto?

**Resolução.** O pedido pode vir de outro programa, ou de uma versão antiga do app.

**Resposta:** **não pode: ele confere tudo de novo**. A conferência da tela serve para ajudar a pessoa.

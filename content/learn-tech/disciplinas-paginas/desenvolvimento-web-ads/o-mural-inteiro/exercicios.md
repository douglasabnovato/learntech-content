# O mural inteiro: exercícios resolvidos

Hora de juntar as peças, tirar a senha do código e conferir antes de pôr no ar. O PHP desta página não foi executado por nós.

## As pastas

### 1. O arquivo à vista
**Enunciado.** O arquivo com a senha do banco está na pasta publicada. O PHP executa e não mostra nada. Então, qual é o risco?

**Resolução.** No dia em que o PHP falhar, o servidor pode entregar o arquivo como texto.

**Resposta:** **esse dia**. Fora da pasta publicada, ele não existe.

### 2. Noventa dias
**Enunciado.** Entrou a regra “aviso com mais de 90 dias some”. A página e a api usam a mesma função, `procurar`. Onde a regra entra?

**Resolução.** Se ela entrar na página, a api continuará mostrando os antigos.

**Resposta:** **dentro de `procurar`**. As duas saídas mudam juntas.

### 3. O caminho na tela
**Enunciado.** O mural caiu, e a tela mostra o caminho das pastas do servidor. O que mudar na configuração do PHP?

**Resolução.** O detalhe ajuda você e ajuda também um estranho. Ele tem de ir para outro lugar.

**Resposta:** **`display_errors=0` e `log_errors=1`**: a pessoa lê uma frase, e o detalhe vai para o registro.

## Depois de publicar

### 4. Três mil falsos
**Enunciado.** Alguém gravou 3 mil avisos falsos no mural numa noite. O que fazer?

**Resolução.** Pense em três momentos: na entrada, antes de mostrar e na limpeza.

**Resposta:** **limite por endereço de rede (IP), aprovação antes de aparecer e um jeito de apagar em lote**. Num mural pequeno, comece pela aprovação: ela não impede o envio, mas nada falso aparece.

### 5. Apagar sem conta
**Enunciado.** A pessoa quer apagar o próprio aviso, e o mural não tem conta para visitantes. Como?

**Resolução.** Só quem gravou pode ter algo que os outros não têm.

**Resposta:** **ao gravar, dê um link com um código longo e sorteado**. Ele abre uma página, e o botão dela apaga, com POST. No banco, guarde só o resumo do código: uma cópia do banco não apaga avisos.

### 6. Por quanto tempo?
**Enunciado.** Um aviso foi devolvido ao dono. Por quanto tempo o mural deve guardá-lo?

**Resolução.** Menos dado guardado é menos dado perdido. Mas alguém pode precisar conferir.

**Resposta:** **combine um prazo com a associação**, por exemplo 90 dias, e depois apague.

## As decisões

### 7. Tudo em JavaScript
**Enunciado.** Trocar o mural, que é uma lista e um formulário, por um site só com JavaScript melhora?

**Resolução.** Ele demoraria mais a abrir e pararia se o JavaScript falhasse.

**Resposta:** **para uma lista e um formulário, piora**. Vale quando a tela muda o tempo todo, como num editor.

### 8. Quebrei algo?
**Enunciado.** Você mudou a função `procurar`. Como saber se nada quebrou?

**Resolução.** Um teste grava dois avisos num banco em memória, procura e compara.

**Resposta:** **rode o teste antes de cada publicação**. Ele leva segundos e não toca no banco de verdade.

### 9. A primeira semana
**Enunciado.** O mural entrou no ar. O que vale medir na primeira semana?

**Resolução.** O mural existe para devolver objetos. Número de visitas não diz se ele serve.

**Resposta:** **quantos objetos voltaram ao dono**, e não quantas visitas houve.

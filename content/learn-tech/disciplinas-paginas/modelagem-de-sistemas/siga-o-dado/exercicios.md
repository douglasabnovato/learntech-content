# Siga o dado: exercícios resolvidos

Os casos de uso são os da tabela do resumo.

## Ler a tabela

### 1. O pagamento tem número?
**Enunciado.** O caso "pagar" cria algum identificador, na tabela do resumo?

**Resolução.** Não. O pagamento é parte do aluguel. Se puder haver pagamento em partes, ele ganha o seu.

### 2. De onde vêm as horas?
**Enunciado.** O dado `horas` sai em "devolver". Em que caso ele entra?

**Resolução.** Não entra: é calculada de `hora_saida` e `hora_volta`.

## Os buracos

### 3. O tamanho no histórico
**Enunciado.** O histórico passou a mostrar o tamanho da bicicleta. O que falta na tabela?

**Resolução.** Falta pedir `tamanho` no caso "cadastrar bicicleta".

### 4. Avisar atraso
**Enunciado.** Criaram o caso "avisar atraso", que mostra nome e telefone. Que achado some da lista?

**Resolução.** O do `telefone`: agora há um caso que o usa.

## Que ligação entra?

### 5. Cliente usa bicicleta
**Enunciado.** A ligação "Cliente usa Bicicleta" deve entrar no desenho de classes?

**Resolução.** Não. Ela se deduz do Aluguel, que já liga os dois.

### 6. A preferida
**Enunciado.** E a ligação "bicicleta preferida do cliente", deve entrar no desenho?

**Resolução.** Essa sim. Não se deduz: é outra informação, dita por ele.

## O que a conta alcança

### 7. A idade média
**Enunciado.** O sistema mostra a idade média dos clientes, e a tabela pede só nome e telefone. O que dizer?

**Resolução.** Sai do nada. Ou se pede a data de nascimento, com motivo, ou se tira a conta.

### 8. Tudo fechado
**Enunciado.** Todos os buracos foram fechados. O modelo está certo?

**Resolução.** Está **completo** para esses casos. Se falta um caso, a conta não tem como saber.

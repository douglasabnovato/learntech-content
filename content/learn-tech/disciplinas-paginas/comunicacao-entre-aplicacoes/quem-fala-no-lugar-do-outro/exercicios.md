# Quem fala no lugar do outro: exercícios resolvidos

De que lado está o intermediário, o que ele pode guardar e em quem o servidor acredita.

## De que lado?

### 1. O filtro da escola
**Enunciado.** A escola põe um intermediário para filtrar o que os alunos acessam. É um proxy ou um proxy reverso?

**Resolução.** Pergunte quem escolheu usá-lo. Foi a rede de quem pede, e ele fala pelos alunos.

**Resposta:** **proxy**, do lado de quem pede.

### 2. Um endereço, cinco servidores
**Enunciado.** Um único endereço recebe os pedidos e os reparte entre cinco servidores. Que tipo de intermediário é?

**Resolução.** Quem o pôs ali foi o dono dos servidores. Quem pede nem sabe que são cinco.

**Resposta:** **proxy reverso**, do lado de quem responde.

## O que guardar

### 3. O prazo de 20 segundos
**Enunciado.** O intermediário guarda a página por 20 segundos, contados de cada ida ao servidor. Chegam pedidos dela aos 0, 30 e 61 segundos. Quantos vão ao servidor?

**Resolução.** Aos 0, não há nada guardado. O prazo acaba aos 20, e o segundo pedido vem aos 30. Guardou até os 50, e o terceiro vem aos 61.

**Resposta:** **os três** vão ao servidor. Com prazo de 60, seriam dois.

### 4. A página de reservas
**Enunciado.** A página de reservas mostra os dados da pessoa que entrou. Que instrução a resposta leva para que ninguém a guarde, nem o navegador?

**Resolução.** A instrução `private` ainda deixaria o navegador guardar. Aqui se quer o mais fechado: ninguém guarda.

**Resposta:** **`Cache-Control: no-store`**. E teste com duas contas.

## Em quem acreditar

### 5. Cinco mil visitas
**Enunciado.** O registro do servidor mostra 5.000 visitas vindas do mesmo endereço. É um ataque?

**Resolução.** Atrás de um intermediário, todos chegam com o endereço dele. Veja se é esse.

**Resposta:** **pode ser só o seu proxy**. Procure o endereço verdadeiro no cabeçalho que ele escreve.

### 6. O cabeçalho falso
**Enunciado.** Um visitante manda `X-Forwarded-For: 10.0.0.1` para parecer que vem de dentro. O que o impede?

**Resolução.** Quem escreve o cabeçalho deve ser o seu proxy, e não o visitante. E ninguém pode chegar ao servidor sem passar por ele.

**Resposta:** **o proxy apaga o que veio de fora e escreve o que viu**. O servidor só aceita ligações do proxy.

## Barrar ou avisar

### 7. O caixa da pousada
**Enunciado.** Para proteger o caixa da pousada, é melhor começar por detecção, que avisa, ou por prevenção, que corta?

**Resolução.** No começo, as regras erram muito. Um aviso errado gasta tempo. Um corte errado interrompe a venda.

**Resposta:** **comece pela detecção**. Ajuste as regras e só então deixe cortar.

### 8. Menos alarme falso
**Enunciado.** Em 100 mil ligações, 10 são ataque. O detector pega 99% dos ataques e agora acusa só 0,1% das boas. Que chance tem um aviso de ser ataque?

**Resolução.** Certos: 10 × 0,99 = 9,9. Falsos: 99.990 × 0,001 ≈ 100. Divida: 9,9 ÷ 109,9.

**Resposta:** **cerca de 9%**. Com 1% de erro, era 1%. Ainda é preciso olhar cada aviso.

### 9. Lenta na terça
**Enunciado.** A rede ficou lenta na terça-feira. Das cinco áreas da gerência, quais duas ajudam primeiro?

**Resolução.** Uma mostra onde encheu. A outra mostra o que mudou desde a segunda.

**Resposta:** **desempenho e configuração**, nessa ordem ou juntas.

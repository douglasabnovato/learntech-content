# Quando a planilha não abre: exercícios resolvidos

Trabalho, prazo e máquinas: os exercícios usam os números de Serra Clara, com 80 mil casas e 60 caracteres por leitura.

## É grande mesmo?

### 1. O arquivo que não abre
**Enunciado.** Um arquivo de 2 milhões de linhas não abre na planilha. Isso já faz dele Big Data?

**Resolução.** A folha tem um teto de 1.048.576 linhas, e o arquivo passou dele. Isso fala da ferramenta, e não do dado. Um programa que lê linha por linha, ou um banco de dados, faz o trabalho numa máquina comum.

**Resposta:** **não**. O arquivo passou do teto da folha, e basta trocar de ferramenta.

### 2. Cinquenta minutos, para amanhã
**Enunciado.** Um trabalho leva 50 minutos numa máquina, e o prazo é amanhã cedo. Vale a pena dividir entre várias?

**Resolução.** Compare o tempo com o prazo. Ele termina hoje, com horas de sobra. Várias máquinas trariam mais peças para cuidar.

**Resposta:** **não vale dividir**. Uma máquina cumpre o prazo, e ninguém ganharia com a pressa.

### 3. Guardar tudo, por via das dúvidas
**Enunciado.** Alguém propõe: "Vamos guardar tudo, um dia serve". Que perguntas fazer antes de aceitar?

**Resolução.** Dado guardado ocupa disco todo mês e, se falar de pessoas, obriga a cuidar dele. A conta completa está em [Quanto custa e quem cuida](/disciplinas/big-data-em-python/quanto-custa-e-quem-cuida).

**Resposta:** **quem paga, quem cuida e o que acontece se vazar**. E, ainda antes, que decisão sairia daquilo.

## Fazer a conta

### 4. De hora em hora
**Enunciado.** Se cada medidor mandasse uma leitura por hora, e não quatro, quantas linhas haveria por dia?

**Resolução.** São 24 leituras por casa. 80.000 × 24 = 1.920.000. Com quatro por hora, eram 7.680.000.

**Resposta:** **1.920.000 linhas**, um quarto do que há com quatro leituras por hora.

### 5. A câmera que grava sempre
**Enunciado.** Uma câmera grava 2 GB por hora. Quanto ela produz em 30 dias, e como isso se compara a um ano de leituras?

**Resolução.** 2 × 24 × 30 = 1.440 GB. Um ano de leituras de Serra Clara ocupa 168 GB, e 1.440 ÷ 168 dá um pouco mais de 8.

**Resposta:** **1.440 GB em 30 dias**. Uma câmera só ocupa mais que oito anos de leituras.

### 6. Duas colunas de vinte
**Enunciado.** O arquivo tem 20 colunas de tamanhos parecidos, e a pergunta usa 2. O que fazer antes de pensar em mais máquinas?

**Resolução.** Leia só o que serve. Se o formato deixar pular as outras colunas, lê-se 2 ÷ 20 do arquivo.

**Resposta:** **ler só as duas colunas**, o que dá um décimo do trabalho.

## Os quatro Vs

### 7. Pressa com poucos dados
**Enunciado.** Dê um exemplo de velocidade sem volume: poucos dados, e uma resposta que não pode esperar.

**Resolução.** Procure um lugar em que o dado é pequeno e o atraso custa caro. No alarme de um hospital, são poucos números por paciente, e segundos fazem diferença.

**Resposta:** **o alarme de um hospital**: cabe em qualquer máquina, e tem de responder já.

### 8. Muito dado, nenhuma pressa
**Enunciado.** Agora o contrário: dê um exemplo de volume sem velocidade, com muito dado e prazo folgado.

**Resolução.** Pense num acervo que já parou de crescer depressa e que se consulta de vez em quando.

**Resposta:** **o arquivo de fotos antigas de um jornal**: é enorme, e ninguém tem pressa.

### 9. A rua que marca zero
**Enunciado.** Metade dos medidores de uma rua marca zero há um mês. Qual dos quatro Vs está em jogo?

**Resolução.** O dado chegou, coube e veio no formato certo. A dúvida é se ele diz a verdade: a rua pode estar vazia, ou os medidores podem ter parado.

**Resposta:** **a veracidade**. O número sozinho não diz qual das duas coisas aconteceu.

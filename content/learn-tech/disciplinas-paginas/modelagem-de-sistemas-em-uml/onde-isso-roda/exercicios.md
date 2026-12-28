# Onde isso roda?: exercícios resolvidos

O sistema tem cinco nós: celular, balcão, servidor, banco e um serviço de mensagens de outra empresa. O balcão fica na sede da horta.

## Ler o desenho

### 1. Nó ou artefato?
**Enunciado.** Diga se é nó ou artefato: o navegador, o arquivo `pagina.zip` e o tablet do balcão.

**Resolução.** Nó é onde algo roda. Artefato é o arquivo que se copia para lá.

**Resposta:** **o navegador é nó, `pagina.zip` é artefato, e o tablet é nó**. O navegador conta como nó porque roda a página.

### 2. No mesmo cubo
**Enunciado.** O banco e o servidor estão na mesma máquina alugada. Isso é um erro? O que muda no plano para o dia da queda?

**Resolução.** É mais barato e tem um caminho a menos. Mas uma queda leva os dois.

**Resposta:** **não é erro, mas os dois caem juntos**. A cópia de segurança precisa ficar em outra máquina.

### 3. O atalho
**Enunciado.** Para “ficar mais rápido”, alguém ligou o celular do sócio direto ao banco. O limite de 3 pacotes é conferido no servidor. O que se perde?

**Resolução.** O pedido deixa de passar por quem confere. E a senha do banco vai parar em cada celular.

**Resposta:** **perdem-se as regras, e a senha do banco fica exposta**. A linha que não existe no desenho também é uma decisão.

## Fazer a conta

### 4. Três em fila
**Enunciado.** Uma tarefa passa por três nós. Cada um funciona 99% do tempo, e um falha sem relação com o outro. Quanto do tempo a tarefa funciona? E quantas horas para em 30 dias?

**Resolução.** 0,99 × 0,99 × 0,99 ≈ 0,970. Trinta dias têm 720 horas, e 3% disso é pouco mais de 21.

**Resposta:** **cerca de 97% do tempo; para umas 21 horas em 30 dias**. Um nó sozinho pararia 7,2 horas.

### 5. Dois servidores
**Enunciado.** Agora há dois servidores iguais, e basta um funcionar. Cada um funciona 99% do tempo, e um falha sem relação com o outro. O balcão e o banco continuam sozinhos, com 99% cada. Quanto a tarefa funciona?

**Resolução.** O par só para se os dois pararem: 1 − 0,01 × 0,01 = 0,9999. A tarefa: 0,99 × 0,9999 × 0,99 ≈ 0,980.

**Resposta:** **o par funciona 99,99% do tempo, e a tarefa, cerca de 98%**. O banco e o balcão seguram o resultado.

### 6. Quem dobrar depois?
**Enunciado.** Já há dois servidores, que juntos funcionam 99,99% do tempo. O banco e o balcão têm 99% cada. A horta pode dobrar mais uma parte. Com dois bancos, a tarefa fica perto de quanto?

**Resolução.** Troque o 0,99 do banco por 0,9999: 0,99 × 0,9999 × 0,9999 ≈ 0,990.

**Resposta:** **perto de 99%: agora quem limita é o balcão**. Dois bancos também pedem cuidado: um precisa saber o que o outro gravou.

## Preparar o sábado

### 7. Mensagens fora do ar
**Enunciado.** No sábado, o serviço de mensagens da outra empresa caiu. O empréstimo no balcão deve parar por causa disso?

**Resolução.** Emprestar passa por balcão, servidor e banco. O aviso não está nesse caminho.

**Resposta:** **não: o aviso pode esperar numa fila**. Se o empréstimo parar, o programa está esperando uma resposta de que não precisa.

### 8. O que o teste não tinha
**Enunciado.** O desenho do ambiente de teste não tem o nó “mensagens”. O que pode dar errado no dia da entrega, e como evitar?

**Resolução.** A primeira mensagem de verdade seria também o primeiro teste dela.

**Resposta:** **o envio nunca foi testado: ponha uma peça falsa no teste**. E faça um envio real, para um número seu, antes do dia.

### 9. A cópia da manhã
**Enunciado.** A cópia do balcão da sede é das 8h. Às 10h, numa feira do outro lado da cidade, outra atendente inscreve um sócio. A internet da sede cai às 11h, e ele chega às 11h20. O que acontece?

**Resolução.** A cópia não tem quem se inscreveu depois dela.

**Resposta:** **o balcão não o conhece: anote no papel e lance depois**. O importante é a equipe combinar isso antes do sábado.

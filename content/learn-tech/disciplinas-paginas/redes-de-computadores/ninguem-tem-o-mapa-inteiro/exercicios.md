# Ninguém tem o mapa inteiro: exercícios resolvidos

Para as faixas, conte quantos bits sobram. Para os caminhos, use o mapa do capítulo.

## Faixas

### 1. Um /28 e uma etiqueta
**Enunciado.** Quantos endereços há num `/28`? E, na tabela de etiquetas, para onde vai a 12 que entra pelo fio 2?

**Resolução.** 2⁴ = 16, com 14 para aparelhos. Sai pelo fio 3, com a etiqueta 18.

### 2. Na mesma rede?
**Enunciado.** `172.16.5.130/25` e `172.16.5.10/25` estão na mesma rede? E dois celulares da casa podem usar a mesma porta 5000?

**Resolução.** Não: a faixa tem 128, e um está de 128 a 255; o outro, de 0 a 127. Os celulares podem: por fora, cada um ganha uma porta diferente.

### 3. Quatro partes iguais
**Enunciado.** Como dividir a faixa `192.168.1.0/24` em quatro partes de tamanho igual?

**Resolução.** Quatro `/26`: começam em 0, 64, 128 e 192.

## Tabelas e mapa

### 4. Qual linha ganha
**Enunciado.** A tabela tem `10.0.0.0/8` → X e `10.1.0.0/16` → Y. Para onde vai `10.1.2.3`? E `10.2.2.3`?

**Resolução.** Y, por ser mais específica. X.

### 5. O fio que ficou caro
**Enunciado.** No mapa, o fio B–C sobe de 2 para 9. Qual é o novo caminho de A a D?

**Resolução.** Por B: 4 + 5 = 9. Por C: 1 + 8 = 9. Empate, e qualquer um serve.

### 6. Vinte paradas
**Enunciado.** Por que o RIP não serve para uma rede com 20 paradas em linha?

**Resolução.** Porque 16 já quer dizer "não chego".

## Grupo e volta

### 7. A rádio de A
**Enunciado.** Só B e E querem ouvir a rádio de A. Que fios do mapa ela usa?

**Resolução.** A–C, C–B, B–D e D–E. D não quer ouvir, mas está no caminho.

### 8. A resposta que não volta
**Enunciado.** Você alcança o servidor, e a resposta não volta. Onde olhar?

**Resolução.** Na tabela do lado de lá, e no firewall. Ida e volta são caminhos separados.

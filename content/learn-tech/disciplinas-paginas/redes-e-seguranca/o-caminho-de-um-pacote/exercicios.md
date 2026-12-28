# O caminho de um pacote: exercícios resolvidos

Nas contas de pacotes, use 1.460 bytes de dados e 58 de etiquetas em cada um.

## Camadas e etiquetas

### 1. Que camada?
**Enunciado.** De que camada é cada um: (a) número da porta; (b) endereço MAC; (c) `GET /index.html`; (d) endereço IP?

**Resolução.** (a) transporte; (b) enlace; (c) aplicação; (d) internet.

### 2. Quantos pacotes?
**Enunciado.** Um arquivo de 5.000 bytes vai por TCP. Quantos pacotes são?

**Resolução.** 5.000 ÷ 1.460 = 3,42: **4** pacotes. O último leva 620.

### 3. Um byte
**Enunciado.** Uma tecla enviada sozinha por TCP. Quantos bytes de etiqueta?

**Resolução.** 58 para levar 1. Por isso os programas juntam pedaços pequenos quando podem. (Um quadro Ethernet tem ainda um tamanho mínimo, e o que falta é completado.)

## Quem está na mesma rede?

### 4. Mesma rede?
**Enunciado.** `192.168.0.10` e `192.168.1.10`, com `/24`. E com `/16`?

**Resolução.** Com `/24`, não: `192.168.0` e `192.168.1`. Com `/16`, sim.

### 5. Uma rede menor
**Enunciado.** Uma rede é um `/26`. Quantos aparelhos cabem nela?

**Resolução.** Restam 6 bits: 64 − 2 = **62**.

### 6. Onde está?
**Enunciado.** `10.0.0.77/26` fica em que rede?

**Resolução.** As redes andam de 64 em 64: 0, 64, 128, 192. O 77 está na de **10.0.0.64**, que vai até 10.0.0.127.

### 7. Interno?
**Enunciado.** Quais destes endereços são internos: `172.20.5.1`, `172.40.5.1` e `192.168.100.1`?

**Resolução.** Sim, não e sim. O segundo passa de 172.31.

## Achar o defeito

### 8. O diagnóstico
**Enunciado.** O `ping` para um IP de fora funciona, mas nenhum site abre pelo nome.

**Resolução.** Parou no passo 5: o caminho até a internet está bom, e o nome não vira número. O problema é o DNS.

### 9. Dois vizinhos
**Enunciado.** Duas casas têm um aparelho `192.168.0.10`. Há conflito?

**Resolução.** Não. O endereço é interno, e cada um só vale dentro da própria casa.

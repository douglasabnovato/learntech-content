# Computação

## A aula em cinco linhas
- Antes do código vem o pensamento: **dividir**, achar o **padrão**, tirar o que não importa e escrever os **passos**.
- Um **algoritmo** é uma lista de passos claros, que termina.
- O **custo** mostra como o trabalho cresce quando os dados crescem. Ele pesa mais que a velocidade da máquina.
- Ideias simples fazem coisas grandes: corrigir uma mensagem estragada, evoluir uma solução, desenhar em 3D.
- **Segurança** faz parte do programa desde o começo.

# Pensar

## Os quatro pilares
| Pilar | A pergunta | Numa lista de compras |
|---|---|---|
| Decomposição | Que partes menores isto tem? | achar o preço, multiplicar, somar |
| Reconhecimento de padrões | O que se repete? | todo item é preço vezes quantidade |
| Abstração | O que posso ignorar? | a marca e a cor |
| Algoritmo | Quais são os passos? | começar do zero e somar item a item |

## Três jeitos de concluir
| Nome | Como funciona | Exemplo |
|---|---|---|
| Dedução | da regra para o caso. Se a regra vale, a conclusão é certa | Todo dia de chuva molha a rua. Choveu. A rua molhou. |
| Indução | de muitos casos para a regra. É provável | A rua molhou nas dez vezes em que choveu. A chuva molha a rua. |
| Abdução | do efeito para a melhor explicação. É um palpite | A rua está molhada. Deve ter chovido. |

Quem procura um erro num programa usa a abdução para ter um palpite e a dedução para testá-lo.

# Algoritmos

## As peças
- **Entrada**, **saída** e passos que terminam.
- **Variável**: um nome para um valor que pode mudar.
- **Decisão**: `if ... then ... else`. Pergunte o caso mais específico primeiro.
- **Repetição**: `for`, quando se sabe quantas vezes; `while`, enquanto algo for verdade; `repeat ... until`, que roda ao menos uma vez.
- **Vetor**: uma fila de valores com posição. **Matriz**: linhas e colunas.

Pascal e JavaScript, lado a lado:

| Pascal | JavaScript |
|---|---|
| `x := 5;` | `x = 5;` |
| `if x = 5 then` | `if (x === 5)` |
| `7 div 2` e `7 mod 2` | `Math.trunc(7 / 2)` e `7 % 2` |
| `for i := 1 to 10 do` | `for (let i = 1; i <= 10; i++)` |
| `array[1..10] of integer` | `[]`, com posições a partir do 0 |
| `begin ... end` | `{ ... }` |

## Testar no papel
Antes de rodar, siga o programa com poucos valores e anote cada variável. Teste sempre: o caso comum, a lista vazia, um item só, e os limites.

# Custo

## A notação O
Ela diz como o número de passos cresce, sem ligar para constantes.

| Custo | Exemplo | Com 1.000 itens | Se os itens dobram |
|---|---|---|---|
| O(1) | pegar a posição 7 de um vetor | 1 | igual |
| O(log n) | busca binária | cerca de 10 | mais 1 passo |
| O(n) | procurar um a um | 1.000 | dobra |
| O(n log n) | intercalação | cerca de 10.000 | pouco mais que dobra |
| O(n²) | bolha | cerca de 1.000.000 | quadruplica |
| O(2ⁿ) | testar todas as combinações | não termina | vai ao quadrado |

- **Melhor, médio e pior caso.** O mesmo programa pode ter três custos. Prometa o pior.
- **Memória** também é custo. A intercalação é rápida e precisa de uma cópia da lista.
- Para listas pequenas, qualquer um serve. Prefira o mais claro.

## Buscar e ordenar
| Método | Ideia | Custo no pior caso |
|---|---|---|
| Busca sequencial | olhar um a um | O(n) |
| Busca binária | olhar o do meio e jogar fora a metade. Exige lista **em ordem** | O(log n) |
| Bolha | trocar vizinhos fora de ordem | O(n²). Se já está em ordem, O(n) |
| Seleção | achar o menor e pôr no lugar | sempre O(n²) |
| Intercalação | dividir ao meio, ordenar cada parte e juntar | O(n log n) |

Num programa de verdade, use a ordenação da linguagem. No JavaScript, passe a comparação: `lista.sort((a, b) => a - b)`. Sem ela, os números são comparados como texto.

## Outras duas ideias
- **Guloso**: escolhe o melhor de cada passo e não volta atrás. É rápido, e nem sempre acha o melhor total.
- **Dividir para conquistar**: quebra em partes iguais ao todo, só que menores. A intercalação é assim.

# Algoritmos genéticos
Servem quando há combinações demais para testar. Imitam a evolução:
1. sorteie uma **população** de soluções. Cada uma é um **cromossomo**, uma fila de genes;
2. dê uma **nota** a cada uma;
3. escolha os pais, com mais chance para as melhores;
4. **cruze**: o começo de um com o fim do outro;
5. às vezes, faça uma **mutação**;
6. repita.

Não há garantia de achar a melhor. Na página, compare com a conta exata.

# Códigos que corrigem erros
CD, satélite, celular e QR Code recebem dados estragados e mostram os certos. O truque é mandar **bits a mais**, com regra.

- **Bit de paridade**: deixa par o número de uns. Percebe um erro, mas não sabe onde.
- **Código de Hamming (7, 4)**: quatro bits de dados e três de conferência. Cada bit de conferência cuida de um grupo, e a soma dos grupos com problema dá a posição do erro.
- **Distância de Hamming**: em quantas posições duas mensagens diferem. Se as mensagens válidas ficam a uma distância d, dá para perceber até d - 1 erros, e corrigir metade disso, arredondando para baixo.

O Hamming (7, 4) tem distância 3: corrige um erro. Com dois, conserta o bit errado. Os códigos modernos, como Reed-Solomon e LDPC, usam a mesma ideia com mais matemática.

# Computação gráfica
Uma cena 3D precisa de três coisas:

| Peça | Para que serve | No OpenGL antigo |
|---|---|---|
| Modelo | os pontos e as arestas | `glutWireTeapot` |
| Câmera | onde está, para onde olha e o que é "para cima" | `gluLookAt` |
| Projeção | passar de 3D para a tela | `gluPerspective`, `glOrtho` |

- **Perspectiva**: divide x e y pela distância. O longe fica menor.
- **Ortográfica**: não divide. O tamanho não muda. Serve para plantas e peças.

Na web, o mesmo se faz com WebGL, WebGPU ou, para casos simples, com `perspective` no CSS.

# Segurança

## O que proteger
| Propriedade | Quer dizer |
|---|---|
| Sigilo | só lê quem pode |
| Integridade | ninguém muda sem ser notado |
| Autenticidade | veio mesmo de quem diz |
| Disponibilidade | está no ar quando se precisa |

## O que dá errado, e a defesa
| Problema | Defesa |
|---|---|
| Dado digitado vira comando (injeção de SQL) | consultas com parâmetros |
| Mensagem falsa pede senha (phishing) | não clicar: abrir o site pelo endereço. Segundo fator |
| Alguém convence um funcionário por telefone | combinar um modo de confirmar quem é |
| Sobrecarga derruba o serviço | limite de pedidos e proteção do provedor |
| Texto maior que o espaço (buffer overflow) | linguagens que conferem os limites, e atualizações |
| Rede sem fio aberta | HTTPS sempre. WPA2 ou WPA3 em casa |

## Provar quem você é
Três tipos de prova: algo que você **sabe** (senha), que você **tem** (celular, chave) e que você **é** (digital, rosto). Juntar dois tipos é o segundo fator.

Senha boa é longa e diferente em cada site. Guarde num gerenciador.

## Criptografia
| Tipo | Chaves | Uso |
|---|---|---|
| Simétrica | a mesma para fechar e abrir | grandes volumes. Exemplo: AES |
| Assimétrica | uma pública e uma privada | combinar uma chave e assinar. Exemplo: RSA |

**Esteganografia** é outra coisa: esconde que existe uma mensagem. Sozinha, não protege.

Nunca invente a sua criptografia. Use a da plataforma.

# Ler um trabalho de conclusão
Leia nesta ordem: resumo, introdução, conclusão. Só depois decida se vale ler o resto. Pergunte: qual era o problema? O que fizeram? Como sabem que funcionou?

Seis exemplos, em uma linha cada:

| Tema | A ideia que serve hoje |
|---|---|
| Traduzir telas de Delphi para Java, com banco de dados | um programa pode ler outro e escrever um terceiro. A demonstração desta aula faz isso com Pascal |
| brModelo, para desenhar bancos de dados | desenhe as entidades antes das tabelas (veja a [aula de Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql)) |
| Operações espaciais em bancos geográficos | bancos também respondem "o que está perto daqui?" |
| Um processo de projeto com UML | um método simples, seguido, vale mais que um completo, ignorado |
| Entrada única com OpenLDAP | uma conta para vários serviços: menos senhas, um lugar para cuidar |
| Escolha da velocidade no Wi-Fi 802.11n | medir e se ajustar sozinho ganha de uma regra fixa |

# Curiosidade: o código da Apollo
O programa que guiou as naves à Lua foi transcrito a partir de fotos das folhas impressas e está aberto na internet. Nos comentários há brincadeiras de quem o escreveu, como `NUMERO MYSTERIOSO`. O Google Code, onde ele esteve, fechou. O projeto vive em outro endereço, nas fontes.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| Custo polinomial "aumenta linearmente" | só O(n) é linear. n² e n³ também são polinomiais |
| Um bit a mais no RSA dobra o tempo de quebrar | não. Existem métodos melhores, e o tempo cresce mais devagar que isso |
| RSA de 1024 bits seria seguro | hoje, no mínimo 2048. A NIST planeja desaconselhar o de 2048 depois de 2030 e deixar o RSA até 2035, por causa dos computadores quânticos |
| Contra injeção, "tratar" os apóstrofos | use parâmetros. Tratar à mão é o último recurso |
| `glFrustum`, `glLoadIdentity` e parentes | o OpenGL 3.0 os marcou como antigos. Hoje usam-se shaders |
| O código da Apollo está no Google Code | mudou de endereço |

## Nos programas em Pascal
A [demonstração da aula](/fundamentos-da-web/computacao/demonstracao) traz estes programas com um erro cada um, para você achar:

| Programa | O que acontece | A correção |
|---|---|---|
| Tipo de triângulo | 3, 3, 3 dá "ISÓSCELES" | [exercício 3](#exercicios-3-tipo-de-triangulo) |
| União | junta os vetores, com repetidos. União não repete | [exercício 4](#exercicios-4-uniao-sem-repetir) |
| Elementos comuns | mostra o 12 e nove zeros | [exercício 5](#exercicios-5-elementos-comuns) |
| Só em R | mostra os 10 números de R, porque compara com `s[i]`, e não `s[j]` | [exercício 6](#exercicios-6-so-em-r) |
| Dividir pela diagonal | um zero na diagonal causa divisão por zero | confira antes de dividir |
| Mudar o contador do for | muda o contador dentro do `for` | outros compiladores nem aceitam. Use `while` |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. A lista está fora de ordem. Dá para usar a busca binária?
2. Um programa O(n²) leva 1 segundo com 1.000 itens. E com 10.000?
3. Por que a senha e a pergunta "nome da mãe" não são dois fatores?

<details>
<summary>Respostas</summary>

1. Não. Ela joga fora a metade errada. Ordene antes, ou olhe um a um.
2. Cerca de 100 segundos: dez vezes mais itens, cem vezes mais passos.
3. As duas são coisas que você sabe.

</details>

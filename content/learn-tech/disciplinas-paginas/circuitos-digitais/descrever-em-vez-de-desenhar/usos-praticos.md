# Descrever em vez de desenhar: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Um buscador com circuito próprio
A Microsoft pôs FPGAs nos servidores do buscador Bing. Num teste de 2012, eram 1.632 máquinas. Em 2013, as árvores de decisão, uma parte da conta da busca, rodaram **40 vezes** mais depressa que só com o processador.

Quarenta vezes é o ganho daquela parte, e não da busca inteira. E a graça da FPGA está no resto da história: as mesmas peças, com outra descrição, depois serviram para outros trabalhos, sem trocar o chip.

**Fonte:** [Microsoft Research, Project Catapult](https://www.microsoft.com/en-us/research/project/project-catapult/), em inglês. O comentário do segundo parágrafo é nosso.

## 2. O semáforo refeito sem ferro de solda
**Exemplo nosso.** Um grupo fez um semáforo num chip configurável. No dia da mostra, pediram um botão de pedestre. Numa placa de portas soltas, seria outra placa. Ali foram seis linhas de descrição, uma simulação e um arquivo novo.

## 3. A trava que ninguém pediu
**Exemplo nosso.** Uma luz acendia e nunca mais apagava. O programa de síntese tinha avisado: "trava inferida". Faltava dizer quanto valia a saída no outro caso. Desde então, a equipe só entrega com a lista de avisos vazia.

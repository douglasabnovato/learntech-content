# Quem mexeu?

Estava funcionando ontem. "Alguém mudou alguma coisa?" Todos dizem que não. Alguém mudou. Depois de uma parada, a primeira pergunta útil é essa, e a empresa que sabe responder em um minuto conserta em dez.

**Antes de começar:** a margem para falhar, do [capítulo 4](/disciplinas/introducao-a-analise-de-sistemas/quanto-vale-um-nove).

## A ideia central: a mudança pequena é a segura
Proibir mudança não dá firmeza. Só junta tudo para um dia só.

Suponha que cada mudança tenha 5% de chance de dar errado:

| Vão juntas | Chance de algo falhar | Suspeitos |
|---|---|---|
| 1 | 5% | 1 |
| 10 | **40%** | 10 |

A chance por mudança é a mesma. O que piora é achar a culpada entre dez, e ter de voltar atrás com as nove boas.

## Exemplo completo: mostrar a poucos primeiro
O site tem 10 mil visitas por dia. A versão nova tem um defeito que atinge 2 em cada 100.

- **Para todos de uma vez:** 200 pessoas com erro no primeiro dia.
- **Para 1% primeiro:** 100 visitas, umas **2** com erro. E a chance de aparecer pelo menos um é 1 − 0,98¹⁰⁰ = **87%**.

Quase a mesma descoberta, com um centésimo do estrago. É a liberação [canário](https://sre.google/workbook/canarying-releases/). Só funciona se alguém **olhar** e se voltar atrás for fácil.

O limite: um defeito que atinge 1 em 10 mil quase nunca aparece em 100 visitas: cerca de 1 vez em 100.

A [demonstração](/laboratorio/quem-mexeu) junta mudanças num dia só, mostra a versão nova a poucos e procura um defeito raro.

## O que não volta atrás
Código se troca de volta. **Dado** apagado, não. Para mudar uma coluna `nome` em `nome_completo`, use [três passos](https://martinfowler.com/bliki/ParallelChange.html), cada um numa versão:

1. **Aumente.** Crie a coluna nova. Grave nas duas.
2. **Leve.** Copie o antigo e passe a ler da nova.
3. **Encolha.** Dias depois, sem sustos, apague a antiga.

Em qualquer ponto antes do fim, a versão anterior ainda funciona.

## Saber o que existe
Para avaliar uma mudança, é preciso saber o que depende do quê: que servidor, que versão, quem cuida, o que cai se ele cair. Comece com uma página. A lista completa e velha engana mais que a curta e certa. O melhor é a que se gera sozinha.

## Três leitores, três manuais
Sistema novo sem manual depende de quem o fez. Mas "o manual" são três, porque as perguntas são diferentes:

| Manual | Quem lê, e quando | O que responde |
|---|---|---|
| de **uso** | quem atende, com cliente na frente | como faço uma troca? |
| de **operação** | quem está de plantão, às 3 da manhã | parou: o que olho, o que reinicio, quem chamo? |
| do **sistema** | quem vai mudar, daqui a dois anos | por que é assim? O que depende disto? |

O de uso segue as **tarefas**, e não os menus. O de operação é uma lista de passos, com o comando escrito e o resultado esperado. O do sistema guarda o desenho do [capítulo 7](/disciplinas/introducao-a-analise-de-sistemas/siga-o-papel) e as decisões.

Todo manual fica velho. Por isso o manual entra na lista da mudança, e é testado como o resto: entregue-o a quem nunca fez, e não ajude.

As pessoas também se dividem assim: quem **analisa**, quem **programa**, quem **opera**, quem **confere a qualidade**, quem **cuida dos dados**. Numa empresa pequena, é uma pessoa só com cinco chapéus. O cuidado é um: quem fez não deve ser o único a conferir.

## Passo a passo: uma mudança
1. O que muda, por quê, e quem percebe?
2. Como saber, em 5 minutos, se deu certo?
3. Como voltar? Já foi testado?
4. Escolha a hora em que há **gente** para cuidar, e não só a de menos uso.
5. Avise quem atende o telefone.
6. Faça, olhe os números, anote a hora.
7. Atualize os três manuais e limpe: apague o caminho antigo.

## Para fazer hoje
Escreva como você voltaria atrás da sua última mudança. Quantos minutos levaria?

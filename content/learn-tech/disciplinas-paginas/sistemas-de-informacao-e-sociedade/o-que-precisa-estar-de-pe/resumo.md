# O que precisa estar de pé

O Caio tinha se preparado. Dois computadores, dois roteadores, duas cópias da lista. Na noite da chuva, caiu a energia do bairro. Os dois computadores apagaram juntos. A antena do celular, na rua de cima, durou mais um pouco e apagou também. Dois de cada, e uma tomada só.

**Para quem é.** Quem precisa que um sistema funcione no pior dia, e não no dia comum. Leia antes [O caderno, o rádio e o computador](/disciplinas/sistemas-de-informacao-e-sociedade/o-caderno-o-radio-e-o-computador). **Para ir mais fundo:** porcentagem no ar e acordo de serviço, em [Quanto vale um nove](/disciplinas/introducao-a-analise-de-sistemas/quanto-vale-um-nove); e cópia e volta, em [E se parar tudo?](/disciplinas/seguranca-da-informacao/e-se-parar-tudo).

## A ideia central: a infraestrutura é o que ninguém vê até faltar
| Camada | Na rede do bairro |
|---|---|
| energia e lugar | tomada, bateria, sala seca |
| máquinas | computador, telefone, rádio |
| rede | fio, antena, internet |
| programas e dados | lista, fila de mensagens |
| gente e regras | quem liga, quem tem a chave, quem pode mudar a lista |

Ela pode ser **própria**, na sala da associação, ou **alugada**, na nuvem. A nuvem tira a máquina da água e traz outra dependência: sem internet, ninguém chega até ela. Na alugada, varia quanto você cuida: só do programa e dos dados, do sistema para cima, ou de nada além do uso.

Duas medidas se confundem. **Atraso** é quanto demora **uma** mensagem. **Vazão** é quantas saem por segundo. Um serviço pode ser rápido com uma e lento com mil.

Os controles também vêm em dois tipos. Os **gerais** valem para tudo: quem entra na sala, quem instala programa. Os de **aplicação** cuidam de um uso: a lista não aceita telefone repetido.

## Exemplo completo: o que cai junto
Em vez de contar peças, o Caio pergunta de que cada caminho **depende**:

```js
const caminhos = {
  'mensagem pelo celular': ['energia do bairro', 'antena', 'internet'],
  'página na internet': ['energia do bairro', 'antena', 'internet'],
  'rádio a pilha': ['pilha', 'voluntário no rádio'],
  'bater na porta': ['voluntário na rua'],
};
const faltas = ['energia do bairro', 'internet', 'voluntário no rádio', 'voluntário na rua'];
for (const falta of faltas) {
  const vivos = Object.keys(caminhos).filter((c) => !caminhos[c].includes(falta));
  console.log(`sem ${falta}: sobram ${vivos.length} (${vivos.join(', ')})`);
}
```
```tela
sem energia do bairro: sobram 2 (rádio a pilha, bater na porta)
sem internet: sobram 2 (rádio a pilha, bater na porta)
sem voluntário no rádio: sobram 3 (mensagem pelo celular, página na internet, bater na porta)
sem voluntário na rua: sobram 3 (mensagem pelo celular, página na internet, rádio a pilha)
```

O exemplo é inventado, e só mostra como contar dependências. Numa enchente de verdade, quem orienta é a Defesa Civil da sua cidade.

Mensagem e página pareciam dois caminhos. Diante da energia, são **um**. O rádio a pilha vale mais que um terceiro computador, porque falha por outro motivo. Confira as duas pontas: se quem transmite está na tomada, o rádio também cai.

Agora a vazão. São 600 mensagens, e o serviço solta 5 por segundo:

```js
const mandar = (quantas, porSegundo) => quantas / porSegundo;
console.log('todas, por ordem de cadastro:', mandar(600, 5), 'segundos até sair a última');
console.log('as 80 da rua de baixo primeiro:', mandar(80, 5), 'segundos');
```
```tela
todas, por ordem de cadastro: 120 segundos até sair a última
as 80 da rua de baixo primeiro: 16 segundos
```

A fila inteira leva dois minutos. Com a ordem certa, as mensagens de quem está em perigo **saem** em 16 segundos, sem comprar nada. Some o atraso de cada uma até chegar.

## Desligar com ordem
Nem tudo precisa ficar de pé. O bairro escreveu, em dia de sol, o que se larga primeiro:

1. a página com fotos;
2. o relatório da semana;
3. o cadastro novo;
4. o envio de avisos **não se larga**: se cair, passa para o rádio.

Um sistema que piora aos poucos é melhor que um perfeito que some de uma vez.

## Passo a passo: achar o ponto que derruba tudo
1. Liste os caminhos até o resultado.
2. Escreva de que cada um depende, até a tomada.
3. Risque uma dependência por vez. O que sobra?
4. Se uma risca tudo, procure um caminho que falhe por **outro** motivo.
5. Ponha a fila em ordem de perigo.
6. Escreva o que se larga primeiro.
7. Ensaie: desligue a chave geral **da associação** numa manhã de sábado, junto de quem cuida da instalação elétrica, com aviso, e só depois de saber se alguém depende de aparelho ligado.

## Para fazer hoje
- [ ] Escolha algo que você não pode perder num dia ruim e siga a dependência até a tomada.

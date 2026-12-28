# A porta que ficou aberta

Um jornalista telefonou para o circo.

— A senhora sabe que a lista de convidados da estreia está na internet? Com telefone e tudo.

Ninguém invadiu nada. A Luzia tinha marcado a pasta como pública para o fotógrafo baixar as fotos. As fotos moravam na mesma pasta que a lista.

**Para quem é.** Para quem guarda arquivos ou contas na nuvem. **Para ir mais fundo:** chaves no código, em [A esteira que sabe dizer não](/disciplinas/desenvolvimento-de-software-seguro/a-esteira-que-sabe-dizer-nao); papéis e permissões, em [A porta, o crachá e a senha](/disciplinas/seguranca-da-informacao/a-porta-o-cracha-e-a-senha).

## A ideia central: comece fechado e abra o mínimo

Na nuvem, não há muro em volta do prédio que proteja um arquivo marcado como público. Quem decide é a **configuração**, e ela é sua ([capítulo 2](/disciplinas/computacao-em-nuvem/quem-cuida-de-que)).

| Pergunta | Boa resposta | Resposta perigosa |
|---|---|---|
| quem? | uma pessoa ou um programa com nome | "todo mundo" |
| pode fazer o quê? | ler | tudo |
| em quê? | na pasta das fotos | em todas |
| até quando? | sexta-feira | para sempre |

É o **menor privilégio**: só o necessário, só para quem precisa, só enquanto precisa.

## Exemplo completo: o porteiro das regras

Os serviços de acesso costumam seguir três passos: sem regra, **não**; uma regra que permite, sim; uma regra que proíbe **vence** qualquer outra.

```js
const regras = [
  { efeito: 'permite', quem: 'fotógrafo', acao: 'ler', onde: 'fotos/' },
  { efeito: 'permite', quem: 'Luzia', acao: '*', onde: '' },
  { efeito: 'proíbe', quem: '*', acao: 'apagar', onde: 'copias/' },
];
const serve = (padrao, valor) => padrao === '*' || padrao === valor;
function pode(quem, acao, arquivo) {
  const valem = regras.filter((r) => serve(r.quem, quem) && serve(r.acao, acao) && arquivo.startsWith(r.onde));
  if (valem.some((r) => r.efeito === 'proíbe')) return 'não (proibido)';
  if (valem.some((r) => r.efeito === 'permite')) return 'sim';
  return 'não (sem regra)';
}
for (const pedido of [
  ['fotógrafo', 'ler', 'fotos/leao.jpg'],
  ['fotógrafo', 'ler', 'listas/convidados.csv'],
  ['fotógrafo', 'apagar', 'fotos/leao.jpg'],
  ['Luzia', 'ler', 'listas/convidados.csv'],
  ['Luzia', 'apagar', 'copias/maio.zip'],
]) console.log(pedido.join(' · '), '→', pode(...pedido));
```
```tela
fotógrafo · ler · fotos/leao.jpg → sim
fotógrafo · ler · listas/convidados.csv → não (sem regra)
fotógrafo · apagar · fotos/leao.jpg → não (sem regra)
Luzia · ler · listas/convidados.csv → sim
Luzia · apagar · copias/maio.zip → não (proibido)
```

Nem a Luzia apaga as cópias. Parece exagero, até o dia em que roubam a senha **dela**. A proibição atrapalha o ladrão que entra com a conta certa. Sozinha, não basta: falta proibir também **gravar por cima**, e quem pode tudo pode mudar a própria regra. Por isso a cópia mais importante fica onde a conta dela não alcança ([capítulo 5](/disciplinas/computacao-em-nuvem/se-um-predio-apagar)).

O brinquedo tem três regras. Os serviços de verdade têm centenas, somadas de vários lugares. Por isso o passo mais importante é **testar o não**: entre como o fotógrafo e tente abrir a lista.

### A chave que vai no código

Um programa também precisa de permissão. O jeito antigo é uma chave fixa, copiada para um arquivo. Ela vaza no repositório, na mensagem, no computador antigo. O guia da Amazon recomenda [credenciais temporárias](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html), que o próprio ambiente entrega ao programa e vencem sozinhas. Uma chave que dura uma hora vale pouco para quem a rouba amanhã.

Se uma chave fixa vazou, apagar o arquivo **não resolve**: alguém já pode ter copiado, e o histórico guarda. Crie outra chave, **desative a que vazou** e veja no registro se alguém a usou. Depois, limpe.

## Passo a passo: fechar a casa

1. Ligue a segunda confirmação de entrada em **todas** as contas, a começar pela principal.
2. Guarde a conta principal. Não a use no dia a dia.
3. Uma conta por pessoa. Nada de senha dividida.
4. Separe em pastas ou depósitos diferentes o que é público e o que não é.
5. Ligue a trava contra acesso público. Na conta inteira, ela fecha **também** o que é público de propósito: confira antes o que depende disso. Se algo precisa ficar aberto, ligue a trava em cada um dos outros depósitos.
6. Dê a cada um o mínimo, com prazo quando der.
7. Teste o não: entre como quem **não** deveria ver.
8. Uma vez por mês, revise a lista de quem entra e de que chaves existem.

## Para fazer hoje

- [ ] Abra uma pasta que você já compartilhou por link e veja quem ainda consegue entrar.

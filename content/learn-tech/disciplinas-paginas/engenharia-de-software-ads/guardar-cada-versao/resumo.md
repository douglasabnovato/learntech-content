# Guardar cada versão

No sábado, seu Nilo liga: "a conta do oitavo dia está errada". A Rita abre o computador e acha três pastas: `agenda`, `agenda-nova` e `agenda-nova-agora-vai`. Qual delas está no balcão?

A do balcão é a versão 1. A que ela está fazendo vai se chamar 2, e não 1.1, porque muda o formato em que a agenda é gravada: a antiga não consegue ler.

## A ideia central: saber o que está em uso, e poder voltar

O nome antigo disso é **gerência de configuração**. São cinco cuidados:

| Cuidado | Pergunta |
|---|---|
| Identificar | o que faz parte do sistema? |
| Versões | qual é a de ontem, e a do balcão? |
| Mudanças | quem pediu, por quê, e quem aceitou? |
| Conferir | o que está no ar é o que combinamos? |
| Contar | quem precisa saber, sabe? |

"O que faz parte" é mais do que o código: entram requisitos, testes, desenho do banco, instruções e **as versões das ferramentas**. Senhas ficam de fora, guardadas em outro lugar.

Um ponto revisado e aceito se chama **referência**, ou *baseline*. Dali em diante, só se muda com registro.

## Exemplo completo: consertar a versão 1 sem parar a 2
A saída certa é consertar **a versão que está em uso**, entregar, e levar o mesmo conserto para a que está sendo feita. Com o Git, numa pasta de treino:

```bash
mkdir treino-versoes && cd treino-versoes
git init -b main
git config user.name "Treino" && git config user.email "treino@example.com"

echo "cobra a partir do dia 9" > guarda.txt
git add guarda.txt && git commit -m "Conta da guarda"
git tag v1.0.0

echo "aviso pelo celular" > aviso.txt
git add aviso.txt && git commit -m "Começa o aviso"

git switch -c conserto-guarda v1.0.0
echo "cobra a partir do dia 8" > guarda.txt
git commit -am "Corrige o dia 8 da guarda"
git tag v1.0.1

git switch main
git cherry-pick conserto-guarda
```

Confira com `cat guarda.txt`: a `main` ganhou o conserto e continua com o aviso. E `git show v1.0.1:guarda.txt` mostra o que vai para o balcão, **sem** o aviso pela metade.

O Git guarda uma cópia inteira da história em cada computador; por isso é chamado de *distribuído*. Sistemas *centralizados*, como o Subversion, têm um lugar só.

## Voltar atrás

| Situação | Comando | O que acontece |
|---|---|---|
| a mudança já foi entregue | `git revert <commit>` | cria um commit novo que desfaz o antigo; a história fica |
| não sei qual mudança quebrou | `git bisect` | testa a do meio, corta pela metade, repete |
| quero ver a versão do balcão | `git switch --detach v1.0.1` | só olha; volte com `git switch main` |

O `bisect` é rápido: entre 100 mudanças, bastam uns 7 testes. Com um teste que acusa o erro, ele anda sozinho:

```bash
git bisect start v2-com-erro v1-boa
git bisect run node ../teste-do-erro.mjs
git bisect reset
```

O teste fica **fora** do repositório. Se ele foi gravado depois do erro, as versões antigas não o têm: `node --test` não acha nada para rodar, passa, e o Git culpa a mudança errada.

## O número da versão conta uma história
No [versionamento semântico](https://semver.org/lang/pt-BR/), `2.4.1` é maior, menor e correção:

```js
function proxima(versao, mudanca) {
  const [maior, menor, correcao] = versao.split('.').map(Number);
  if (mudanca === 'quebra') return `${maior + 1}.0.0`;
  if (mudanca === 'novidade') return `${maior}.${menor + 1}.0`;
  return `${maior}.${menor}.${correcao + 1}`;
}
console.log(proxima('1.0.0', 'conserto'));
console.log(proxima('1.0.1', 'novidade'));
console.log(proxima('1.9.3', 'novidade'));
console.log(proxima('1.10.0', 'quebra'));
```
```tela
1.0.1
1.1.0
1.10.0
2.0.0
```

Depois de `1.9` vem `1.10`: são números separados por pontos, não casas decimais. E versão publicada **não se mexe**: qualquer mudança ganha outro número.

## Montar igual, sempre
**Build** é transformar o que está guardado em algo que roda. O alvo é um comando só, em qualquer computador limpo. Na **integração contínua**, um servidor faz isso a cada mudança: baixa, monta, testa e avisa.

Para não refazer tudo, a ferramenta precisa saber o que mudou. Há dois jeitos: comparar a **data** do arquivo, ou comparar um **resumo** do conteúdo. O resumo precisa ser bem feito:

```js
const soma = (texto) => [...texto].reduce((s, letra) => s + letra.codePointAt(0), 0);
console.log(soma('dia 18'), soma('dia 81'), soma('dia 18') === soma('dia 81'));

function resumo(texto) {
  let r = 7;
  for (const letra of texto) r = (r * 31 + letra.codePointAt(0)) % 1000003;
  return r;
}
console.log(resumo('dia 18') === resumo('dia 81'));
```
```tela
439 439 true
false
```

Somar as letras não vê a troca de `18` por `81`. O segundo olha também a posição. Ferramentas de verdade usam resumos fortes, como o SHA-256, em que achar dois textos com o mesmo resultado não é viável na prática.

## Pedir, decidir, mudar

| Passo | Na oficina |
|---|---|
| Pedir | "quero ver só os consertos de hoje", com o motivo |
| Avaliar | o que isso toca? quanto custa? e se não fizermos? |
| Decidir | aceito, recusado ou depois, com o porquê |
| Fazer | numa cópia separada, com teste |
| Entregar | número novo e uma nota do que mudou |

Erro de digitação não precisa de reunião. Quanto maior o estrago possível, mais gente olha antes.

Uma **entrega** (*release*) leva mais que o programa: configuração, passos para instalar, o que mudou e como voltar.

As ferramentas se dividem do mesmo jeito: guardar versões, acompanhar pedidos, montar e testar. Podem ser separadas e ligadas, ou um serviço só que faz as três. O material chama esse apoio de ferramentas **CASE**; escolha pelo cuidado que falta, não pela lista de recursos.

## Cuidado com o material
O material do curso diz que a soma de verificação identifica o arquivo **exclusivamente**. Com uma soma simples, dois textos diferentes dão o mesmo número, como você viu. Com um resumo forte, a coincidência existe em teoria, mas ninguém conta com ela.

## Passo a passo: organizar um projeto que já existe
1. Ponha no Git o código, os testes e as instruções. Deixe senhas fora.
2. Descubra o que está em uso hoje e marque com uma etiqueta.
3. Escreva o comando único que monta e testa.
4. Peça a outra pessoa que o rode num computador limpo.
5. Faça esse comando rodar sozinho a cada mudança.
6. Treine a volta numa **cópia** do sistema, com uma cópia dos dados. Só depois combine como fazer no balcão: o que a versão nova gravou, a antiga pode não saber ler.

## Para fazer hoje
- [ ] Marquei com uma etiqueta a versão que está em uso de um projeto meu.

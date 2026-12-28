# Da minha mesa ao bolso dos outros

O app funcionava na mesa do Téo. Ele publicou para todos numa sexta à noite. No sábado, às seis, quem tinha celular antigo via a tela piscar e fechar. O Téo consertou em vinte minutos. A correção levou quatro dias para chegar à Dona Lina, que só atualiza no Wi-Fi do neto.

**Para quem é.** Quem vai entregar o app para outras pessoas. **Para ir mais fundo:** o que testar, em [Testar para achar o erro](/disciplinas/engenharia-de-software-ads/testar-para-achar-o-erro); a entrega automática, em [A esteira que sabe dizer não](/disciplinas/desenvolvimento-de-software-seguro/a-esteira-que-sabe-dizer-nao).

## A ideia central: você não consegue desfazer
Num site, você troca o arquivo, e todos veem o novo. No celular, cada pessoa tem uma **cópia**, e atualiza quando quiser. Daí:

- Versões **velhas** continuam vivas. O servidor precisa atendê-las.
- Publicar para poucos primeiro é o que chega mais perto de um "desfazer".
- O que você testa antes vale mais do que o que conserta depois.

## O que testar, e onde
| Camada | O quê | Onde roda |
|---|---|---|
| **a conta** | estado, fila, janela, permissões | no computador, em segundos |
| **a tela** | o toque muda o que devia? | num simulador |
| **o aparelho** | ligação no meio, sem sinal, letra grande, pouco espaço | num celular de verdade, de preferência velho |

Neste curso, a parte que pensa ficou fora da tela. Por isso, quase tudo cabe na primeira linha da tabela. Sobra para o aparelho o que só ele mostra.

## Exemplo completo: publicar para poucos
A loja sorteia uma parte dos usuários. No nosso exemplo, o sorteio é por aparelho. Ele precisa ser **fixo**: quem entrou nos 10% continua dentro quando vira 50%. Uma conta sobre o código do aparelho faz isso:

```js
const { createHash } = require('node:crypto');
const lugar = (versao, aparelho) => createHash('sha256').update(`${versao}:${aparelho}`).digest().readUInt32BE(0) % 100;
const recebe = (versao, aparelho, porcento) => lugar(versao, aparelho) < porcento;

const aparelhos = Array.from({ length: 1000 }, (_, i) => `celular-${i}`);
const grupo = (p) => aparelhos.filter((a) => recebe('2.1.0', a, p));
for (const p of [5, 20, 100]) console.log(`${p}% → ${grupo(p).length} aparelhos`);
console.log('quem estava nos 5% segue nos 20%:', grupo(5).every((a) => grupo(20).includes(a)));

function decidir({ sessoes, quebras }, limite = 0.01) {
  if (quebras >= 3 && quebras / sessoes > limite) return 'parar e corrigir';
  if (sessoes < 200) return 'esperar: pouca gente usou';
  return quebras / sessoes > limite ? 'parar e corrigir' : 'aumentar';
}
console.log(decidir({ sessoes: 40, quebras: 0 }), '|', decidir({ sessoes: 900, quebras: 31 }), '|', decidir({ sessoes: 900, quebras: 2 }));
```
```tela
5% → 58 aparelhos
20% → 205 aparelhos
100% → 1000 aparelhos
quem estava nos 5% segue nos 20%: true
esperar: pouca gente usou | parar e corrigir | aumentar
```

Repare no primeiro resultado de `decidir`. Zero quebras em 40 usos **não é** boa notícia: é falta de notícia. Pouca gente não prova que está bom, mas três quebras já bastam para parar. O 3, o 200 e o 1% são escolhas nossas; combine as suas antes de publicar, porque na hora todos querem seguir.

A Play Store tem isso pronto, com o nome de [lançamento gradual](https://support.google.com/googleplay/android-developer/answer/6346149). Vale para **atualizações**, e não para a primeira publicação. A porcentagem não sobe sozinha: alguém precisa olhar e aumentar.

## O número da versão
São dois números. Um é para gente: `2.1.0`. O [versionamento semântico](https://semver.org/lang/pt-BR/) dá um sentido a cada parte: maior quebra, menor acrescenta, correção conserta. Outro é para a máquina: no Android, o [`versionCode`](https://developer.android.com/studio/publish/versioning), um inteiro que só cresce.

O sistema evita instalar um número **menor** por cima de um maior. Então não existe "voltar para a anterior": você pega o código antigo e publica com um número novo, maior.

```js
const comparar = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
};
const minima = '1.8.0', atual = '2.1.0';
const aoAbrir = (v) => comparar(v, minima) < 0 ? 'precisa atualizar para enviar'
  : comparar(v, atual) < 0 ? 'há versão nova, quando puder' : 'em dia';
for (const v of ['1.7.9', '1.10.0', '2.1.0']) console.log(v, '→', aoAbrir(v));
console.log('como texto, 1.10.0 vem antes de 1.8.0:', '1.10.0' < '1.8.0');
```
```tela
1.7.9 → precisa atualizar para enviar
1.10.0 → há versão nova, quando puder
2.1.0 → em dia
como texto, 1.10.0 vem antes de 1.8.0: true
```

A última linha é um defeito clássico: comparar versões como **texto**. O dez vira menor que o oito.

A trava de verdade fica no servidor, que recusa o envio de versões velhas demais; o app só explica. E a frase "precisa atualizar **para enviar**" foi escolhida. No meio da mata, sem sinal, ninguém atualiza. A Dona Lina continua anotando, e a trava vale só para o envio.

## Assinar e apresentar
O pacote vai **assinado**. A assinatura prova que a versão nova vem do mesmo autor da antiga. A chave que assina é o bem mais valioso do projeto: quem a tem pode se passar por você, e quem a perde pode ficar sem atualizar. Na Play Store, em app novo, a loja [guarda a chave final](https://developer.android.com/studio/publish/app-signing), e você envia com outra, a **de upload**, que pode ser trocada se for perdida. Só os apps criados antes de agosto de 2021 podem ficar de fora. Nenhuma das duas vai para o repositório.

As lojas também pedem uma apresentação:

- o que o app faz, com imagens verdadeiras;
- que dados colhe, e para quê. A Play Store tem um [formulário de segurança dos dados](https://support.google.com/googleplay/android-developer/answer/10787469?hl=pt-BR), que aparece para quem vai instalar;
- um acesso para o revisor testar, se houver entrada com senha.

A Apple [recusa](https://developer.apple.com/app-store/review/guidelines/) pacotes incompletos e apps que quebram. Conte o prazo da revisão no seu plano. "Vai ao ar na sexta" não depende só de você.

## Depois de publicar
Você precisa saber quando quebra. Um serviço de registro de erros conta a versão, o aparelho e a linha. Ele não precisa saber **quem** nem o que a pessoa escreveu.

E leia os comentários. "Não abre" com uma estrela é um relato de defeito, de alguém que desistiu de avisar de outro jeito.

## Passo a passo: a primeira publicação
1. Rode os testes da conta. Todos.
2. Use o app num aparelho velho, sem sinal, com letra grande.
3. Entregue a algumas pessoas do grupo, por uma faixa de teste. Se a sua conta na Play Store é pessoal e nova, a loja [exige pelo menos 12 pessoas, por 14 dias](https://support.google.com/googleplay/android-developer/answer/14151465?hl=pt-BR).
4. Escreva o que o app colhe. Se der vergonha de escrever, tire.
5. Guarde a sua chave (a de upload, na Play Store) em dois lugares seguros.
6. Suba o número da máquina e o de gente.
7. Publique numa terça de manhã. Na primeira vez, os "poucos" são os da faixa de teste. Nas atualizações, comece com uma porcentagem pequena.
8. Olhe os números combinados. Aumente, espere ou pare.

## Para fazer hoje
- [ ] Veja a versão de três apps no seu celular e a data da última atualização. Qual está mais velho, e por quê?

# O celular que ficou no ônibus

O parque contratou o grupo, e emprestou seis celulares. Na terceira semana, um ficou no banco do ônibus. Nele havia o mapa dos ninhos e os telefones de quarenta voluntários. "Tinha senha?", perguntou a Iara. Ninguém sabia. "Dá para apagar de longe?" Ninguém sabia. "Quem estava com ele?" Silêncio.

**Para quem é.** Quem cuida de aparelhos de uma equipe, ou faz um app para eles. **Para ir mais fundo:** quanto risco aceitar, em [Quanto risco dá para aceitar](/disciplinas/seguranca-da-informacao/quanto-risco-da-para-aceitar); a continuidade do trabalho, em [E se parar tudo?](/disciplinas/seguranca-da-informacao/e-se-parar-tudo).

## A ideia central: a regra vem antes da perda
Depois que o aparelho some, só funciona o que foi preparado **antes**. Quando são muitos, a preparação não cabe em mãos: usa-se um sistema de **gestão de dispositivos móveis**, o **MDM** (*mobile device management*). Ele costuma permitir:

| O quê | Para quê |
|---|---|
| **saber** quais aparelhos existem e com quem estão | responder à Iara |
| **exigir** bloqueio de tela, versão mínima, disco cifrado | o achado não abre |
| **instalar** e atualizar aplicativos | todos na mesma versão |
| **separar** o trabalho da vida pessoal | não ver o que não é da empresa |
| **bloquear e apagar** de longe | o dado não fica na rua |

O MDM **não** adivinha golpe, não conserta senha emprestada e não faz ninguém avisar mais cedo que perdeu.

## Exemplo completo: a ronda, com três dos seis celulares
O painel compara cada aparelho com as regras. É uma tabela contra uma lista:

```js
const regras = [
  { nome: 'bloqueio de tela', ok: (c) => c.bloqueio, peso: 3, conserto: 'exigir senha já' },
  { nome: 'disco cifrado', ok: (c) => c.cifrado, peso: 3, conserto: 'cifrar antes do próximo uso' },
  { nome: 'sistema em dia', ok: (c) => c.mesesSemAtualizar <= 3, peso: 2, conserto: 'atualizar esta semana' },
  { nome: 'apagar de longe', ok: (c) => c.localizador, peso: 2, conserto: 'ligar o localizador' },
  { nome: 'tem responsável', ok: (c) => Boolean(c.com), peso: 1, conserto: 'registrar com quem está' },
];
const celulares = [
  { id: 'P1', com: 'Bete', bloqueio: true, cifrado: true, mesesSemAtualizar: 1, localizador: true },
  { id: 'P2', com: 'Téo', bloqueio: true, cifrado: true, mesesSemAtualizar: 7, localizador: false },
  { id: 'P3', com: '', bloqueio: false, cifrado: true, mesesSemAtualizar: 2, localizador: true },
];
const ronda = celulares.map((c) => {
  const faltas = regras.filter((r) => !r.ok(c));
  return { id: c.id, risco: faltas.reduce((s, r) => s + r.peso, 0), faltas };
}).sort((a, b) => b.risco - a.risco);
for (const { id, risco, faltas } of ronda)
  console.log(`${id} risco ${risco}: ${faltas.map((f) => f.conserto).join('; ') || 'em dia'}`);
const emDia = ronda.filter((r) => r.risco === 0).length;
console.log(`${emDia} de ${ronda.length} em dia`);
```
```tela
P2 risco 4: atualizar esta semana; ligar o localizador
P3 risco 4: exigir senha já; registrar com quem está
P1 risco 0: em dia
1 de 3 em dia
```

O P2 e o P3 empatam em 4 pontos. A soma põe em ordem, e não decide: um aparelho **sem bloqueio** e sem dono conhecido assusta mais que um desatualizado. Se um item não pode faltar, trate-o como **porta fechada**, e não como ponto: sem bloqueio, o app do trabalho não abre.

Os pesos são nossos. Combine os seus com quem responde pelos dados.

## Os primeiros trinta minutos
1. **Avisar.** Sem medo de bronca. Quem tem medo avisa no dia seguinte.
2. **Bloquear e localizar.**
3. **Cancelar as sessões** no servidor. Isso funciona mesmo com o aparelho desligado.
4. **Trocar** as senhas que estavam nele, e cancelar as sessões **de novo**: com a senha antiga, alguém pode ter entrado no intervalo.
5. **Apagar de longe**, se não houver volta.
6. **Anotar**: o que havia nele, de quem, desde quando.
7. **Ver se há gente a avisar.** Havia quarenta telefones. A [LGPD, no artigo 48](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-publicacaooriginal-156212-pl.html), manda avisar a autoridade e as pessoas quando pode haver risco ou dano relevante. O prazo está em [Redes e segurança](/disciplinas/redes-e-seguranca/uma-regra-que-da-para-cumprir).

Repare no 3. Bloquear e apagar de longe **dependem do aparelho**. A [ajuda do Android](https://support.google.com/android/answer/6160491?hl=pt-BR) lista as condições: ligado, com rede, com a conta conectada e com o localizador ativo, entre outras. Um celular na gaveta, sem bateria, não recebe ordem nenhuma enquanto não ligar. O servidor, sim, é seu.

```js
const pedido = (cel) => {
  const falta = ['ligado', 'comRede', 'contaConectada', 'localizador'].filter((x) => !cel[x]);
  return falta.length ? `a ordem de apagar não chega (falta: ${falta.join(', ')})` : 'a ordem de apagar chega';
};
console.log('no ônibus :', pedido({ ligado: true, comRede: true, contaConectada: true, localizador: true }));
console.log('na gaveta :', pedido({ ligado: false, comRede: false, contaConectada: true, localizador: true }));
```
```tela
no ônibus : a ordem de apagar chega
na gaveta : a ordem de apagar não chega (falta: ligado, comRede)
```

## O celular é da pessoa
Muitas equipes usam o aparelho **próprio** de cada um. Aí a empresa não pode apagar tudo: as fotos do filho estão ali. O Android tem o [perfil de trabalho](https://developer.android.com/work/managed-profiles): uma parte separada, controlada por quem administra, com os aplicativos e os dados da empresa. Ao sair, apaga-se a parte.

Antes de instalar qualquer coisa, diga por escrito o que a empresa **vê** e o que **não vê**. "Vemos os aplicativos do trabalho e a versão do sistema. Não vemos suas mensagens, fotos nem o caminho que você faz." E cumpra.

## O que o app faz por isso
- Pouco dado no aparelho, e com prazo. O mapa dos ninhos pode valer **hoje**.
- Sessão que o servidor cancela.
- Limpar o que guardou quando o servidor disser que a sessão foi **cancelada**. Se ela só **venceu**, não apague: peça para entrar de novo, porque pode haver anotação que ainda não subiu. Para isso, o servidor diz qual dos dois casos é, e responde "cancelada" mesmo depois do prazo: um celular roubado pode passar semanas desligado. Se ele nunca voltar à rede, essa limpeza não acontece. Por isso valem guardar pouco dado, com prazo, e apagar de longe.
- Aceitar configuração de fora, para a equipe não digitar endereço de servidor em seis telas.

## Passo a passo: seis celulares, sem comprar nada
1. Faça a lista: aparelho, com quem, desde quando.
2. Escreva cinco regras, e o porquê de cada uma.
3. Ligue bloqueio, atualização e localizador em todos.
4. Teste o apagar num aparelho **sem dados que façam falta**.
5. Cole na parede os trinta minutos, com um telefone para avisar.
6. Faça a ronda uma vez por mês.
7. Quando a lista não couber mais em mãos, procure um MDM.

## Para fazer hoje
- [ ] Entre na página de localizar o seu celular, por outro aparelho. Ele aparece? Você sabe a senha de cor?

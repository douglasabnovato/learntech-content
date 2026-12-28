# A esteira que sabe dizer não

Sexta, 18h50. O Rui publicou uma correção de uma linha e foi embora. Junto foi o arquivo com a chave do serviço de mensagens. Ele sabia que não podia. Estava com pressa, e nada no caminho olhou. Regra que depende de lembrar vale até as seis da tarde de sexta.

**Para quem é.** Quem publica código, sozinho ou em equipe. **Para ir mais fundo:** dividir o trabalho e entregar em pedaços, em [Guardar cada versão](/disciplinas/engenharia-de-software-ads/guardar-cada-versao).

## A ideia central: a conferência mora no caminho
**DevSecOps** é uma palavra comprida para uma ideia pequena: quem escreve, quem opera e quem cuida da segurança dividem o mesmo caminho, e as conferências ficam **dentro** dele. Não numa reunião no fim.

- **Automatizar** é fazer uma tarefa sem mãos: rodar os testes.
- **Orquestrar** é pôr as tarefas em ordem, com dependências e paradas: sem teste verde, não monta; sem montar, não publica.

A esteira tem quatro virtudes: roda **sempre**, é **igual** para todos, é **rápida** o bastante para não ser contornada, e **para** quando algo está errado. Esteira que só avisa vira paisagem.

| Momento | O que conferir | Quanto demora |
|---|---|---|
| antes de gravar | chave esquecida, formato | segundos |
| a cada envio | testes, leitura do código, pacotes com defeito | minutos |
| antes de publicar | configuração, permissões, montagem igual à testada | minutos |
| toda noite | entradas ao acaso, varredura do site de teste | horas |

O barato vem primeiro. Se há uma chave no código, não adianta esperar vinte minutos de teste para saber.

## Exemplo completo: a ordem e as paradas
```js
function esteira(etapas) {
  const fim = new Map();
  for (const { nome, depois = [], roda } of etapas) {
    const parou = depois.find((d) => fim.get(d) !== 'ok');
    fim.set(nome, parou ? `não rodou (esperava ${parou})` : roda() === true ? 'ok' : 'FALHOU');
  }
  return fim;
}
const comChave = true;
const etapas = [
  { nome: 'chaves', roda: () => !comChave },
  { nome: 'testes', roda: () => true },
  { nome: 'pacotes', roda: () => true },
  { nome: 'montar', depois: ['chaves', 'testes', 'pacotes'], roda: () => true },
  { nome: 'publicar', depois: ['montar'], roda: () => true },
];
for (const [nome, r] of esteira(etapas)) console.log(nome.padEnd(9), r);
```
```tela
chaves    FALHOU
testes    ok
pacotes   ok
montar    não rodou (esperava chaves)
publicar  não rodou (esperava montar)
```

"Não rodou" é diferente de "ok". Muita esteira falha aí: uma conferência é pulada, a tela fica verde, e ninguém nota. O que não rodou **não passou**. E repare no `=== true`: uma etapa que devolvesse `'3 falhas'` valeria como "sim" num teste frouxo.

## Achar a chave antes dela sair
Chaves têm duas marcas: um formato conhecido, ou um texto que parece sorteado. A segunda se mede. A **entropia** diz quanta surpresa há por letra: baixa em palavras, alta em sorteio.

```js
function entropia(t) {
  const conta = {};
  for (const c of t) conta[c] = (conta[c] ?? 0) + 1;
  return -Object.values(conta).reduce((s, n) => s + (n / t.length) * Math.log2(n / t.length), 0) + 0;
}
function suspeitas(texto) {
  const achados = [];
  texto.split('\n').forEach((linha, i) => {
    for (const [, valor] of linha.matchAll(/["']([\w+/=-]{16,})["']/g)) {
      const h = entropia(valor);
      if (/^rgs_/.test(valor) || h > 3.8) achados.push(`linha ${i + 1}: ${valor.slice(0, 4)}… (${h.toFixed(1)})`);
    }
  });
  return achados;
}
const arquivo = [
  'const cor = "amarelo-girassol-claro";',
  'const chave = "' + 'rgs_' + 'aaaa1111bbbb2222' + '";',
  'const outra = "' + 'q7Zp1Xw9Lk3' + 'Vt8Rb2Nd6' + '";',
].join('\n');
console.log(suspeitas(arquivo).join('\n'));
```
```tela
linha 2: rgs_… (2.7)
linha 3: q7Zp… (4.3)
```

As duas chaves são inventadas. A primeira tem pouca surpresa e foi achada pelo **começo** combinado; a segunda, pela surpresa. O relatório mostra só quatro letras: um aviso que imprime a chave inteira é outro vazamento.

**O que ele não vê.** Chave sem aspas, chave curta e boa parte das que só usam `0` a `9` e `a` a `f`: com dezesseis símbolos, a surpresa nunca passa de 4, e as de 32 letras quase sempre ficam abaixo do corte. No trabalho, use uma ferramenta pronta, que conhece os formatos dos serviços.

E se já saiu? **Troque a chave primeiro.** Apagar do código não basta, porque o histórico guarda, e cópias já foram feitas. Troque, veja se alguém usou, e só depois pense em limpar.

## A exceção com data
Um dia, a esteira barra algo que não tem conserto. A saída errada é desligar a conferência. A certa é uma exceção **com nome, motivo e vencimento**:

```js
const GRAVE = { baixa: 1, media: 2, alta: 3 };
function dataBoa(t) { // 31 de fevereiro também não vale
  const d = new Date(t + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === t;
}
function decidir(achados, excecoes, hoje) {
  return achados.map((a) => {
    if (GRAVE[a.nivel] < GRAVE.alta) return `${a.id}: segue, com aviso`;
    const e = excecoes.find((x) => x.id === a.id);
    if (!e) return `${a.id}: BARRA`;
    if (!dataBoa(e.ate)) return `${a.id}: BARRA, a exceção não tem data que valha`;
    return e.ate >= hoje ? `${a.id}: segue até ${e.ate} (${e.quem}: ${e.motivo})` : `${a.id}: BARRA, a exceção venceu em ${e.ate}`;
  });
}
const achados = [{ id: 'F-1', nivel: 'media' }, { id: 'F-2', nivel: 'alta' }, { id: 'F-3', nivel: 'alta' }, { id: 'F-4', nivel: 'alta' }, { id: 'F-5', nivel: 'alta' }];
const excecoes = [
  { id: 'F-3', ate: '2027-01-15', quem: 'Rui', motivo: 'função não usada' },
  { id: 'F-4', ate: '2026-12-01', quem: 'Rui', motivo: 'sem correção ainda' },
  { id: 'F-5', ate: 'quando der', quem: 'Rui', motivo: 'pressa' },
];
console.log(decidir(achados, excecoes, '2026-12-26').join('\n'));
```
```tela
F-1: segue, com aviso
F-2: BARRA
F-3: segue até 2027-01-15 (Rui: função não usada)
F-4: BARRA, a exceção venceu em 2026-12-01
F-5: BARRA, a exceção não tem data que valha
```

A F-4 volta a barrar sozinha. Ninguém precisou lembrar. Sem conferir a data, a F-5 valeria para sempre: na ordem dos textos, `'quando der'` vem depois de qualquer ano.

Repare numa falha escondida: se chegar um nível desconhecido, `GRAVE[a.nivel]` é `undefined`, a comparação dá falso, e o achado vai para a parte **que barra**. Aqui falhou fechado. Invertendo a conta (`>= alta` para barrar), um nível novo passaria calado.

## O servidor também é texto
**Infraestrutura como código** é descrever máquinas, portas e permissões num arquivo. Ganha-se histórico, revisão e a chance de conferir **antes** de existir. "O banco aceita ligação da internet inteira?" vira uma linha de teste.

O arquivo descreve o desejo. Se alguém muda a máquina na mão, os dois se separam. Compare de tempos em tempos.

E a própria esteira é um alvo: ela tem as chaves de publicar. Dê a cada etapa só o que ela usa, e não deixe código de um estranho rodar com as suas chaves.

## Passo a passo: a primeira esteira
1. Escreva o que você confere à mão antes de publicar.
2. Automatize o mais barato: chaves e testes.
3. Faça a falha **parar** a publicação.
4. Crie o arquivo de exceções, com data obrigatória.
5. Tire do código toda chave e ponha no cofre da ferramenta.
6. Uma vez por mês, quebre algo de propósito e veja se ela diz não.

## Para fazer hoje
- [ ] Escolha uma conferência que hoje depende da sua memória e faça ela parar o caminho sozinha.

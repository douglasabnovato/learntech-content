# A porta, o crachá e a senha

Téo, da recepção, abriu a sala dos remédios para o técnico da internet. Ele tinha uniforme, escada e pressa. Ninguém tinha chamado técnico nenhum. A porta era boa, e a fechadura também. Faltou perguntar três coisas, sempre as mesmas, em qualquer porta: na parede ou na tela.

**Para quem é.** Quem leu [O que vale a pena proteger](/disciplinas/seguranca-da-informacao/o-que-vale-a-pena-proteger). Como criar e guardar senhas está em [A senha que ninguém lembra](/disciplinas/redes-e-seguranca/a-senha-que-ninguem-lembra-e-a-copia-que-ninguem-testou). **Para ir mais fundo:** permissões de arquivo, em [Sistemas Operacionais](/disciplinas/sistemas-operacionais-ads).

## A ideia central: três perguntas, nesta ordem
| Pergunta | Nome | Na porta | No sistema |
|---|---|---|---|
| Quem você **diz** que é? | identificação | "sou da internet" | nome de usuário |
| Como você **prova**? | autenticação | crachá e ligação para a empresa | senha, código, digital |
| O que você **pode**? | autorização | só o corredor | ver a agenda, e não o caixa |

Pular a segunda deixa entrar quem fala bem. Pular a terceira faz todo mundo que entra virar dono.

A prova pode ser de três tipos: algo que você **sabe** (senha), **tem** (celular, chave) ou **é** (digital, rosto). Duas provas de tipos **diferentes** valem muito mais do que duas do mesmo: quem copia a senha não leva junto o celular. Senha e "nome da mãe" são o mesmo tipo.

## Uma dentro da outra
Uma proteção só, um dia, falha. Por isso elas vêm em camadas, na rua e na tela:

- **física:** portão, recepção, porta da sala, armário;
- **lógica:** barreira de rede (*firewall*), conta, permissão, arquivo cifrado.

As duas se misturam. Quem senta diante do computador destravado passou por todas as camadas lógicas de uma vez.

## Exemplo completo: quem pode o quê
Dar permissão pessoa por pessoa vira bagunça. Dê a **papéis**, e papéis às pessoas:

```js
const PAPEIS = {
  recepcao: ['agenda:ver', 'agenda:mudar', 'cliente:ver'],
  veterinaria: ['agenda:ver', 'cliente:ver', 'ficha:ver', 'ficha:mudar'],
  financeiro: ['cliente:ver', 'caixa:ver', 'caixa:mudar'],
};
const PESSOAS = { teo: ['recepcao'], nair: ['veterinaria', 'financeiro'] };

function pode(pessoa, acao) {
  const papeis = Object.hasOwn(PESSOAS, pessoa) ? PESSOAS[pessoa] : [];
  return papeis.some((p) => Object.hasOwn(PAPEIS, p) && PAPEIS[p].includes(acao));
}
console.log('teo muda a agenda:', pode('teo', 'agenda:mudar'));
console.log('teo muda a ficha:', pode('teo', 'ficha:mudar'));
console.log('nair muda o caixa:', pode('nair', 'caixa:mudar'));
console.log('desconhecido vê a agenda:', pode('ze', 'agenda:ver'));
```
```tela
teo muda a agenda: true
teo muda a ficha: false
nair muda o caixa: true
desconhecido vê a agenda: false
```

Três decisões estão escondidas ali:

1. **Na dúvida, não.** Pessoa ou ação desconhecida recebe `false`. A lista diz o que **pode**. Uma lista do que não pode sempre esquece alguma coisa.
2. **Só o necessário.** Téo não vê o caixa. Não é desconfiança: se a conta dele for roubada, o estrago é menor.
3. **Uma pergunta só, num lugar só.** Toda ação passa por `pode`. Se cada tela fizer a própria conta, uma vai esquecer.

Esse jeito se chama **RBAC**: acesso por papel. Há outros dois. No **DAC**, o dono do arquivo decide com quem divide, como numa pasta compartilhada. No **MAC**, uma regra central vale mais do que a vontade do dono.

## A porta de entrada
Uma boa tela de entrada fala pouco:

| Mensagem | O que conta a um curioso |
|---|---|
| "Senha errada" | que aquele usuário **existe** |
| "Usuário ou senha incorretos" | quase nada |

A tela de "esqueci a senha" segue a mesma regra e responde igual para todos: "se a conta existir, você receberá um e-mail".

E a entrada cansa quem tenta demais. Bloquear a conta na terceira falha parece forte, mas dá a qualquer um o poder de trancar os outros para fora. Fazer **esperar cada vez mais** atrapalha a máquina e quase não atrapalha a pessoa:

```js
const espera = (falhas) => (falhas < 3 ? 0 : Math.min(2 ** (falhas - 3), 900));
console.log([1, 2, 3, 4, 5, 8, 12, 20].map((f) => `${f}:${espera(f)}s`).join('  '));
let total = 0;
for (let f = 1; f <= 100; f++) total += espera(f);
console.log(`100 tentativas: ${(total / 3600).toFixed(1)} horas`);
```
```tela
1:0s  2:0s  3:1s  4:2s  5:4s  8:32s  12:512s  20:900s
100 tentativas: 22.3 horas
```

Quem esquece a senha quase não nota. Mil palpites levariam uns dez dias. Não é perfeito: um estranho ainda pode errar de propósito e fazer a dona esperar. Por isso a espera tem um teto.

Falta outro caso: tentar **uma** senha comum em **muitas** contas. Cada conta vê uma falha só, e a espera nem começa. Por isso o limite também se conta por **origem** (de onde vêm os pedidos) e no **total**: muitas falhas ao mesmo tempo, em contas diferentes, já são um aviso. Recusar senhas conhecidas e pedir a segunda prova [ajudam contra isso](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html).

## Passo a passo: arrumar os acessos de uma equipe
1. Liste os papéis que existem de verdade. Poucos.
2. Para cada papel, escreva as ações que ele **precisa** fazer.
3. Uma conta por pessoa. Nada de "recepção123" para todos.
4. Ligue a segunda prova nas contas que mandam: e-mail, sistema, banco. Na mesma hora, guarde os **códigos de recuperação** em papel, fora do celular. Sem eles, perder o celular pode trancar você do lado de fora.
5. No dia em que alguém sai ou muda de função, tire o acesso.
6. A cada três meses, leia a lista em voz alta com quem conhece a equipe.

## Para fazer hoje
- [ ] Abra uma pasta que você compartilhou há mais de um ano. Quem ainda entra? Tire quem não precisa.

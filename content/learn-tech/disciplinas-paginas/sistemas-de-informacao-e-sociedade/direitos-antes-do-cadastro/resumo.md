# Direitos antes do cadastro

O formulário do abrigo pedia CPF, comprovante de endereço e um código por mensagem no celular. Era para evitar fraude. Às duas da manhã, na chuva, um homem disse: "o comprovante está debaixo d'água". O sistema não tinha botão para isso.

**Para quem é.** Quem escreve regras que decidem quem entra e quem fica de fora. Leia antes [O formulário pergunta quem você é](/disciplinas/sistemas-de-informacao-e-sociedade/o-formulario-pergunta-quem-voce-e). **Para ir mais fundo:** risco e papéis num sistema, em [A porta, o crachá e a senha](/disciplinas/seguranca-da-informacao/a-porta-o-cracha-e-a-senha).

## A ideia central: o direito vem antes do registro
**Direitos humanos** são os que alguém tem por ser gente. Não dependem de merecer, de pagar nem de estar no cadastro. O sistema pode **organizar** o acesso. Ele não cria o direito, e a falta de um papel não o apaga.

A [Declaração Universal](https://brasil.un.org/pt-br/91601-declara%C3%A7%C3%A3o-universal-dos-direitos-humanos) foi aprovada pelas Nações Unidas em 10 de dezembro de 1948, depois de uma guerra em que milhões de pessoas foram mortas com ajuda de listas, carimbos e fichas. Quatro ideias ajudam a ler esses direitos:

| Ideia | Quer dizer | No abrigo |
|---|---|---|
| **universais** | valem para todos | também para quem não é do bairro |
| **não se perdem** | não se trocam nem se vendem | "assine e abra mão" não vale |
| **andam juntos** | um depende do outro | sem abrigo, não há saúde nem estudo |
| **de cada pessoa, e alguns também de um povo** | ninguém perde o seu por causa do grupo; terra e língua são direitos de um povo em conjunto | a família não perde a vaga pela briga de um |

A filósofa Hannah Arendt falou do **direito a ter direitos**. Quem perdia o seu país, nos anos 1930 e 1940, perdia junto quem lhe garantisse o resto. Num sistema, a versão pequena disso é não ter linha na tabela.

## Exemplo completo: quem a regra deixa na chuva
Cada exigência parece leve. O Caio testou as três com oito pessoas inventadas:

```js
const gente = [
  { nome: 'Ana', cpf: true, comprovante: true, celular: true },
  { nome: 'Bento', cpf: true, comprovante: false, celular: true },
  { nome: 'Cida', cpf: true, comprovante: true, celular: false },
  { nome: 'Davi', cpf: true, comprovante: true, celular: true },
  { nome: 'Elza', cpf: false, comprovante: false, celular: false },
  { nome: 'Fausto', cpf: true, comprovante: false, celular: false },
  { nome: 'Gil', cpf: false, comprovante: true, celular: true },
  { nome: 'Hilda', cpf: true, comprovante: true, celular: true },
];
const exige = ['cpf', 'comprovante', 'celular'];
for (const campo of exige) console.log(`só ${campo}: fora`, gente.filter((p) => !p[campo]).length);
const fora = gente.filter((p) => exige.some((c) => !p[c]));
console.log('as três juntas: fora', fora.length, 'de', gente.length, '→', fora.map((p) => p.nome).join(', '));
```
```tela
só cpf: fora 2
só comprovante: fora 3
só celular: fora 3
as três juntas: fora 5 de 8 → Bento, Cida, Elza, Fausto, Gil
```

Cada regra sozinha deixa duas ou três pessoas de fora. As três juntas deixam cinco em oito. Entre eles está Elza, que não tem nenhum dos três e talvez seja quem mais precisa.

O conserto foi trocar a **ordem**. Primeiro, a pessoa entra e recebe cobertor. Depois, já seca, alguém completa a ficha com o que houver.

## Quando dois direitos se encontram
Pedir documento ajuda o cobertor a não faltar para ninguém. Também barra a Elza. Três perguntas ajudam, nesta ordem:

1. **Serve?** A exigência alcança mesmo o objetivo?
2. **Há jeito mais leve?** Uma lista com nome e quantidade não bastaria?
3. **Vale o preço?** O ganho compensa quem fica de fora?

Se há jeito mais leve, use o mais leve. Compare também os dois erros: dar um cobertor a mais custa um cobertor; negar um pode custar uma vida.

## Uma história que não terminou
Costuma-se contar os direitos em levas: primeiro, liberdade e voto; depois, trabalho, saúde e escola; depois, os de todos juntos, como o ambiente. Ajuda a lembrar, e engana em dois pontos: a leva nova não substitui a antiga, e nenhuma chegou pronta para todos. A declaração francesa de 1789 falava em homens e cidadãos enquanto havia escravidão nas colônias.

São direitos iguais num mundo de culturas diferentes. Impor um modo de vida em nome deles é um abuso. Usar "é a nossa cultura" para calar quem sofre também é. Um bom começo é perguntar a quem vive a situação, e não só a quem fala por ela.

## Passo a passo: revisar uma exigência
1. Liste cada documento, campo e passo obrigatório.
2. Ao lado, escreva quem não consegue cumprir.
3. Aplique as três perguntas.
4. Crie um caminho para quem não tem: outra prova, outra pessoa, outro dia.
5. No que é urgente, atenda antes e registre depois.
6. Conte quem desistiu no meio. Quem foi embora não reclama.

## Para fazer hoje
- [ ] Escolha um serviço e escreva o nome de alguém que você conhece que não conseguiria usá-lo. O que barra essa pessoa?

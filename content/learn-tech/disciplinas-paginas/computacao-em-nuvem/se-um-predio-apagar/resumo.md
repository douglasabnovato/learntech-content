# Se um prédio apagar

O Circo Estrela já tinha três cópias do site. A Luzia dormia tranquila. Numa madrugada, as três sumiram juntas.

— Três! — disse a Dona Irene. — Como caem três de uma vez?

— Estavam no mesmo prédio, tia. Faltou luz no prédio.

O trapezista ouviu e deu de ombros. Ele nunca prende as duas cordas no mesmo gancho.

**Para quem é.** Para quem já tem mais de uma cópia e quer saber se elas protegem de verdade. **Para ir mais fundo:** [Três cópias, três opiniões](/disciplinas/sistemas-distribuidos/tres-copias-tres-opinioes), sobre quantas cópias gravar e quantas ler.

## A ideia central: separe o que não pode cair junto

| Palavra | O que é | Protege de |
|---|---|---|
| **zona** | um ou mais prédios, com energia e rede próprias | falta de luz, incêndio, cabo cortado |
| **região** | uma área geográfica, com várias zonas | nada sozinha: é o conjunto das zonas |
| **duas regiões** | cidades ou países diferentes | desastre grande, falha do serviço na região inteira |

O Google recomenda tratar cada zona como [algo que cai inteiro](https://cloud.google.com/docs/geography-and-regions). A Amazon diz que cada região sua tem [no mínimo três zonas](https://aws.amazon.com/about-aws/global-infrastructure/regions_az/) separadas. Em outros fornecedores, o número de zonas, e até o de prédios, pode variar por região: confira.

Mais longe protege mais, e custa mais: os dados demoram a ir e vir, e cada viagem pode ser cobrada.

## Exemplo completo: quantas cópias, em quantas zonas?

A estreia precisa de 6 cópias funcionando, **mesmo se uma zona cair**. Quantas ligar?

```js
const precisa = 6;
for (const zonas of [1, 2, 3, 4]) {
  if (zonas === 1) { console.log('1 zona: ligar 6; se cair, sobram 0'); continue; }
  const porZona = Math.ceil(precisa / (zonas - 1));       // as que ficam têm de bastar
  const total = porZona * zonas;
  console.log(`${zonas} zonas: ligar ${total} (${porZona} em cada); se uma cair, sobram ${total - porZona}`);
}
```
```tela
1 zona: ligar 6; se cair, sobram 0
2 zonas: ligar 12 (6 em cada); se uma cair, sobram 6
3 zonas: ligar 9 (3 em cada); se uma cair, sobram 6
4 zonas: ligar 8 (2 em cada); se uma cair, sobram 6
```

Com duas zonas, a segurança custa o dobro. Com três, metade a mais. Espalhar em mais zonas sai mais barato, porque cada queda leva um pedaço menor.

E por que não ligar as que faltam **depois** da queda? Dá para tentar. Mas todos os clientes daquela zona tentam ao mesmo tempo, e pode não haver máquina para todos.

### Cópia ligada não é cópia de segurança

Suponha que o banco de dados também tenha três cópias, uma em cada zona. As três obedecem às mesmas ordens. Se a Luzia apagar a tabela de ingressos por engano, a ordem chega às três. **Repetir** protege de máquina quebrada. **Guardar o passado** protege de erro e de ataque. São duas coisas, e o circo precisa das duas.

Duas perguntas decidem como guardar:

| Pergunta | Nome técnico | Resposta do circo |
|---|---|---|
| quanto trabalho posso perder? | RPO | no máximo 15 minutos de venda |
| em quanto tempo preciso voltar? | RTO | 1 hora |

```js
const vendasPorHora = 120;
for (const [nome, minutosEntreCopias] of [['uma por noite', 1440], ['uma por hora', 60], ['a cada 15 min', 15]])
  console.log(`${nome}: no pior caso, somem ${vendasPorHora * minutosEntreCopias / 60} vendas`);
```
```tela
uma por noite: no pior caso, somem 2880 vendas
uma por hora: no pior caso, somem 120 vendas
a cada 15 min: no pior caso, somem 30 vendas
```

A conta supõe o mesmo ritmo o dia todo. O pior caso é a falha acontecer um instante **antes** da próxima cópia.

## Passo a passo: descobrir o que cai junto

1. Desenhe cada peça: site, banco, imagens, pagamento, nome do site.
2. Ao lado, escreva em que zona e em que região ela está.
3. Apague uma zona com o dedo. O que ainda funciona?
4. Responda às duas perguntas: quanto posso perder, em quanto tempo volto.
5. Guarde cópias do passado, e pelo menos uma onde a mesma senha não alcance.
6. **Restaure** uma cópia num lugar de teste e marque o tempo.
7. Repita o ensaio a cada temporada.

## Para fazer hoje

- [ ] Escolha um arquivo importante e escreva onde estão as cópias dele. Quantas cairiam juntas?

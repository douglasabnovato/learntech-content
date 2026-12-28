# Três lojas, as mesmas prateleiras

Cada artista do circo tinha um palpite.

— Amazon — disse o mágico. — Azure — disse o domador, que fez um curso. — Google — disse a bilheteira, porque já usava o e-mail.

A Luzia abriu as três páginas e viu trezentos nomes estranhos em cada uma. Depois de uma hora, percebeu: eram as **mesmas coisas**, com etiquetas diferentes.

**Para quem é.** Para quem se perde nos nomes dos fornecedores e precisa escolher um.

## A ideia central: aprenda a prateleira, e não a marca

| Preciso de… | Amazon (AWS) | Microsoft (Azure) | Google Cloud |
|---|---|---|---|
| máquina virtual | EC2 | Virtual Machines | Compute Engine |
| guardar arquivos | S3 | Blob Storage | Cloud Storage |
| banco de dados pronto | RDS | Azure SQL Database; também há para MySQL e PostgreSQL | Cloud SQL |
| rodar um pedaço de código | Lambda | Functions | Cloud Run functions |
| crescer e encolher sozinho | EC2 Auto Scaling | Virtual Machine Scale Sets | grupos gerenciados de instâncias |

Os fornecedores publicam a própria tradução: o Google compara os seus serviços [com os da AWS e do Azure](https://cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison), e a Microsoft tem um guia [para quem vem da AWS](https://learn.microsoft.com/en-us/azure/architecture/aws-professional/). Os nomes mudam de tempos em tempos. As prateleiras, quase nunca.

Se o que você tem é só uma página parada, talvez nenhuma das três seja precisa: há hospedagens prontas para isso, várias com plano gratuito.

Parecidos não são iguais. Limites, preços e detalhes diferem, e é neles que a troca dói.

### De quem é a nuvem?

O [NIST](https://csrc.nist.gov/pubs/sp/800/145/final) separa quatro jeitos de organizar:

| Tipo | Quem usa | Bom para |
|---|---|---|
| **pública** | qualquer cliente | começar, variar, não cuidar de prédio |
| **privada** | uma organização só | regra que exige separação, uso grande e constante |
| **comunitária** | várias com a mesma necessidade, como hospitais | dividir custo e regra |
| **híbrida** | quem junta duas ou mais das anteriores, ligadas entre si | manter uma parte em casa e crescer fora |

"Pública" não quer dizer que os seus dados são públicos. Quer dizer que o serviço é vendido a qualquer um.

## Exemplo completo: escolher com pesos

A Luzia escreveu o que importa **antes** de ver as notas. As notas são inventadas; faça as suas.

```js
const criterios = [                       // peso; notas de 0 a 5 para A, B e C
  ['alguém da equipe já conhece', 5, [1, 4, 2]],
  ['região perto do público', 3, [5, 5, 5]],
  ['preço do que vamos usar', 4, [4, 3, 4]],
  ['facilidade de sair', 3, [3, 3, 3]],
];
const nomes = ['A', 'B', 'C'];
const total = (cs) => nomes.map((_, i) => cs.reduce((s, [, peso, notas]) => s + peso * notas[i], 0));
console.log('totais:', nomes.map((n, i) => `${n}=${total(criterios)[i]}`).join(' '));

for (const [nome] of criterios) {
  const t = total(criterios.filter(([n]) => n !== nome));
  const maior = Math.max(...t);
  console.log(`sem "${nome}": ${nomes.filter((_, i) => t[i] === maior).join(' e ')}`);
}
```
```tela
totais: A=45 B=56 C=50
sem "alguém da equipe já conhece": A e C
sem "região perto do público": B
sem "preço do que vamos usar": B
sem "facilidade de sair": B
```

A primeira linha dá um vencedor. As outras contam **por que** ele venceu: tire o critério da equipe, e o resultado muda. Os critérios em que todos têm a mesma nota não decidem nada.

O critério da equipe decidiu porque a Luzia lhe deu o maior peso e porque as notas dele são as mais diferentes. Na nossa opinião, isso é razoável num projeto pequeno, que as três lojas atendem. No seu, os pesos podem ser outros.

### E para sair?

Quanto mais usamos peças que só existem numa loja, mais caro é mudar. Isso se chama **aprisionamento**. Ele não é sempre ruim: a peça pronta poupa meses. Ruim é não saber.

| Peça | Custo de sair |
|---|---|
| contêiner com o seu programa | baixo |
| banco de dados de tipo comum | médio: mover dados e testar |
| banco que só existe ali | alto: reescrever |
| regras de acesso | alto: refazer do zero |

Fazer tudo "para rodar em qualquer nuvem" também custa. Usa-se só o que é comum às três, e cuida-se do resto à mão.

## Passo a passo: escolher um fornecedor

1. Liste as cinco peças de que precisa, sem marca.
2. Escreva os critérios e os pesos, e combine com a equipe.
3. Confira a região: existe perto do seu público? Há regra sobre onde o dado pode ficar?
4. Dê as notas, com fonte para cada uma.
5. Tire um critério por vez e veja se o vencedor muda.
6. Faça um teste pequeno, com alerta de gasto, na que venceu. O alerta avisa e não freia: apague tudo depois do teste.
7. Escreva em meia página como seria a saída.

## Para fazer hoje

- [ ] Escolha uma das cinco prateleiras e ache a página oficial dela nos três fornecedores.

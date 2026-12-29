# De que tamanho é um programa?

"São umas dez mil linhas." Em qual linguagem? Com quantos espaços? Quem resolve o mesmo problema com metade das linhas fez menos? Para comparar projetos, é preciso medir o que o sistema **faz**, e não o que se digitou.

**Antes de começar:** o que é um requisito, em [O que o sistema precisa fazer](/disciplinas/engenharia-de-software-ads/o-que-o-sistema-precisa-fazer).

## A ideia central: contar o que atravessa a fronteira
Desenhe uma linha em volta do sistema. Conte o que entra, o que sai e o que ele guarda. São os **pontos de função**, medida mantida pelo [IFPUG](https://ifpug.org/ifpug-standards/fpa).

| Tipo | Exemplo | Baixa | Média | Alta |
|---|---|---|---|---|
| entrada | cadastrar, mudar, apagar | 3 | 4 | 6 |
| saída | relatório com conta | 4 | 5 | 7 |
| consulta | mostrar o que está guardado | 3 | 4 | 6 |
| dados daqui | uma tabela que o sistema mantém | 7 | 10 | 15 |
| dados de fora | uma lista mantida por outro sistema | 5 | 7 | 10 |

A complexidade depende de quantos campos e quantas tabelas entram na conta. A regra completa está no manual do IFPUG. Aqui usamos a tabela já com a complexidade decidida, e os pontos são **não ajustados**: sem o fator que alguns contratos aplicam no fim.

## Exemplo completo: a rede de ferramentas

| O que é | Tipo | Complexidade | Pontos |
|---|---|---|---|
| pessoas | dados daqui | baixa | 7 |
| ferramentas | dados daqui | baixa | 7 |
| empréstimos | dados daqui | média | 10 |
| cadastrar pessoa | entrada | baixa | 3 |
| cadastrar ferramenta | entrada | baixa | 3 |
| emprestar | entrada | média | 4 |
| devolver | entrada | média | 4 |
| relatório de atrasos | saída | média | 5 |
| procurar ferramenta | consulta | baixa | 3 |
| ver pessoa | consulta | baixa | 3 |
| lista de ruas da prefeitura | dados de fora | baixa | 5 |

Total: **54** pontos.

## De pontos a horas
Ponto não é hora. A ponte é o **seu** histórico. Se os três últimos projetos deram 8, 10 e 12 horas por ponto:

- 54 × 8 = **432** horas;
- 54 × 12 = **648** horas.

Diga a faixa. E junte o que a conta não vê: conversar, migrar dados, treinar, pôr no ar.

## Uma fórmula pronta, e por que desconfiar
Sem histórico, há modelos. O mais famoso é o [COCOMO](https://en.wikipedia.org/wiki/COCOMO), de Barry Boehm, de 1981. Ele parte de **milhares de linhas** e de três tipos de projeto. Para 10 mil linhas, a versão básica diz:

| Tipo | Quando | Pessoas-mês | Meses | Pessoas |
|---|---|---|---|---|
| simples (*orgânico*) | equipe pequena, assunto conhecido | 26,9 | 8,7 | 3,1 |
| médio (*semidestacado*) | um pouco de cada | 39,5 | 9,1 | 4,4 |
| preso (*embutido*) | amarrado a aparelho, norma ou prazo rígido | 57,1 | 9,1 | 6,3 |

Duas ideias valem mais que os números:

- **dobrar o tamanho mais que dobra o esforço.** No tipo preso, 20 mil linhas pedem **2,3** vezes o esforço de 10 mil;
- **o prazo não encolhe só com gente.** A fórmula calcula o prazo, e não pergunta quantos você tem.

E três motivos para desconfiar: ninguém sabe as linhas antes de programar; os pesos vieram de 63 projetos de uma empresa só, feitos em cascata; e a sua equipe não estava lá. Use para conferir a **ordem de grandeza**. O seu histórico, mesmo pequeno, ganha dela.

A [demonstração](/laboratorio/de-que-tamanho-e-um-programa) passa de pontos a horas, soma relatórios e mostra o esforço crescer mais depressa que o tamanho.

## O que o ponto não mede
Dois sistemas com 54 pontos podem dar trabalhos bem diferentes. Um roda para dez pessoas; o outro, para um milhão. Segurança, velocidade e uso sem internet quase não mudam a contagem, e mudam muito o esforço.

E a medida estraga quando vira **meta**. Pague por ponto, e os pontos aparecem.

## Passo a passo: contar na primeira semana
1. Trace a fronteira: o que é nosso, o que é de outro.
2. Liste as tabelas que mantemos.
3. Liste o que a pessoa faz: cada ação completa conta uma vez.
4. Separe consulta de relatório: há conta no meio? É saída.
5. Escolha a complexidade e some.
6. Multiplique pelo seu histórico e dê a faixa.
7. No fim, anote as horas de verdade. É o histórico do próximo.

## Para fazer hoje
Conte os pontos de um sistema pequeno que você fez. Quantas horas levou? Eis o seu primeiro número.

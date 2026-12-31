# Separar para não multiplicar

A brinquedoteca manda três avisos: lembrete, atraso e festa. Manda por três meios: cartaz, mensagem e telefone. O Davi tinha nove classes, de `LembretePorCartaz` a `FestaPorTelefone`. A Marta pediu um quarto meio, o rádio do bairro. "São só três classes", disse o Davi, e parou para ouvir o que tinha dito.

**Para quem é.** Quem vê o número de classes, ou de objetos na memória, crescer depressa demais. **Para ir mais fundo:** a conta da herança que multiplica, no [capítulo 1](/disciplinas/padroes-de-projeto-em-java/um-nome-para-a-solucao); herdar em Java, e quando não herdar, em [Herança e polimorfismo](/disciplinas/orientacao-a-objetos/heranca-e-polimorfismo).

## A ideia central: duas multiplicações diferentes
| Padrão | O que está multiplicando | Como separar |
|---|---|---|
| **ponte** (*bridge*) | **classes**: tipo × meio | duas famílias, uma ligada à outra por um campo |
| **peso-mosca** (*flyweight*) | **objetos** na memória, quase iguais | o que é igual fica num só; o que muda vem de fora |

Nos dois, a pergunta é a mesma: **o que varia por conta própria?**

## Exemplo completo: a ponte entre o aviso e o meio
```js
const meios = {
  cartaz: (texto) => `| ${texto.toUpperCase()} |`,
  mensagem: (texto) => `> ${texto}`,
  telefone: (texto) => `"Alô! ${texto}"`,
};
class Aviso { constructor(meio) { this.meio = meio; } }
class Lembrete extends Aviso { enviar(p) { return this.meio(`${p.crianca}, o ${p.brinquedo} volta amanhã`); } }
class Atraso extends Aviso { enviar(p) { return this.meio(`${p.crianca}, sentimos falta do ${p.brinquedo}`); } }

const p = { crianca: 'Bia', brinquedo: 'urso' };
console.log(new Lembrete(meios.mensagem).enviar(p));
console.log(new Atraso(meios.telefone).enviar(p));

meios.radio = (texto) => `♪ ${texto} ♪`;
console.log(new Lembrete(meios.radio).enviar(p));
for (const [t, m] of [[3, 3], [3, 4], [5, 4]]) console.log(`${t} avisos, ${m} meios: ${t * m} classes juntas ou ${t + m} peças separadas`);
```
```tela
> Bia, o urso volta amanhã
"Alô! Bia, sentimos falta do urso"
♪ Bia, o urso volta amanhã ♪
3 avisos, 3 meios: 9 classes juntas ou 6 peças separadas
3 avisos, 4 meios: 12 classes juntas ou 7 peças separadas
5 avisos, 4 meios: 20 classes juntas ou 9 peças separadas
```

O aviso sabe **o que** dizer. O meio sabe **como** entregar. O rádio entrou com uma linha, e nenhum aviso mudou.

Esse desenho parece a estratégia: um campo guarda algo que se troca. A diferença é de tamanho e de momento. Na estratégia, troca-se **uma regra**. Na ponte, há **duas famílias** que crescem, cada uma no seu ritmo, e a separação é decidida no desenho.

O preço aparece quando as famílias não são independentes de verdade. Se o cartaz só servir para festa, e o telefone nunca puder dar atraso, a ponte vai se encher de exceções.

> **Java não compilado aqui.**

```java
interface Meio { String entregar(String texto); }

abstract class Aviso {
    private final Meio meio;
    protected Aviso(Meio meio) { this.meio = meio; }
    abstract String texto(Pedido p);
    final String enviar(Pedido p) { return meio.entregar(texto(p)); }
}
```

## O peso-mosca: mil peças, seis modelos
Um tabuleiro na tela tem 1.200 peças de montar. Cada uma tem forma, cor, desenho e posição. A forma, a cor e o desenho se repetem; a **posição** é de cada uma.

```js
let feitos = 0;
const modelos = new Map();
function modelo(forma, cor) {
  const chave = `${forma}|${cor}`;
  if (!modelos.has(chave)) { feitos++; modelos.set(chave, Object.freeze({ forma, cor, desenho: `desenho de ${forma} ${cor}` })); }
  return modelos.get(chave);
}
const formas = ['bloco', 'roda'], cores = ['azul', 'verde', 'lilás'];
const pecas = Array.from({ length: 1200 }, (_, i) => ({ x: i % 40, y: Math.floor(i / 40), modelo: modelo(formas[i % 2], cores[i % 3]) }));
console.log(pecas.length, 'peças,', feitos, 'modelos');
console.log(pecas[0].modelo === pecas[6].modelo, pecas[0].modelo === pecas[1].modelo);
```
```tela
1200 peças, 6 modelos
true false
```

Os nomes do livro ajudam: o que é compartilhado é o estado **intrínseco**; o que vem de fora é o **extrínseco**. O modelo está congelado, e isso não é enfeite. Se alguém pintasse o modelo azul de vermelho, centenas de peças mudariam de cor.

Só vale quando a memória é problema **medido**. Com cinquenta peças, a tabela de modelos custa mais atenção do que economiza.

## Passo a passo: achar o que multiplica
1. Liste os nomes das classes. Há duas palavras que se combinam (`LembretePorCartaz`)?
2. Faça a tabela: uma palavra nas linhas, outra nas colunas.
3. Todas as casas da tabela fazem sentido? Então são famílias independentes: ponte.
4. Metade das casas vazias? Não separe ainda.
5. Se o problema for memória, **meça** antes.
6. Divida os campos em dois: o que se repete e o que é de cada um.
7. Congele o que for compartilhado.

## Para fazer hoje
- [ ] Procure no seu projeto nomes de classe com duas ideias juntas. Faça a tabela e veja se ela enche.

# O defeito que vira porta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O uso normal não mostra
Um artigo de 1975 dá um motivo para manter pequena a parte que protege: um erro que abre passagem não é notado no uso normal, porque quem usa direito não experimenta o caminho errado. Só lendo com calma se acha.

**O que fazer:** separe num arquivo pequeno o código que decide quem pode o quê. Peça para outra pessoa ler esse arquivo linha por linha.

**Fonte:** [Saltzer e Schroeder, *The Protection of Information in Computer Systems*](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html)
## 2. Consertar não bastava
No Heartbleed, instalar a versão corrigida era só o começo. A falha não deixava rastro no registro, e a chave do servidor podia ter saído. Com ela, dava para ler conversas e se passar pelo site.

**O que fazer:** ao fechar uma porta, pergunte o que pode ter saído por ela. Troque chaves e senhas que estavam ao alcance, depois de instalar a correção.

**Fonte:** [Heartbleed](https://heartbleed.com/)
## 3. A gaveta do mercado
**Exemplo nosso:** no mercadinho, a gaveta do caixa emperra às vezes. É um incômodo. Um dia, descobrem que ela abre com um tapa do lado. O defeito é o mesmo, e agora é outra conversa.

**O que fazer:** olhe a lista de defeitos antigos e pequenos. Para cada um, pergunte: alguém ganharia alguma coisa com isto?

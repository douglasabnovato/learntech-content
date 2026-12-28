# Hash perfeito: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A tabela pronta antes de o programa rodar
A biblioteca `phf`, da linguagem Rust, monta tabelas com hash perfeito **durante a compilação**. O exemplo da documentação reconhece palavras de uma linguagem, como em `palavras.c`.

O custo de procurar a função fica com quem compila. Quem usa o programa já recebe a tabela pronta.

**Fonte:** documentação da [phf](https://docs.rs/phf/latest/phf/)

## 2. Milhões de chaves em poucos bits
A biblioteca CMPH, em C, cria hashes perfeitos mínimos para listas grandes e fixas. Um dos métodos dela guarda a função com cerca de 2,07 bits por chave. Para 1 milhão de chaves, são perto de 260 mil bytes.

Esse número é só da **função**. Para saber se um valor está na lista, ainda é preciso guardar as chaves e comparar.

**Fonte:** página da [CMPH](https://cmph.sourceforge.net/)

## 3. Montar devagar para ler depressa
O .NET tem um dicionário "congelado", o `FrozenDictionary`. A documentação avisa que ele custa caro para criar e é muito rápido para ler. Serve para o que se monta uma vez, quando o programa abre, e não muda mais.

A página não diz que ele usa hash perfeito. A troca é a mesma deste capítulo: trabalho antes, busca rápida depois. Ela também pede que as chaves venham de uma origem confiável, porque chaves escolhidas de propósito podem deixar a montagem lenta.

**Fonte:** Microsoft, [FrozenDictionary](https://learn.microsoft.com/en-us/dotnet/api/system.collections.frozen.frozendictionary-2)

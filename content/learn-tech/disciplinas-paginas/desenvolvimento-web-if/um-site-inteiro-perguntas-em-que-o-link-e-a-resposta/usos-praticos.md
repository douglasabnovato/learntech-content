# Um site inteiro: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O logotipo que sumiu ao publicar
A página do grêmio aparece inteira no computador do laboratório. Publicada, fica sem o logotipo. O arquivo se chama `Logo.PNG`, e a página pede `logo.png`.

O Windows trata os dois nomes como o mesmo arquivo. O Linux, muito usado em servidores, trata como dois. Combine com a turma: nomes em minúsculas, sem espaço nem acento. E inclua no teste dos links as imagens e o estilo, comparando letra por letra.

**Fonte:** [Microsoft, maiúsculas e minúsculas em nomes de arquivo, em inglês](https://learn.microsoft.com/en-us/windows/wsl/case-sensitivity)

## 2. A página que mudou de nome
O site do posto de saúde trocou `vacinas.html` por `campanha-2027.html`. O teste dos links passou, porque ele só anda por dentro do site. Mas o endereço antigo estava num cartaz, em grupos de mensagem e na página da prefeitura.

Um texto conhecido do W3C resume: endereço bom é o que não muda. Escolha nomes sem ano, sem o nome de quem fez e sem a ferramenta usada. Se precisar mudar, deixe no endereço antigo uma página que leve ao novo.

**Fonte:** [W3C, bons endereços não mudam, em inglês](https://www.w3.org/Provider/Style/URI)

## 3. O treinamento da equipe nova
**Exemplo nosso.** Um supermercado treina quem vai para o caixa com um texto de 12 páginas, que ninguém termina. A gerente troca por 10 perguntas do dia a dia: "O preço da prateleira está diferente do da tela. O que você faz?".

Cada resposta errada leva a uma página curta, com a razão. São 42 páginas, e ela escreveu um arquivo só. Quando a regra de troca mudou, foi uma linha no arquivo e o site gerado de novo.

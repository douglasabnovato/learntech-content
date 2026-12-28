# Que peça usar aqui?

Para escolher o mês, uma lista que abre. Para o ano de nascimento, outra lista, com 110 linhas. Quem nasceu em 1950 rola, rola e passa do ponto. Era só digitar quatro números.

**Antes de começar:** os critérios do [capítulo 2](/disciplinas/engenharia-de-usabilidade/o-nome-do-incomodo). Como o formulário chega ao servidor está em [Desenvolvimento Web, capítulo 6](/disciplinas/desenvolvimento-web-ads/receber-um-formulario).

## A ideia central: a pergunta escolhe a peça
Não comece pela peça. Comece pela resposta que você espera:

| A resposta é… | A peça |
|---|---|
| uma, entre poucas (até umas 6) | **botões de rádio**: tudo à vista |
| uma, entre 7 e umas 15, que a pessoa não conhece | **lista que abre** |
| uma, entre mais de 6 que a pessoa já conhece | **campo com sugestões** |
| uma, entre mais de 15 que ela não conhece | **opções em grupos, com busca** |
| várias, ou nenhuma | **caixas de marcar** |
| marcar ou não, valendo só no envio | **caixa de marcar** |
| ligar ou desligar, com efeito na hora | **chave** |
| uma data que a pessoa sabe de cor | **três campos de digitar** |
| uma data a descobrir, como "a próxima terça" | **calendário** |
| um nome, um número, um texto | **campo de digitar** |

Os limites são nossos, para ter por onde começar.

Por que rádio antes de lista? A lista esconde as opções até o clique. O sistema de design do governo britânico, que testa com o público, usa a [lista que abre só em último caso](https://design-system.service.gov.uk/components/select/), porque parte das pessoas não consegue usá-la.

## Exemplo completo: nove perguntas do posto
| Pergunta | Era | Fica | Por quê |
|---|---|---|---|
| Consulta com quem? (3 opções) | lista | botões de rádio | são poucas: mostre |
| Data de nascimento | três listas | três campos de digitar | a pessoa [sabe de cor](https://www.nngroup.com/articles/drop-down-menus/) |
| Dia da consulta | campo de digitar | calendário | precisa ver que dia da semana cai |
| Período: manhã ou tarde | caixas de marcar | botões de rádio | só cabe uma resposta |
| Tem alguma destas condições? (8) | lista | caixas de marcar | podem ser várias. Inclua "Nenhuma destas" e "Não sei": tudo vazio pode ser só descuido |
| Bairro (42) | lista | campo com sugestões | a pessoa sabe o nome |
| Unidade (12) | campo de digitar | lista que abre | ela não sabe os nomes oficiais |
| Avisar por mensagem | botão "Salvar aviso" | caixa de marcar | só vale quando a consulta for marcada; por isso, não é chave |
| Telefone | três campos | um campo de digitar | colar um número inteiro tem de funcionar |

Um campo só para o telefone, e três para a data? Sim. O telefone se copia inteiro. A data em três campos evita a dúvida entre dia e mês.

## Marcar uma opção antes?
Aqui as fontes discordam. O grupo Nielsen Norman recomenda [sempre deixar uma opção marcada](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/) nos botões de rádio. O governo britânico recomenda [não marcar nenhuma](https://design-system.service.gov.uk/components/radios/), porque a pessoa pode seguir sem perceber a pergunta.

Decida pelo estrago. "Mostrar: todas as consultas" pode vir marcado. "Tem alergia a remédio? Não" **nunca** pode: um descuido viraria um dado médico.

E ponha "Não sei" quando for uma resposta possível. Sem ela, a pessoa inventa.

## Agrupar de verdade
Quem enxerga vê que os três rádios respondem a "Com quem?". Quem ouve a tela precisa que isso esteja [escrito no código](https://www.w3.org/WAI/tutorials/forms/grouping/):

```html
<fieldset>
  <legend>Consulta com quem?</legend>
  <label><input type="radio" name="com" value="clinico"> Clínico geral</label>
  <label><input type="radio" name="com" value="dentista"> Dentista</label>
  <label><input type="radio" name="com" value="pediatra"> Pediatra</label>
</fieldset>
```

O texto dentro do `<label>` também recebe o clique. O alvo cresce sem mudar o desenho.

## Menos perguntas
A melhor peça é a que não existe. Para cada pergunta:

1. Alguém **usa** esta resposta? Quem?
2. Já sabemos? A cidade sai do CEP.
3. Precisa ser agora? O motivo da consulta pode ficar para o dia.
4. É obrigatória mesmo? Se for opcional, diga.

## Passo a passo
1. Liste as perguntas, sem desenhar.
2. Corte as que ninguém usa.
3. Diga que tipo de resposta cada uma pede.
4. Escolha a peça pela tabela.
5. Agrupe e dê nome aos grupos.
6. Preencha com a resposta mais estranha possível: nome de uma letra, de cinco sobrenomes, sem telefone.

## Para fazer hoje
Abra um formulário e ache uma lista que deveria ser outra peça.

**Referência.** Conteúdo criado a partir do estudo da disciplina de Engenharia de Usabilidade do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.

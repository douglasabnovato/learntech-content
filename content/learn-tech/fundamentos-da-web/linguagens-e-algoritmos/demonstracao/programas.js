// Os programas de exemplo: usados no seletor da página, nos exercícios e nos testes.
globalThis.Programas = {
  saudacao: { titulo: "Saudação", entradas: ["tarde"], codigo: `leia periodo
se periodo = "manhã" então
  escreva "Bom dia!"
senão
  se periodo = "tarde" então
    escreva "Boa tarde!"
  senão
    escreva "Boa noite!"
  fim_se
fim_se` },
  maior: { titulo: "O maior de dois", entradas: ["8", "13"], codigo: `leia a, b
se a > b então
  escreva "Maior: ", a
senão
  se b > a então
    escreva "Maior: ", b
  senão
    escreva "São iguais"
  fim_se
fim_se` },
  media: { titulo: "Média e aprovação", entradas: ["4", "7"], codigo: `leia nota1, nota2
media <- (nota1 + nota2) / 2
escreva "Média: ", media
se media >= 5 então
  escreva "Passou"
senão
  escreva "Não passou"
fim_se` },
  soma: { titulo: "Soma de n números", entradas: ["3", "10", "20", "5"], codigo: `leia n
soma <- 0
i <- 1
enquanto i <= n faça
  leia x
  soma <- soma + x
  i <- i + 1
fim_enquanto
escreva "Soma: ", soma` },
  fatorial: { titulo: "Fatorial", entradas: ["5"], codigo: `leia n
resultado <- 1
para i de 2 até n faça
  resultado <- resultado * i
fim_para
escreva n, "! = ", resultado` },
  par: { titulo: "Par ou ímpar", entradas: ["7"], codigo: `leia n
se n mod 2 = 0 então
  escreva "par"
senão
  escreva "ímpar"
fim_se` },
  letras: { titulo: "Contar letras", entradas: ["bom dia"], codigo: `leia frase
escreva "A frase tem ", tamanho(frase), " caracteres"` },
  dia: { titulo: "Dia da semana", entradas: ["7"], codigo: `leia dia
escolha dia
  caso 1, 7:
    escreva "Fim de semana"
  caso 2, 3, 4, 5, 6:
    escreva "Dia útil"
  outro_caso:
    escreva "Use de 1 a 7"
fim_escolha` },
  senha: { titulo: "Pedir até acertar", entradas: ["3", "9", "7"], codigo: `tentativas <- 0
repita
  leia palpite
  tentativas <- tentativas + 1
até palpite = 7
escreva "Acertou em ", tentativas` },
};

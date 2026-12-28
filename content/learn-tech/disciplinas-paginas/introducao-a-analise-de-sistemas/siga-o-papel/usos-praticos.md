# Siga o papel: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O mesmo desenho, para achar perigo
Na segurança, este desenho tem outro uso. A OWASP, comunidade que estuda a proteção de aplicações, publicou um processo que começa por ele: quem está fora, os processos, os arquivos, as setas. E acrescenta uma peça, a **fronteira de confiança**, que marca todo lugar onde o grau de confiança muda.

A seta do cliente para 1 Vender cruza a fronteira. O que chega por ela foi digitado por alguém que você não conhece. É ali que se pergunta o que pode dar errado. Quem já tem o desenho começa pela metade do caminho.

**Fonte:** [OWASP, processo de modelagem de ameaças](https://owasp.org/www-community/Threat_Modeling_Process), em inglês. A própria página se diz histórica.

## 2. Por onde passa o CPF?
**Exemplo nosso.** Uma clínica precisava dizer onde guardava o CPF das pessoas. Ninguém sabia ao certo. Seguiram as setas, a partir da recepção, e acharam cinco lugares. Dois eram planilhas que ninguém lia havia um ano. Hoje são três.

## 3. O campo que chegava e não saía
**Exemplo nosso.** O cadastro de uma biblioteca pedia o estado civil. No desenho, a seta chegava ao arquivo, e nenhuma saía dele com aquele dado. Perguntaram a todos os setores: ninguém usava. O campo saiu da tela, e o formulário ficou mais curto.

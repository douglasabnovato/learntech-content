# Recado não é ordem: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O procedimento também cola
Guardar a consulta dentro do banco, num procedimento, não resolve sozinho. A OWASP avisa: passar o valor à parte protege a chamada, e não o SQL que o procedimento monta por dentro, juntando texto.

**O que fazer:** procure, dentro dos procedimentos do banco, os que montam uma ordem com texto. Eles precisam dos mesmos dois papéis.

**Fonte:** [OWASP, prevenção de injeção de SQL](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
## 2. A exceção do Windows
No Node, chamar um programa com `execFile` não passa pelo interpretador de comandos. A documentação aponta uma exceção: no Windows, arquivos `.bat` e `.cmd` não rodam sem ele.

**O que fazer:** se o seu sistema chama um `.bat`, não passe a ele texto de fora. Chame o programa final direto, com a lista de argumentos.

**Fonte:** [Node.js 22, processos filhos](https://nodejs.org/docs/latest-v22.x/api/child_process.html)
## 3. O bolo com recado
**Exemplo nosso:** o cliente pediu por telefone: “Escreve ‘Parabéns, Lu’, em azul”. O bolo chegou com “Parabéns, Lu, em azul”. A ordem e o recado foram pela mesma linha.

**O que fazer:** num formulário, separe o campo do texto do campo das instruções. Vale para bolo, para camiseta e para consulta ao banco.

# Tentar e voltar atrás: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Escolher versões que combinam
Um projeto usa duas bibliotecas, e cada uma pede versões diferentes de uma terceira. O Cargo, que cuida das bibliotecas da linguagem Rust, escolhe uma versão, segue adiante e, se houver conflito, volta atrás e tenta a próxima. Se nenhuma combinação serve, ele avisa.

É o mesmo desenho deste capítulo: escolher, seguir, desfazer.

**Fonte:** The Cargo Book, [Dependency Resolution](https://doc.rust-lang.org/cargo/reference/resolver.html)

## 2. Uma busca de texto que trava o site
Muitos programas procuram padrões em textos tentando e voltando atrás. Alguns padrões abrem caminhos demais. A OWASP mostra um deles, `^(a+)+$`: com 16 letras `a` seguidas de um `X`, são 65.536 caminhos, e cada `a` a mais dobra o número. Quem ataca envia um texto desses, e o servidor fica preso nele.

Uma defesa é proibir a volta em parte do padrão. O Python aceita isso desde a versão 3.11, com `(?>...)` e `a++`, por exemplo.

**Fontes:** OWASP, [Regular expression Denial of Service](https://community.owasp.org/attacks/Regular_expression_Denial_of_Service_-_ReDoS); documentação do Python, [re](https://docs.python.org/3/library/re.html)

## 3. Em que ordem ler as tabelas
Uma consulta junta várias tabelas, e a ordem muda muito o tempo. Tentar todas as ordens custa K! para K tabelas: com 10, são 3.628.800. O SQLite não faz isso. A cada passo, ele guarda só alguns dos melhores caminhos e abandona os outros.

É a ideia do cavalo guiado, com mais de uma chance. É rápido, e pode não achar a melhor ordem.

**Fonte:** documentação do SQLite, [The Next-Generation Query Planner](https://www.sqlite.org/queryplanner-ng.html)

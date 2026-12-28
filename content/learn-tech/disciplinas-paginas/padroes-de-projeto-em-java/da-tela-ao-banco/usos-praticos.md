# Da tela ao banco: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A fila antes da página
Em Java na web, um filtro pode olhar o pedido, mudá-lo ou barrar a passagem. Vários filtros formam uma cadeia, numa ordem definida. O tutorial cita entrada de pessoas, registro e compressão entre os usos.

**O que fazer:** ponha num filtro o que vale para todas as páginas. Depois teste a ordem: um pedido sem entrada precisa ser recusado e também anotado.

**Fonte:** [Jakarta EE, servlets e filtros (em inglês)](https://jakarta.ee/learn/docs/jakartaee-tutorial/current/web/servlets/servlets.html)
## 2. O motivo da porta única
Martin Fowler explica por que juntar a entrada num lugar: segurança, idioma e outros cuidados são parecidos em todo pedido. Espalhados por vários objetos, acabam repetidos.

**O que fazer:** conte em quantas páginas a sua conferência de entrada está copiada. Se são três ou mais, leve-a para um lugar por onde todas passam.

**Fonte:** [Martin Fowler, Front Controller (em inglês)](https://martinfowler.com/eaaCatalog/frontController.html)
## 3. Cinco camadas para um formulário
**Exemplo nosso, inventado:** uma página com um único formulário ganhou controlador, serviço, repositório e mais duas pastas. Mudar um campo mexia em seis arquivos.

**O que fazer:** comece com duas partes: a que fala com a web e a que sabe a regra. Separe o resto quando ele crescer.

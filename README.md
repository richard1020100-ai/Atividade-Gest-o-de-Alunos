Gestão de Alunos
Projeto de estudo em HTML, CSS e JavaScript. A página permite cadastrar alunos, calcular a média de duas notas e acompanhar quantos alunos foram aprovados ou reprovados.
Como usar
1. Coloque index.html, style.css e script.js na mesma pasta e abra o index.html no navegador.
2. Preencha o nome, a idade, a turma e as duas notas. O formulário aceita idades de 0 a 120 e notas de 0 a 10, com até uma casa decimal.
3. Clique em Enviar. O aluno aparece na lista com a média e a situação.
4. Use Limpar para limpar os campos do formulário ou remover para tirar um aluno da lista exibida.
Como o JavaScript funciona
1. Seleciona os elementos da página. O document.querySelector() encontra cada elemento pelo seu ID. Por exemplo, nome guarda o campo de nome e nome.value lê o texto digitado nele.
2. Prepara o cadastro. Os contadores de alunos, aprovados e reprovados começam em zero. O array alunosListas começa vazio e guarda o nome e a turma de cada aluno cadastrado.
3. Recebe o formulário. Quando o usuário clica em Enviar, o evento submit aciona a função de cadastro. O event.preventDefault() evita que a página recarregue.
4. Verifica se o cadastro está repetido. O trim() retira os espaços do início e do fim do nome. O laço for percorre o array e compara o nome e a turma. Se os dois coincidirem, o código mostra um aviso e o return encerra aquele envio. Se passar pela verificação, o push() adiciona o nome e a turma ao array.
5. Calcula a média e define a situação. O Number() converte as notas para números. A média é (valorNota1 + valorNota2) / 2. Com média igual ou superior a 7, o aluno é aprovado e o item recebe a classe verde. Abaixo de 7, ele é reprovado e o item recebe a classe vermelho.
6. Mostra o resultado. O createElement() cria um item de lista e um botão. O textContent preenche o item com os dados do aluno. O appendChild() coloca o botão dentro do item e o item dentro da lista. A página exibe os contadores atualizados.
7. Remove o aluno da tela. Ao clicar em remover, o item.remove() retira a linha. O código diminui o total de alunos e o contador correspondente à situação daquele aluno. Se o total chegar a zero, aparece um aviso.
Exemplo de teste
Com a lista vazia, cadastre Ana, de 16 anos, na turma 1°A, com as notas 8 e 6. A média será 7 e Ana ficará aprovada. Os contadores mostrarão 1 aluno, 1 aprovado e 0 reprovados.

Se tentar cadastrar Ana outra vez na mesma turma, a página exibirá um aviso e os contadores continuarão iguais.
Comportamento da versão atual
Os dados ficam na memória enquanto a página está aberta. O botão remover atualiza a tela e os contadores, mas o nome e a turma continuam em alunosListas. Por isso, o cadastro da mesma pessoa na mesma turma continua bloqueado após a remoção. Recarregar a página reinicia a lista e os contadores.
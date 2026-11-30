      const formulario = document.querySelector("#formulario");
      const nome = document.querySelector("#nome");
      const idade = document.querySelector("#idade");
      const turma = document.querySelector("#turma");
      const nota1 = document.querySelector("#nota1");
      const nota2 = document.querySelector("#nota2");
      const alerta = document.querySelector("#alerta");
      const lista = document.querySelector("#lista");
      const total = document.querySelector("#total");
      const reprovados = document.querySelector("#reprovados");
      const aprovados = document.querySelector("#aprovados");

      let alunosReprovados = 0;
      let alunosAprovados = 0;
      let alunosTotal = 0;
      const alunosListas = [];
      formulario.addEventListener("submit", (event) => {
        event.preventDefault();

        const nomeDigitado = nome.value.trim();

        
   for(let i = 0; i < alunosListas.length;i++){
    if(alunosListas[i].nome === nomeDigitado && alunosListas[i].turma === turma.value){
      alerta.textContent = "Esse aluno ja Pertence a essa turma"
      return
    }
   }
alunosListas.push({
    nome: nomeDigitado,
    turma: turma.value
});

        const valorNota1 = Number(nota1.value);
        const valorNota2 = Number(nota2.value);
        const media = (valorNota1 + valorNota2) / 2;

        const item = document.createElement("li");

        let situacao = "";

        if (media >= 7) {
          situacao = "aprovado";
          alunosAprovados++;
          item.classList.add("verde");
        } else {
          situacao = "reprovado";
          alunosReprovados++;
          item.classList.add("vermelho");
        }

        alunosTotal++;

        item.textContent =
          "Nome: " +
          nome.value +
          " - Idade: " +
          idade.value +
          " - Turma: " +
          turma.value +
          " - Nota 1: " +
          nota1.value +
          " - Nota 2: " +
          nota2.value +
          " - Média: " +
          media +
          " - situação: " +
          situacao;

        const btn = document.createElement("button");
        btn.textContent = "remover";

        btn.addEventListener("click", () => {
          item.remove();

          let situacao = "";

          if (media >= 7) {
            situacao = "aprovado";
            alunosAprovados--;
          } else {
            situacao = "reprovado";
            alunosReprovados--;
          }

          alunosTotal--;

          if (alunosTotal === 0) {
            alerta.textContent = "Voce retirou todos os alunos meu amigo ";
          }

          total.textContent = "Total de Alunos " + alunosTotal;
          aprovados.textContent = "Total de Aprovados " + alunosAprovados;
          reprovados.textContent = "Total de Reprovados " + alunosReprovados;
        });

        item.appendChild(btn);
        lista.appendChild(item);

        total.textContent = "Total de Alunos " + alunosTotal;
        aprovados.textContent = "Total de Aprovados " + alunosAprovados;
        reprovados.textContent = "Total de Reprovados " + alunosReprovados;
        alerta.textContent = "";
      });
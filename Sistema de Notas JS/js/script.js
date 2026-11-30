function notaAlunos() {
    let prova = Number(document.getElementById("prova").value);
    let trabalho = Number(document.getElementById("trabalho").value);
    let cargahoraria = Number(document.getElementById("carga_horaria").value);
    let totalhoras = Number(document.getElementById("total_horas").value);
    
    let ResultadoLinha = document.getElementById("resultado");
    let resultado = ""; 

    let minimo_horas = cargahoraria * 0.75; 
    let notafinal = (prova * 0.8) + (trabalho * 0.2);

    if ((totalhoras >= minimo_horas) && (notafinal >= 50)) {
        resultado = "Aprovado";
    } else {
        resultado = "Reprovado";
    }

    let conceitos = "";
    if (notafinal >= 90) {
        conceitos = "A";
    } else if (notafinal >= 80) {
        conceitos = "B";
    } else if (notafinal >= 50) {
        conceitos = "C";
    } else if (notafinal >= 30) {
        conceitos = "D";
    } else if (notafinal >= 10) {
        conceitos = "E";
    } else {
        conceitos = "F";
    }

    ResultadoLinha.innerHTML = "Sua nota final é " + notafinal + 
    " conceito " + conceitos + 
    " Resultado " + resultado;
}

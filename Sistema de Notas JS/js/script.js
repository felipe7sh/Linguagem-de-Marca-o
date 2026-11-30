function notaAlunos () {
    let prova = Number(document.getElementById("prova").value);
    let trabalho = Number(document.getElementById("trabalho").value);
    let rusultado = document.getElementById("resultado")

    let notafinal = (prova * 0.8) + (trabalho * 0.2)
    console.log(notafinal)
    

    let conceitos = "";
    if (notafinal >= 90) {
        conceitos = "A"
    }

    else if (notafinal >= 80) {
        conceitos = "B"
    }

    else if (notafinal >= 50) {
        conceitos = "C"
    }

    else if (notafinal >= 30) {
        conceitos = "D"
    }

    else if (notafinal >= 10) {
        conceitos = "E"
    }

    else  {
        conceitos = "F"
    }

    rusultado.innerHTML = "Sua nota final é " + notafinal + "conceito"  + conceitos
}



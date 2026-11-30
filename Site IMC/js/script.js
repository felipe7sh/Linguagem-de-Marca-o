function calcularIMC() {
    let resultado = document.getElementById("resultado");
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let imc = peso / (altura * altura)

    if (imc < 18.5) {
        resultado.innerHTML = "Abaixo do peso";
    } 

    else if (imc < 25) {
        resultado.innerHTML = "Peso normal";
    } 

    else if (imc < 30) {
        resultado.innerHTML = "Sobrepeso";
    } 

    else if (imc < 35) {
        resultado.innerHTML = "Obesidade grau I";
    } 

    else if (imc < 40) {
        resultado.innerHTML = "Obesidade grau II";
    } 

    else {
        resultado.innerHTML = "Obesidade grau III";
    }
}
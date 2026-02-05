function calcularImc(){

    //Entrada de dados
    let peso = document.getElementById("peso").value * 1;
    let altura = document.getElementById("altura").value * 1;

    //Verifica se valores são válidos
    if (altura <=0 || peso <=0) {
        document.getElementById("resultado").textContent = "Insira valores válidos";
        return;
    }

    //Processamento
    let imc = peso / (altura * altura);
    let classificacao = "";

    //Rótulo de IMC
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal"
    }else if (imc < 30) {
        classificacao = "Sobrepeso"
    }else if (imc < 35) {
        classificacao = "Obesidade grau I"
    }else if (imc < 40) {
        classificacao = "Obesidade grau II"
    }else {
        classificacao = "Obesidade grau III"
    }

    //Saída
    document.getElementById("resultado").textContent = "IMC: " + imc.toFixed(2) + " - " + classificacao;

}

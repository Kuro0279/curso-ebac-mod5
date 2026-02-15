function IMC(){
    //inserção de dados
    let peso = document.getElementById('peso').value;
    let altura = document.getElementById('altura').value;

    //processamento de dados
    let calculoIMC = peso / (altura * altura)

    if (calculoIMC < 18.5) {
        document.getElementById("significadoIMC").textContent = "Você está muito magro"
    } else if (calculoIMC > 18.5 && calculoIMC < 24.9) {
        document.getElementById("significadoIMC").textContent = "Você está no peso ideal, parabéns"
    } else if (calculoIMC > 25 && calculoIMC < 29.9) {
        document.getElementById("significadoIMC").textContent = "Você está acima do peso"
    } else if (calculoIMC > 30 && calculoIMC < 34.9) {
        document.getElementById("significadoIMC").textContent = "Você está obeso"
    } else if (calculoIMC > 35) {
        document.getElementById("significadoIMC").textContent = "Você está com obesidade extrema"
    }

    //saída de dados
    document.getElementById("resultadoIMC").textContent = "Seu IMC é " + Math.round(calculoIMC);
}
function calcularvitorias(quantidadeVitorias, quantidadeDerrotas) {
    const saldoRanqueadas = quantidadeVitorias - quantidadeDerrotas;
    return saldoRanqueadas;
}

function classificarRanque(saldoRanqueadas) {
    let classificacao = "";

    if (saldoRanqueadas < 10) {
        console.log("Ferro");
    } 
    else if (saldoRanqueadas >= 11 && saldoRanqueadas <= 20) {
        console.log("Bronze");
    } 
    else if (saldoRanqueadas >= 21 && saldoRanqueadas <= 50) {
        console.log("Prata");
    } 
    else if (saldoRanqueadas >= 51 && saldoRanqueadas <= 80) {
        console.log("Ouro");
    } 
    else if (saldoRanqueadas >= 81 && saldoRanqueadas <= 90) {
        console.log("Diamante");
    } 
    else if (saldoRanqueadas >= 91 && saldoRanqueadas <= 100) {
        console.log("Lendário");
    } 
    else if (saldoRanqueadas >= 101) {
        console.log("Imortal");
    }  

    return classificacao;
}

let continuar = true

while(continuar){

    let quantidadeVitorias = 75
    let quantidadeDerrotas = 20

    let saldoRanqueadas = calcularvitorias(quantidadeVitorias, quantidadeDerrotas)
    classificacao = classificarRanque(saldoRanqueadas)
    console.log("O Herói tem de saldo de " + saldoRanqueadas + " está no nível de " + classificacao)

    continuar = false
}

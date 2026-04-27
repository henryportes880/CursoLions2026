//ATIVIDADE 19

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let saldo = 1000

rl.question("Digite o valor do saque:\n", (valor) => {
    if(valor <= saldo){
        saldo = saldo - valor
        console.log("Saque realizado")
        console.log("Saldo restante: " + saldo)
    } else{
        console.log("Saldo insuficiente")
    }
    rl.close()
})

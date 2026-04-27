//ATIVIDADE 07 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite um numero:\n", (numero) => {

    const nPar = numero % 2

    if (nPar == 0){
        console.log("O numero é P A R")
    } else{
        console.log("O numero é I M P A R")
    }

    rl.close()
})

//=====================================================================================================

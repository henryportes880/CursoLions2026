//ATIVIDADE 10 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const numeros = [8, 18, 28, 38, 48, 58, 68, 78, 80, 88]

rl.question("Digite um numero:\n", (numero) => {
    if(numeros.includes(Number(numero))){
        console.log("O numero ta na lista")
    } else{
        console.log("O numero nao ta na lista")
    }
    rl.close()
})

//=====================================================================================================

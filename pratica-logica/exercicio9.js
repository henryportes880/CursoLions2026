//ATIVIDADE 09 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Digite uma frase:\n", (frase) => {
    const tamanho = frase.length
    console.log("A frase tem: " + tamanho + " caracteres")
    rl.close()
})

//=====================================================================================================

//ATIVIDADE 06 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Voce gosta de café? (sim ou nao):\n", (resposta) => {

    if (resposta == "sim"){
        console.log("Que bom, café é muito bom!")
    } else{
        console.log("Tudo bem, nem todo mundo gosta de café.")
    }

    rl.close()
})

//=====================================================================================================


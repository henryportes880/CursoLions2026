//ATIVIDADE 04 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Que ano voce nasceu?:\n", (anoNasc) => {

    const anoAtual = 2026
    const idade = anoAtual - anoNasc

    console.log("voce tem: " + idade + " anos")

    rl.close()
})

//=====================================================================================================


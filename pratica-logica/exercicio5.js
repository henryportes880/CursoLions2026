//ATIVIDADE 05 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Voce tem quantos anos?:\n", (idade) => {

    if (idade >= 18){
        console.log("Voce é maior de idade porque voce tem: " + idade + " anos")
    } else{
        console.log("Voce nao é maior de idade porque voce tem: " + idade + " anos")
    }

    rl.close()
})

//=====================================================================================================

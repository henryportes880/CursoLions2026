//ATIVIDADE 01 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Qual seu nome?:\n", (nome) => {
    rl.question("Qual sua idade?:\n", (idade) => {

        console.log("Seu nome é: " + nome)
        console.log("Sua idade é: " + idade)

        rl.close()
    })
})

//=====================================================================================================
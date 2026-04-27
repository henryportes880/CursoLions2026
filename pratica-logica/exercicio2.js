//ATIVIDADE 02 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Voce tem quantos anos?:\n", (idade) => {
    rl.question("Qual seu nome?:\n", (nome) => {
        rl.question("Voce tem carteira? (sim ou nao):\n", (cnh) => {

            if (cnh == "sim" && idade >= 18){
                console.log(nome + ", você pode dirigir!, porque voce tem cnh e tem " + idade + " anos")
            } else{
                console.log(nome + ", você não pode dirigir!, porque voce nao tem cnh ou nao tem 18, ou os dois")
            }

            rl.close()
        })
    })
})

//=====================================================================================================

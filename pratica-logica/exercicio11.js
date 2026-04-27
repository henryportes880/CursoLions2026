//ATIVIDADE 11 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let numeros = []
rl.question("Digite o primeiro numero:\n", (n1) => {
    numeros.push(Number(n1))
    rl.question("Digite o segundo numero:\n", (n2) => {
        numeros.push(Number(n2))
        rl.question("Digite o terceiro numero:\n", (n3) => {
            numeros.push(Number(n3))
            let soma = 0
            numeros.forEach(numero => soma += numero)
            const media = soma / numeros.length
            console.log("A media é: " + media)
            rl.close()
        })
    })
})

//=====================================================================================================

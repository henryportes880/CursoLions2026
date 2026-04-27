//ATIVIDADE 20

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let notas = []

rl.question("Digite a primeira nota:\n", (n1) => {
    notas.push(Number(n1))
    rl.question("Digite a segunda nota:\n", (n2) => {
        notas.push(Number(n2))
        rl.question("Digite a terceira nota:\n", (n3) => {
            notas.push(Number(n3))
            rl.question("Digite a quarta nota:\n", (n4) => {

                notas.push(Number(n4))

                let soma = 0
                notas.forEach(n => soma += n)

                let media = soma / notas.length

                console.log("Media: " + media)

                if (media >= 7) {
                    console.log("Aprovado")
                } else if (media >= 5 && media < 7) {
                    console.log("Recuperação")
                } else {
                    console.log("Reprovado")
                }

                rl.close()
            })
        })
    })
})
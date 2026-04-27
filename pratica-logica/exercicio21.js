//ATIVIDADE 21

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let contatos = []

rl.question("Nome do contato 1:\n", (nome1) => {
    rl.question("Telefone:\n", (telefone1) => {
        rl.question("Cidade:\n", (cidade1) => {

            contatos.push({
                nome: nome1,
                telefone: telefone1,
                cidade: cidade1
            })

            rl.question("Nome do contato 2:\n", (nome2) => {
                rl.question("Telefone:\n", (telefone2) => {
                    rl.question("Cidade:\n", (cidade2) => {

                        contatos.push({
                            nome: nome2,
                            telefone: telefone2,
                            cidade: cidade2
                        })

                        rl.question("Nome do contato 3:\n", (nome3) => {
                            rl.question("Telefone:\n", (telefone3) => {
                                rl.question("Cidade:\n", (cidade3) => {

                                    contatos.push({
                                        nome: nome3,
                                        telefone: telefone3,
                                        cidade: cidade3
                                    })

                                    console.log("Contatos cadastrados:\n")

                                    contatos.forEach(c => {
                                        console.log("Nome: " + c.nome)
                                        console.log("Telefone: " + c.telefone)
                                        console.log("Cidade: " + c.cidade)
                                        console.log("-------------------")
                                    })

                                    rl.close()
                                })
                            })
                        })

                    })
                })
            })

        })
    })
})
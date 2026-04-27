//ATIVIDADE 22

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let carrinho = []

rl.question("Nome do produto 1:\n", (nome1) => {
    rl.question("Preço:\n", (preco1) => {
        rl.question("Quantidade:\n", (qtd1) => {

            carrinho.push({
                nome: nome1,
                preco: Number(preco1),
                quantidade: Number(qtd1)
            })

            rl.question("Nome do produto 2:\n", (nome2) => {
                rl.question("Preço:\n", (preco2) => {
                    rl.question("Quantidade:\n", (qtd2) => {

                        carrinho.push({
                            nome: nome2,
                            preco: Number(preco2),
                            quantidade: Number(qtd2)
                        })

                        rl.question("Nome do produto 3:\n", (nome3) => {
                            rl.question("Preço:\n", (preco3) => {
                                rl.question("Quantidade:\n", (qtd3) => {

                                    carrinho.push({
                                        nome: nome3,
                                        preco: Number(preco3),
                                        quantidade: Number(qtd3)
                                    })

                                    console.log("Itens no carrinho:\n")

                                    let total = 0

                                    carrinho.forEach(p => {
                                        let subtotal = p.preco * p.quantidade
                                        total += subtotal

                                        console.log("Produto: " + p.nome)
                                        console.log("Preço: " + p.preco)
                                        console.log("Quantidade: " + p.quantidade)
                                        console.log("Subtotal: " + subtotal)
                                        console.log("-------------------")
                                    })

                                    console.log("Total da compra: " + total)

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
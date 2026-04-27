//ATIVIDADE 16

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let produtos = []

// PRODUTO 1
rl.question("Digite o nome do produto 1: ", function(nome1){
    rl.question("Digite o preço: ", function(preco1){
        rl.question("Digite a quantidade: ", function(qtd1){

            produtos.push({
                nome: nome1,
                preco: Number(preco1),
                quantidade: Number(qtd1)
            })

// PRODUTO 2
rl.question("\nDigite o nome do produto 2: ", function(nome2){
    rl.question("Digite o preço: ", function(preco2){
        rl.question("Digite a quantidade: ", function(qtd2){

            produtos.push({
                nome: nome2,
                preco: Number(preco2),
                quantidade: Number(qtd2)
            })

// PRODUTO 3
rl.question("\nDigite o nome do produto 3: ", function(nome3){
    rl.question("Digite o preço: ", function(preco3){
        rl.question("Digite a quantidade: ", function(qtd3){

            produtos.push({
                nome: nome3,
                preco: Number(preco3),
                quantidade: Number(qtd3)
            })

// MOSTRAR PRODUTOS
console.log("\nLISTA DE PRODUTOS\n")

produtos.forEach(p => {
    console.log("Nome: " + p.nome)
    console.log("Preço: " + p.preco)
    console.log("Quantidade: " + p.quantidade)
    console.log("===================")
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
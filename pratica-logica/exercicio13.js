// ATIVIDADE 13 

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let livros = []
function menu() {
    console.log("\n1 - Adicionar livro")
    console.log("2 - Buscar livro por título")
    console.log("3 - Exibir todos os livros")
    console.log("4 - Sair")
    rl.question("Escolha uma opção: ", (opcao) => {
        if (opcao == 1) {
            rl.question("Digite o título do livro: ", (titulo) => {
                let livro = {
                    titulo: titulo
                }
                livros.push(livro)
                console.log("Livro adicionado com sucesso!")
                menu()
            })
        } else if (opcao == 2) {
            rl.question("Qual livro deseja buscar? ", (busca) => {
                let encontrado = false
                livros.forEach(l => {
                    if (l.titulo == busca) {
                        encontrado = true
                    }
                })
                if (encontrado) {
                    console.log("Livro encontrado")
                } else {
                    console.log("Livro não encontrado")
                }
                menu()
            })
        } else if (opcao == 3) {
            console.log("\nLivros da biblioteca:")
            if (livros.length == 0) {
                console.log("Nenhum livro cadastrado.")
            } else {
                livros.forEach(l => console.log(l.titulo))
            }
            menu()
        } else if (opcao == 4) {
            console.log("Encerrando programa...")
            rl.close()

        } else {
            console.log("Opção inválida!")
            menu()
        }
    })
}
menu()

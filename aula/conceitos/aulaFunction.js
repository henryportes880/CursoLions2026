// ======================================
// 📥 READLINE + FUNÇÕES + MENU INTERATIVO
// ======================================

// 🧠 RESUMO RÁPIDO
// Sistema com menu usando readline.
// Permite cadastrar e listar dados com funções.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - rl.question()
// - Funções separadas (organização)
// - switch para menu
// - Array para armazenar dados
// - console.table() para exibir dados
// - Recursão (menu chamando ele mesmo)

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// ======================================
// 🚀 EXEMPLO PRÁTICO: SISTEMA DE ALUNOS COM MENU
// ======================================

let alunos = []

// MENU PRINCIPAL
function menu() {
    console.log("\n📋 MENU")
    console.log("1 - Cadastrar aluno")
    console.log("2 - Listar alunos")
    console.log("3 - Encerrar")

    rl.question("Escolha uma opção: ", (opcao) => {

        switch (opcao) {
            case "1":
                cadastrarAluno()
                break

            case "2":
                listarAlunos()
                break

            case "3":
                console.log("Encerrando programa...")
                rl.close()
                break

            default:
                console.log("Opção inválida!")
                menu()
        }
    })
}

// ======================================
// 📌 FUNÇÃO: CADASTRAR ALUNO
// ======================================

function cadastrarAluno() {
    console.log("\n📝 Cadastro de Aluno")

    rl.question("Nome: ", (nome) => {
        rl.question("Idade: ", (idade) => {
            rl.question("Curso: ", (curso) => {

                const aluno = {
                    nome: nome,
                    idade: Number(idade),
                    curso: curso
                }

                alunos.push(aluno)

                console.log("✅ Aluno cadastrado!")
                menu()
            })
        })
    })
}

// ======================================
// 📌 FUNÇÃO: LISTAR ALUNOS
// ======================================

function listarAlunos() {
    console.log("\n📚 Lista de Alunos")

    if (alunos.length === 0) {
        console.log("Nenhum aluno cadastrado")
    } else {
        console.table(alunos)
    }

    menu()
}

/*
Explicação:
- menu() controla o fluxo
- switch decide o que executar
- funções separadas organizam o código
- console.table mostra dados em tabela
*/

// ======================================
// 📝 EXERCÍCIO
// ======================================

/*
Adapte o sistema para:
1. Criar um carrinho de compras
2. Opções:
   - Adicionar produto
   - Listar carrinho
   - Mostrar total
*/

// ======================================
// ✅ RESOLUÇÃO (RESUMIDA)
// ======================================

let carrinho = []

function adicionarProduto() {
    rl.question("Nome: ", (nome) => {
        rl.question("Preço: ", (preco) => {
            rl.question("Quantidade: ", (qtd) => {

                carrinho.push({
                    nome: nome,
                    preco: Number(preco),
                    quantidade: Number(qtd)
                })

                console.log("Produto adicionado!")
                menuCarrinho()
            })
        })
    })
}

function listarCarrinho() {
    if (carrinho.length === 0) {
        console.log("Carrinho vazio")
    } else {
        console.table(carrinho)
    }
    menuCarrinho()
}

function totalCarrinho() {
    let total = 0

    carrinho.forEach(p => {
        total += p.preco * p.quantidade
    })

    console.log("Total:", total)
    menuCarrinho()
}

function menuCarrinho() {
    console.log("\n🛒 MENU CARRINHO")
    console.log("1 - Adicionar produto")
    console.log("2 - Listar carrinho")
    console.log("3 - Total")
    console.log("4 - Voltar")

    rl.question("Opção: ", (op) => {
        switch (op) {
            case "1":
                adicionarProduto()
                break
            case "2":
                listarCarrinho()
                break
            case "3":
                totalCarrinho()
                break
            case "4":
                menu()
                break
            default:
                console.log("Opção inválida")
                menuCarrinho()
        }
    })
}

// INICIAR PROGRAMA
menu()
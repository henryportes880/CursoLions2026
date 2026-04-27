// ======================================
// 🐛 DEBUG + SISTEMA COMPLETO (READLINE)
// ======================================

// 🧠 RESUMO RÁPIDO
// Debug = encontrar e corrigir erros.
// Usamos console.log, validações e organização.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - console.log() → debug
// - isNaN() → validar número
// - trim() → limpar string
// - toLowerCase() → padronizar texto
// - filter() → buscar/remover
// - map() → extrair dados
// - reduce() → somar valores

// ======================================
// 💻 CONFIGURAÇÃO
// ======================================

const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let alunos = []

// ======================================
// 🚀 MENU
// ======================================

function menu() {
    console.clear()
    console.log("\n===== MENU =====")
    console.log("1 - Cadastrar")
    console.log("2 - Pesquisar")
    console.log("3 - Listar")
    console.log("4 - Excluir")
    console.log("5 - Maior Nota")
    console.log("6 - Média")
    console.log("0 - Sair")

    rl.question("Opção: ", (op) => {
        switch (op) {
            case "1": cadastrar(); break
            case "2": pesquisar(); break
            case "3": listar(); break
            case "4": excluir(); break
            case "5": maiorNota(); break
            case "6": media(); break
            case "0":
                console.log("Encerrando...")
                rl.close()
                break
            default:
                console.log("Opção inválida")
                setTimeout(menu, 1000)
        }
    })
}

// ======================================
// 🐛 CADASTRAR (COM DEBUG)
// ======================================

function cadastrar() {
    rl.question("Nome: ", (nome) => {
        rl.question("Idade: ", (idade) => {
            rl.question("Curso: ", (curso) => {
                rl.question("Nota: ", (nota) => {

                    // DEBUG
                    console.log("DEBUG:", nome, idade, curso, nota)

                    if (isNaN(idade) || isNaN(nota)) {
                        console.log("Erro: idade/nota inválida")
                        return setTimeout(cadastrar, 1000)
                    }

                    alunos.push({
                        nome: nome.trim(),
                        idade: Number(idade),
                        curso: curso.trim(),
                        nota: Number(nota)
                    })

                    console.log("Aluno cadastrado!")
                    setTimeout(menu, 1000)
                })
            })
        })
    })
}

// ======================================
// 🔍 PESQUISAR
// ======================================

function pesquisar() {
    rl.question("Nome: ", (busca) => {

        const res = alunos.filter(a =>
            a.nome.toLowerCase().includes(busca.toLowerCase())
        )

        console.log("DEBUG RESULTADO:", res)

        res.length === 0
            ? console.log("Nenhum encontrado")
            : console.table(res)

        setTimeout(menu, 1000)
    })
}

// ======================================
// 📋 LISTAR
// ======================================

function listar() {
    console.log("\nLista:")

    console.log("DEBUG ARRAY:", alunos)

    alunos.length === 0
        ? console.log("Vazio")
        : console.table(alunos)

    setTimeout(menu, 1000)
}

// ======================================
// ❌ EXCLUIR
// ======================================

function excluir() {
    rl.question("Nome: ", (nome) => {

        const antes = alunos.length

        alunos = alunos.filter(a =>
            a.nome.toLowerCase() !== nome.toLowerCase()
        )

        console.log("DEBUG ANTES:", antes)
        console.log("DEBUG DEPOIS:", alunos.length)

        alunos.length < antes
            ? console.log("Removido")
            : console.log("Não encontrado")

        setTimeout(menu, 1000)
    })
}

// ======================================
// 🏆 MAIOR NOTA
// ======================================

function maiorNota() {
    if (alunos.length === 0) {
        console.log("Sem alunos")
    } else {
        const maior = Math.max(...alunos.map(a => a.nota))

        console.log("DEBUG NOTAS:", alunos.map(a => a.nota))

        console.log("Maior:", maior)
        console.table(alunos.filter(a => a.nota === maior))
    }

    setTimeout(menu, 1000)
}

// ======================================
// 📊 MÉDIA
// ======================================

function media() {
    if (alunos.length === 0) {
        console.log("Sem alunos")
    } else {
        const soma = alunos.reduce((t, a) => t + a.nota, 0)

        console.log("DEBUG SOMA:", soma)

        const media = soma / alunos.length

        console.log("Média:", media.toFixed(2))
    }

    setTimeout(menu, 1000)
}

// ======================================
// 📝 EXERCÍCIO EXTRA (NO MESMO ARQUIVO)
// ======================================

/*
Adicione:
7 - Mostrar alunos aprovados (nota >= 6)
*/

function aprovados() {
    const lista = alunos.filter(a => a.nota >= 6)

    console.log("DEBUG APROVADOS:", lista)

    lista.length === 0
        ? console.log("Nenhum aprovado")
        : console.table(lista)

    setTimeout(menu, 1000)
}

/*
Para usar:
Adicionar no menu:

case "7": aprovados(); break
*/

// ======================================
// 🚀 INÍCIO
// ======================================

menu()
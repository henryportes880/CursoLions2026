// ======================================
// 🔀 SWITCH CASE (ALTERNATIVA AO IF/ELSE)
// ======================================

// 🧠 RESUMO RÁPIDO
// switch é usado quando temos várias condições fixas.
// Substitui vários if/else deixando o código mais organizado.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - switch(variavel)
// - case → condição
// - break → evita executar outros casos
// - default → caso nenhum seja verdadeiro
// - Pode usar switch(true) para condições

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

const valor = 2

switch (valor) {
    case 1:
        console.log("Opção 1")
        break
    case 2:
        console.log("Opção 2")
        break
    default:
        console.log("Opção inválida")
}

// ======================================
// 🚀 EXEMPLO 1: GÊNERO DE FILME
// ======================================

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

readline.question('Escolha um gênero (acao, comedia, terror, animacao): ', (filme) => {

    switch (filme.toLowerCase()) {
        case 'acao':
            console.log("Sala 1")
            break
        case 'comedia':
            console.log("Sala 2")
            break
        case 'terror':
            console.log("Sala 3")
            break
        case 'animacao':
            console.log("Sala 4")
            break
        default:
            console.log("Gênero desconhecido")
    }

    readline.close()
})

/*
Explicação:
- toLowerCase() evita erro com maiúsculas
- break impede execução dos próximos cases
*/

// ======================================
// 🚀 EXEMPLO 2: NOTAS (switch com condição)
// ======================================

const readline2 = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

readline2.question('Digite a nota: ', (entrada) => {

    const nota = Number(entrada)

    switch (true) {
        case (nota >= 90 && nota <= 100):
            console.log("A - Passou")
            break
        case (nota >= 80):
            console.log("B - Passou")
            break
        case (nota >= 70):
            console.log("C - Passou")
            break
        case (nota >= 60):
            console.log("D - Reprovou")
            break
        case (nota >= 0):
            console.log("F - Reprovou")
            break
        default:
            console.log("Nota inválida")
    }

    readline2.close()
})

/*
Explicação:
- switch(true) permite usar condições
- Cada case vira uma condição booleana
*/

// ======================================
// 🚀 EXEMPLO 3: CÓDIGO DE PRODUTO
// ======================================

const readline3 = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
})

readline3.question('Digite um código (A1, B2, C3): ', (codigo) => {

    switch (codigo.toUpperCase()) {
        case "A1":
            console.log("Você escolheu: Batata Chips")
            break
        case "B2":
            console.log("Você escolheu: Amendoim")
            break
        case "C3":
            console.log("Você escolheu: Refrigerante")
            break
        default:
            console.log("Código inválido")
    }

    readline3.close()
})

/*
Explicação:
- toUpperCase() padroniza entrada
- switch compara valores exatos
*/

// ======================================
// 📝 EXERCÍCIO
// ======================================

/*
Crie um sistema que:
1. Receba um dia da semana (1 a 7)
2. Mostre:
   1 → Domingo
   2 → Segunda
   ...
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

const dia = 3

switch (dia) {
    case 1:
        console.log("Domingo")
        break
    case 2:
        console.log("Segunda")
        break
    case 3:
        console.log("Terça")
        break
    case 4:
        console.log("Quarta")
        break
    case 5:
        console.log("Quinta")
        break
    case 6:
        console.log("Sexta")
        break
    case 7:
        console.log("Sábado")
        break
    default:
        console.log("Dia inválido")
}

/*
Explicação:
- Cada número representa um dia
- default cobre erros
*/
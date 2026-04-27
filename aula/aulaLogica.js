// ======================================
// ⚖️ CONDICIONAIS COM OPERADORES LÓGICOS
// ======================================

// 🧠 RESUMO RÁPIDO
// Usamos if/else com operadores lógicos para tomar decisões.
// Principais operadores: && (E), || (OU), ! (NÃO).

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - && → todas as condições devem ser verdadeiras
// - || → pelo menos uma condição verdadeira
// - ! → inverte valor (true → false)
// - Comparações: >, <, >=, <=, ===
// - Sempre retorna true ou false

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

const idade = 18
const temCarteira = true

if (idade >= 18 && temCarteira) {
    console.log("Pode dirigir")
} else {
    console.log("Não pode dirigir")
}

// ======================================
// 🚀 EXEMPLOS PRÁTICOS
// ======================================

// 🛒 VALOR DA COMPRA
const saldoConta = 100
const valorCompra = 99

if (valorCompra > saldoConta) {
    console.log("Falta dinheiro")
} else {
    console.log("Consegue comprar")
}

// 🚗 DIRIGIR
let idade1 = 18
const carteira = true

if (idade1 >= 18 && carteira) {
    console.log("Você pode dirigir")
} else {
    console.log("Você não pode dirigir")
}

// 🎉 FESTA
const idade2 = 11
let comResponsaveis = true

if (idade2 < 18 && comResponsaveis) {
    console.log("Pode ir na festa com responsável")
} else {
    console.log("Pode ir na festa")
}

// 🔢 INTERVALO
const numero = 51

if (numero >= 10 && numero <= 50) {
    console.log("Seu número está dentro")
} else {
    console.log("Seu número está fora")
}

// 📦 ESTOQUE
const saldo = 100
let estoque = true

if (saldo >= 101 && estoque) {
    console.log("Pode comprar")
} else {
    console.log("Não pode comprar")
}

// 🗳️ VOTO
const idadeVoto = 16
let titulo = false

if (idadeVoto >= 16 && titulo) {
    console.log("Pode votar")
} else {
    console.log("Não pode votar")
}

/*
Explicação:
- && exige que todas as condições sejam verdadeiras
- Se uma for false → tudo vira false
*/

// ======================================
// 📝 EXERCÍCIO
// ======================================

/*
Crie um programa que:
1. Verifique se uma pessoa pode entrar em um cinema
Regras:
- Idade >= 16 OU
- Está acompanhado
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

const idadeCinema = 14
const acompanhado = true

if (idadeCinema >= 16 || acompanhado) {
    console.log("Pode entrar no cinema")
} else {
    console.log("Não pode entrar")
}

/*
Explicação:
- || → apenas uma condição precisa ser verdadeira
*/

// ======================================
// 📝 EXERCÍCIO EXTRA
// ======================================

/*
Crie um sistema de login:
- Usuário correto: "admin"
- Senha correta: "1234"
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

const usuario = "admin"
const senha = "1234"

if (usuario === "admin" && senha === "1234") {
    console.log("Login realizado")
} else {
    console.log("Usuário ou senha incorretos")
}

/*
Explicação:
- === compara valor e tipo
- && garante que ambos estejam corretos
*/
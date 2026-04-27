// ======================================
// 🔁 ESTRUTURAS DE REPETIÇÃO (LOOPS)
// ======================================

// 🧠 RESUMO RÁPIDO
// Loops repetem ações automaticamente.
// Principais: for, while, do...while, forEach.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - for → quando sabe quantas vezes vai repetir
// - while → repete enquanto condição for true
// - do...while → executa pelo menos 1 vez
// - forEach → percorre arrays
// - i++ → incremento
// - i += 1 → mesma coisa

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

// FOR
for (let i = 0; i < 5; i++) {
    console.log(i)
}

// WHILE
let contador = 0
while (contador < 5) {
    console.log(contador)
    contador++
}

// DO WHILE
let x = 0
do {
    console.log(x)
    x++
} while (x < 5)

// FOREACH
const lista = [1, 2, 3]
lista.forEach(item => console.log(item))

// ======================================
// 🚀 EXEMPLOS PRÁTICOS
// ======================================

// Contando de 60 até 80
for (let i = 60; i < 81; i++) {
    console.log(i)
}

// Outro for
for (let i = 0; i <= 5; i++) {
    console.log(i + " segundo for")
}

// While (corrigido)
let horas = 11
while (horas < 12) {
    console.log("Bom dia")
    horas++
}

// Do while
do {
    console.log("Bom dia")
    horas++
} while (horas < 12)

// forEach com array
let horasArr = [11, 12, 13]
horasArr.forEach(h => console.log(h))

/*
Explicação:
- for → controle total
- while → depende da condição
- do while → executa pelo menos 1 vez
- forEach → percorre array direto
*/

// ======================================
// 📝 EXERCÍCIO: TABUADA
// ======================================

/*
Crie um programa que:
1. Peça um número
2. Mostre a tabuada desse número (0 até 10)
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Digite qual tabuada você deseja:\n', (numero) => {

    numero = Number(numero)

    for (let i = 0; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`)
    }

    rl.close()
})

/*
Explicação:
- for controla de 0 até 10
- multiplicamos numero * i
- template string melhora saída
*/

// ======================================
// 📝 EXERCÍCIO EXTRA
// ======================================

/*
Mostre apenas números pares de 0 até 20
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

for (let i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i)
    }
}

/*
Explicação:
- % 2 === 0 → número par
*/
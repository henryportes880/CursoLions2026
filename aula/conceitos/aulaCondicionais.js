// ======================================
// 📊 CONDICIONAIS + OPERAÇÕES BÁSICAS
// ======================================

// 🧠 RESUMO RÁPIDO
// Usamos operadores e if/else para tomar decisões no código.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - if / else para decisões
// - Operadores:
//   + (soma)
//   / (divisão)
//   % (resto da divisão)
// - Comparação:
//   >=, >, <, ==
// - Sempre retorna true ou false

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

const valor = 10

if (valor > 5) {
    console.log("Maior que 5")
} else {
    console.log("Menor ou igual a 5")
}

// ======================================
// 🚀 EXEMPLO 1: MÉDIA
// ======================================

const n1 = 8
const n2 = 8
const n3 = 2

// Soma das notas
const soma = n1 + n2 + n3

// Cálculo da média
const media = soma / 3

console.log("Média:", media)

// Verificação de aprovação
if (media >= 6) {
    console.log("Aprovado")
} else {
    console.log("Reprovado")
}

/*
Explicação:
- Somamos as notas
- Dividimos por 3
- Se média >= 6 → aprovado
*/

// ======================================
// 🚀 EXEMPLO 2: PAR OU ÍMPAR
// ======================================

const numero = 9

if (numero % 2 === 0) {
    console.log("O número é PAR")
} else {
    console.log("O número é ÍMPAR")
}

/*
Explicação:
- % retorna o resto da divisão
- Se resto = 0 → par
*/

// ======================================
// 🚀 EXEMPLO 3: POSITIVO OU NEGATIVO
// ======================================

const valorNumero = 80

if (valorNumero > 0) {
    console.log("O número é positivo")
} else {
    console.log("O número é negativo")
}

/*
Explicação:
- > 0 → positivo
- <= 0 → negativo
*/

// ======================================
// 📝 EXERCÍCIO 1
// ======================================

/*
Crie um programa que:
1. Receba 3 notas
2. Calcule a média
3. Mostre:
   - "Aprovado" se >= 7
   - "Recuperação" se >= 5
   - "Reprovado" se < 5
*/

const a = 6
const b = 5
const c = 4

const somaNotas = a + b + c
const mediaFinal = somaNotas / 3

if (mediaFinal >= 7) {
    console.log("Aprovado")
} else if (mediaFinal >= 5) {
    console.log("Recuperação")
} else {
    console.log("Reprovado")
}

/*
Explicação:
- else if permite múltiplas condições
*/

// ======================================
// 📝 EXERCÍCIO 2
// ======================================

/*
Crie um programa que:
1. Receba um número
2. Verifique:
   - Se é positivo/negativo
   - Se é par/ímpar
*/

const num = -3

// Positivo ou negativo
if (num >= 0) {
    console.log("Positivo")
} else {
    console.log("Negativo")
}

// Par ou ímpar
if (num % 2 === 0) {
    console.log("Par")
} else {
    console.log("Ímpar")
}

/*
Explicação:
- Dá pra usar vários if separados
- Cada condição é independente
*/
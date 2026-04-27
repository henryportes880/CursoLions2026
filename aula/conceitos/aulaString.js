// ======================================
// 📝 STRINGS: CONCATENAÇÃO vs INTERPOLAÇÃO
// ======================================

// 🧠 RESUMO RÁPIDO
// Podemos juntar textos com + (concatenação)
// ou usar template string `${}` (interpolação).

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - "+" → concatena strings
// - "," → separa valores no console.log
// - `${}` → insere variável dentro da string
// - Template string usa crase `
// - Mais moderno: interpolação

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

let nome = "João"

// Concatenação
console.log("Olá " + nome)

// Interpolação
console.log(`Olá ${nome}`)

// ======================================
// 🚀 EXEMPLOS PRÁTICOS
// ======================================

let usuario = "Maria"

// CONCATENAÇÃO (+)
console.log("Boa noite, " + usuario)

// CONCATENAÇÃO COM VÍRGULA (,)
console.log("Boa noite,", usuario)

// INTERPOLAÇÃO (template string)
console.log(`Boa noite ${usuario}`)

/*
Explicação:
- "+" junta tudo em uma string
- "," separa argumentos no console.log
- `${}` insere variável diretamente
*/

// ======================================
// 📝 EXERCÍCIO
// ======================================

/*
Crie:
- nome
- idade

Mostre:
"Meu nome é X e tenho Y anos"
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

let nomePessoa = "Carlos"
let idade = 20

// Forma 1 (concatenação)
console.log("Meu nome é " + nomePessoa + " e tenho " + idade + " anos")

// Forma 2 (interpolação - MELHOR)
console.log(`Meu nome é ${nomePessoa} e tenho ${idade} anos`)

/*
Explicação:
- Interpolação deixa o código mais limpo
- Muito usada em prova
*/

// ======================================
// 📝 EXERCÍCIO EXTRA
// ======================================

/*
Crie:
- produto
- preço

Mostre:
"Produto: X - Preço: Y"
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

let produto = "Arroz"
let preco = 5

console.log(`Produto: ${produto} - Preço: ${preco}`)

/*
Explicação:
- Template string facilita formatação
*/
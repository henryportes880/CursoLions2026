// ======================================
// 📦 ARRAYS NO NODE.JS
// ======================================

// 🧠 RESUMO RÁPIDO
// Arrays armazenam vários valores em uma única variável.
// Índices começam em 0.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - Acessar: array[indice]
// - Adicionar: push()
// - Remover: splice()
// - Buscar: includes()
// - Posição: indexOf()
// - Tamanho: length
// - Loop: for

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

const numeros = [10, 20, 30, 40, 50]

// Acessar elemento
console.log(numeros[0])

// Adicionar elemento
numeros.push(60)

// Remover (posição, quantidade)
numeros.splice(1, 2)

// Verificar existência
console.log(numeros.includes(20))

// Posição de um valor
console.log(numeros.indexOf(40))

// Tamanho do array
console.log(numeros.length)

// Loop
for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i])
}

// ======================================
// 🚀 EXEMPLO PRÁTICO
// ======================================

const lista = [10, 20, 30, 40, 50]

// Comparação entre valores
if (lista[4] > lista[2]) {
    console.log("Maior:", lista[4])
} else {
    console.log("Maior:", lista[2])
}

// Adicionando elemento
lista.push(60)

// Removendo elementos
lista.splice(1, 2)

// Verificando se existe
if (lista.includes(20)) {
    console.log("20 está no array")
}

// Mostrando posição
console.log("Posição do 40:", lista.indexOf(40))

// Mostrando tamanho
console.log("Tamanho:", lista.length)

// ======================================
// 📝 EXERCÍCIO 1
// ======================================

/*
Crie um array com nomes de 3 pessoas.
Depois:
1. Mostre todos usando for
2. Mostre uma frase com os nomes
*/

const pessoas = ["Joice", "Fulano", "Henry"]

// Mostrar todos
for (let i = 0; i < pessoas.length; i++) {
    console.log(pessoas[i])
}

// Frase formatada
console.log(`Meu nome é ${pessoas[0]}, e meus colegas são ${pessoas[1]} e ${pessoas[2]}.`)

/*
Explicação:
- for percorre o array
- length controla o tamanho
- Template string facilita texto
*/

// ======================================
// 📝 EXERCÍCIO 2
// ======================================

/*
Crie uma lista de compras e mostre todos os itens usando for.
*/

const listaDeCompra = ["arroz", "feijao", "macarrao", "carne"]

for (let i = 0; i < listaDeCompra.length; i++) {
    console.log(`Item: ${listaDeCompra[i]}`)
}

/*
Explicação:
- i é o índice
- listaDeCompra[i] acessa cada item
*/
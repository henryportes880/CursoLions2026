// ======================================
// 🚗 OBJETOS NO JAVASCRIPT (NODE.JS)
// ======================================

// 🧠 RESUMO RÁPIDO
// Objetos armazenam dados em formato chave: valor.
// Usados para representar coisas do mundo real.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - Estrutura: { chave: valor }
// - Acessar: objeto.chave
// - Alterar: objeto.chave = novoValor
// - Adicionar: objeto.novaChave = valor
// - Pode ter vários tipos (string, number, boolean)

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

const pessoa = {
    nome: "Henry",
    idade: 17
}

// Acessando propriedades
console.log(pessoa.nome)

// Alterando valor
pessoa.idade = 18

// Adicionando nova propriedade
pessoa.cidade = "Ponta Grossa"

// ======================================
// 🚀 EXEMPLO PRÁTICO
// ======================================

let carro = {
    fabricante: "Ford",
    ano: 1980,
    modelo: "Caminhonete",
    cor: "Preto"
}

// Mostrando objeto completo
console.log("Seu carro é:")
console.log(carro)

// Acessando propriedades específicas
console.log(`Fabricante: ${carro.fabricante}`)
console.log(`Modelo: ${carro.modelo}`)
console.log(`Ano: ${carro.ano}`)
console.log(`Cor: ${carro.cor}`)

/*
Explicação:
- carro.fabricante acessa o valor
- Template string melhora visual
*/

// ======================================
// 📝 EXERCÍCIO
// ======================================

/*
Crie um objeto "aluno" com:
- nome
- idade
- curso

Depois:
1. Mostre os dados formatados
2. Adicione uma nova propriedade: nota
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

const aluno = {
    nome: "João",
    idade: 16,
    curso: "Informática"
}

// Mostrando dados
console.log(`Nome: ${aluno.nome}`)
console.log(`Idade: ${aluno.idade}`)
console.log(`Curso: ${aluno.curso}`)

// Adicionando nova propriedade
aluno.nota = 9

console.log(`Nota: ${aluno.nota}`)

/*
Explicação:
- Podemos adicionar propriedades depois
- Objeto é dinâmico
*/

// ======================================
// 📝 EXERCÍCIO EXTRA
// ======================================

/*
Crie um objeto produto com:
- nome
- preço
- quantidade

Mostre o valor total (preço * quantidade)
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

const produto = {
    nome: "Arroz",
    preco: 5,
    quantidade: 3
}

const total = produto.preco * produto.quantidade

console.log(`Produto: ${produto.nome}`)
console.log(`Total: ${total}`)

/*
Explicação:
- Acessamos propriedades para cálculo
*/
// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 08 - OBJETOS LITERAIS
// ======================================
// Foco: Como criar objetos {chave: valor} e usá-los dentro de Arrays.

// ------------------------------------------------------------
// 1. CRIANDO UM OBJETO SIMPLES (Baseado no Ex 03)
// ------------------------------------------------------------
let aluno = {
    nome: "Henry Portes",
    idade: 17,
    curso: "Informática"
};

// Aceder às propriedades usando o ponto (.)
console.log("--- DADOS DO ALUNO ---");
console.log(`Nome: ${aluno.nome}`);
console.log(`Idade: ${aluno.idade} anos`);

// ------------------------------------------------------------
// 2. ARRAY DE OBJETOS (O padrão mais usado na prova!)
// ------------------------------------------------------------
// O professor adora pedir para guardar vários objetos numa lista.

let carrinho = [];

// Adicionando objetos diretamente na lista (.push)
carrinho.push({
    nome: "Teclado",
    preco: 150,
    quantidade: 2
});

carrinho.push({
    nome: "Rato",
    preco: 50,
    quantidade: 1
});

// ------------------------------------------------------------
// 3. LISTANDO OS OBJETOS E CALCULANDO TOTAIS (Baseado no Ex 22)
// ------------------------------------------------------------
console.log("\n--- CARRINHO DE COMPRAS ---");

let totalCompra = 0;

carrinho.forEach(produto => {
    // Cálculo do subtotal do produto (preço * quantidade)
    let subtotal = produto.preco * produto.quantidade;
    totalCompra += subtotal; // Soma ao total geral

    console.log(`Produto: ${produto.nome}`);
    console.log(`Preço: R$ ${produto.preco.toFixed(2)} | Qtd: ${produto.quantidade}`);
    console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`);
    console.log("-----------------------");
});

console.log(`\nVALOR TOTAL DA COMPRA: R$ ${totalCompra.toFixed(2)}`);
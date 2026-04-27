// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 15 - MÉTODOS VIPS DE ARRAYS
// ======================================
// Foco: filter, map e reduce (Programação Funcional).

// Base de Dados de Exemplo
let carrinhoDeCompras = [
    { id: 1, nome: "Teclado", preco: 150, categoria: "Eletrônicos" },
    { id: 2, nome: "Caderno", preco: 20, categoria: "Papelaria" },
    { id: 3, nome: "Rato", preco: 80, categoria: "Eletrônicos" },
    { id: 4, nome: "Caneta", preco: 5, categoria: "Papelaria" }
];

// ------------------------------------------------------------
// 1. FILTER() -> Filtra os dados através de uma condição
// ------------------------------------------------------------
// Exemplo: Quero apenas os produtos que sejam da categoria "Eletrônicos"

let apenasEletronicos = carrinhoDeCompras.filter(produto => produto.categoria === "Eletrônicos");

console.log("=== APENAS ELETRÓNICOS (Filter) ===");
console.table(apenasEletronicos);


// ------------------------------------------------------------
// 2. MAP() -> Transforma ou extrai dados de um Array
// ------------------------------------------------------------
// Exemplo: O fornecedor quer apenas uma lista com os nomes dos produtos, sem o preço ou categoria.

let nomesDosProdutos = carrinhoDeCompras.map(produto => produto.nome);

console.log("\n=== NOME DOS PRODUTOS (Map) ===");
console.log(nomesDosProdutos); // Retorna: [ 'Teclado', 'Caderno', 'Rato', 'Caneta' ]


// Outro Exemplo com MAP: Aplicar 10% de desconto em todos os preços
let precosComDesconto = carrinhoDeCompras.map(produto => {
    return {
        nome: produto.nome,
        precoOriginal: produto.preco,
        precoComDesconto: produto.preco * 0.9
    };
});

console.log("\n=== PREÇOS COM DESCONTO (Map) ===");
console.table(precosComDesconto);


// ------------------------------------------------------------
// 3. REDUCE() -> Reduz o Array a um único valor (Somas e Totais)
// ------------------------------------------------------------
// Exemplo: Qual é o valor total da compra do carrinho?
// "soma" é o acumulador, "produto" é o item atual. O "0" no final é onde a soma começa.

let valorTotal = carrinhoDeCompras.reduce((soma, produto) => {
    return soma + produto.preco;
}, 0);

console.log("\n=== VALOR TOTAL DA COMPRA (Reduce) ===");
console.log(`O valor total é: R$ ${valorTotal.toFixed(2)}`);
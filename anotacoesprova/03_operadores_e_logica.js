// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 03 - OPERADORES E LÓGICA (IF/ELSE)
// ======================================
// Foco: Como tomar decisões baseadas em múltiplas condições.

// ------------------------------------------------------------
// 1. OPERADORES LÓGICOS PRINCIPAIS
// ------------------------------------------------------------
// && (E)  -> TODAS as condições precisam ser verdadeiras.
// || (OU) -> PELO MENOS UMA condição precisa ser verdadeira.
// ===     -> Verifica se é igual (Use sempre três iguais para evitar erros).

// ------------------------------------------------------------
// 2. EXERCÍCIO: CNH E IDADE (Baseado no Ex 2)
// ------------------------------------------------------------
let nomePessoa = "Henry";
let idadePessoa = 18;
let temCnh = "sim"; 

// Usamos && porque as duas coisas são obrigatórias
if (temCnh === "sim" && idadePessoa >= 18) {
    console.log(`${nomePessoa}, você pode dirigir!`);
} else {
    console.log(`${nomePessoa}, você não pode dirigir. Falta CNH ou idade.`);
}

// ------------------------------------------------------------
// 3. EXERCÍCIO: SISTEMA DE LOGIN (Baseado no Ex 17)
// ------------------------------------------------------------
const usuarioCorreto = "ps";
const senhaCorreta = "lions";

let usuarioDigitado = "ps";
let senhaDigitada = "lions";

// O login só dá certo se o usuário E a senha baterem
if (usuarioDigitado === usuarioCorreto && senhaDigitada === senhaCorreta) {
    console.log("\nLogin realizado com sucesso!");
} else {
    console.log("\nUsuário ou senha incorretos.");
}

// ------------------------------------------------------------
// 4. EXERCÍCIO: CAIXA ELETRÔNICO / SALDO (Baseado no Ex 19)
// ------------------------------------------------------------
let saldoConta = 1000;
let valorSaque = 300;

// Só saca se o valor que quer tirar for menor ou igual ao que tem na conta
if (valorSaque <= saldoConta) {
    saldoConta = saldoConta - valorSaque; // Tira o dinheiro da conta
    console.log(`\nSaque de R$ ${valorSaque} realizado.`);
    console.log(`Saldo restante: R$ ${saldoConta}`);
} else {
    console.log("\nSaldo insuficiente para o saque.");
}
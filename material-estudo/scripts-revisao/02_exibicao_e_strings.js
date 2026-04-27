// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 02 - EXIBIÇÃO E STRINGS
// ======================================
// Foco: Como exibir dados no terminal e manipular textos.

// ------------------------------------------------------------
// 1. CONCATENAÇÃO (Juntar textos com o operador +)
// ------------------------------------------------------------
let nome = "Henry";
let curso = "Informática";

console.log("Olá " + nome + ", você está no curso de " + curso + ".");

// ------------------------------------------------------------
// 2. INTERPOLAÇÃO (Template Strings usando Crase ` ` )
// ------------------------------------------------------------
// DICA DE PROVA: Essa é a forma mais fácil e que dá menos erro!
let idade = 17;

console.log(`O aluno ${nome} tem ${idade} anos e faz ${curso}.`);

// ------------------------------------------------------------
// 3. TAMANHO DE UMA STRING (Exatamente como na Atividade 9)
// ------------------------------------------------------------
let frase = "Javascript é legal";
let tamanho = frase.length;

console.log(`A frase "${frase}" tem: ${tamanho} caracteres.`);

// ------------------------------------------------------------
// 4. MÉTODOS DE LIMPEZA E PADRONIZAÇÃO (Essencial para Menus)
// ------------------------------------------------------------
// toLowerCase() -> Deixa tudo minúsculo (ajuda na hora do if)
// toUpperCase() -> Deixa tudo maiúsculo
// trim() -> Tira os espaços antes e depois do texto

let entradaDigitada = "   SaIr   ";

// Limpando a entrada para não dar erro na verificação
let entradaLimpa = entradaDigitada.trim().toLowerCase();

if (entradaLimpa === "sair") {
    console.log("Você escolheu fechar o programa.");
}

// ------------------------------------------------------------
// 5. EXIBINDO ARRAYS/OBJETOS DE FORMA BONITA
// ------------------------------------------------------------
let alunos = [
    { nome: "Henry", nota: 10 },
    { nome: "João", nota: 8 }
];

console.log("\nUsando console.table() para ver a lista de alunos:");
console.table(alunos);

// ------------------------------------------------------------
// EXERCÍCIO RÁPIDO (Da sua Atividade 1 e 4 combinadas)
// ------------------------------------------------------------
let anoNascimento = 2009;
let anoAtual = 2026;
let idadeCalculada = anoAtual - anoNascimento;

console.log(`\nCálculo de idade: Você nasceu em ${anoNascimento}, então tem ${idadeCalculada} anos.`);

// ------------------------------------------------------------
// 6. MÉTODOS AVANÇADOS QUE SALVAM NA PROVA
// ------------------------------------------------------------

let email = "aluno@ifpr.edu.br";

// .includes() -> Verifica se a string contém um texto específico (retorna true ou false)
if (email.includes("@")) {
    console.log("Email válido! Contém '@'.");
}

let preco = "R$ 50.00";
// .replace() -> Troca uma parte do texto por outra (ex: trocar ponto por vírgula)
let precoBR = preco.replace(".", ",");
console.log(`Preço formatado: ${precoBR}`); // Fica "R$ 50,00"

let nomeCompleto = "Henry Portes";
// .split() -> Corta a string e transforma em um array de palavras
let partesDoNome = nomeCompleto.split(" "); 
console.log(`Primeiro nome: ${partesDoNome[0]}`); // Fica "Henry"
console.log(`Sobrenome: ${partesDoNome[1]}`); // Fica "Portes"

// ------------------------------------------------------------
// 7. ACESSANDO LETRAS ESPECÍFICAS
// ------------------------------------------------------------
let palavra = "Prova";
// Assim como em arrays, podemos pegar uma letra pela posição
console.log(`A primeira letra é: ${palavra[0]}`); // "P"
console.log(`A última letra é: ${palavra[palavra.length - 1]}`); // "a"
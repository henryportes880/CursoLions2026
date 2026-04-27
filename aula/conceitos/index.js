// =====================
// 📌 LÓGICA (operações matemáticas e gerais)
// =====================
const n1 = 8;
const n2 = 8;
const n3 = 2;

const media = (n1 + n2 + n3) / 3;
console.log("Média:", media);


// =====================
// 📌 CONDICIONAIS (if / else)
// =====================

// Média
if (media >= 6) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}

// Positivo ou negativo
const numero = 80;

if (numero > 0) {
    console.log("Número positivo");
} else {
    console.log("Número negativo");
}

// Compra
const saldoConta = 100;
const valorCompra = 99;

if (valorCompra <= saldoConta) {
    console.log("Pode comprar");
} else {
    console.log("Não pode comprar");
}

// Intervalo
const numeroIntervalo = 51;

if (numeroIntervalo >= 10 && numeroIntervalo <= 50) {
    console.log("Dentro do intervalo");
} else {
    console.log("Fora do intervalo");
}


// =====================
// 📌 LÓGICA (operadores lógicos &&)
// =====================
const idade = 18;
const temCarteira = true;

if (idade >= 18 && temCarteira) {
    console.log("Pode dirigir");
}

const idadeFesta = 11;
const comResponsavel = true;

if (idadeFesta < 18 && comResponsavel) {
    console.log("Pode ir com responsável");
}

const idadeVoto = 16;
const temTitulo = false;

if (idadeVoto >= 16 && temTitulo) {
    console.log("Pode votar");
}


// =====================
// 📌 LÓGICA (resto %)
// =====================
const numeroPar = 9;

if (numeroPar % 2 === 0) {
    console.log("Par");
} else {
    console.log("Ímpar");
}


// =====================
// 📌 ARRAYS
// =====================
let numeros = [10, 20, 30, 40, 50];

// Acesso
console.log("Primeiro:", numeros[0]);

// Comparação
console.log("Maior:", numeros[4] > numeros[2] ? numeros[4] : numeros[2]);

// Métodos
numeros.push(60);       // adiciona no final
numeros.splice(1, 2);   // remove elementos

console.log("Array:", numeros);

// includes
console.log(numeros.includes(20));

// indexOf
console.log(numeros.indexOf(40));

// length
console.log(numeros.length);


// =====================
// 📌 STRINGS
// =====================
let nome = "João";

// Concatenação
console.log("Boa noite, " + nome);

// Interpolação
console.log(`Boa noite ${nome}`);


// =====================
// 📌 OBJETOS (ADICIONADO)
// =====================
const pessoa = {
    nome: "João",
    idade: 18,
    profissao: "Estudante"
};

console.log("Nome:", pessoa.nome);
console.log("Idade:", pessoa.idade);


// =====================
// 📌 LAÇOS (loops)
// =====================

// FOR
for (let i = 0; i <= 5; i++) {
    console.log("For:", i);
}

// WHILE
let horas = 11;
while (horas < 12) {
    console.log("While: Bom dia");
    horas++;
}

// DO WHILE
do {
    console.log("Do While: Bom dia");
    horas++;
} while (horas < 13);

// FOREACH
[1, 2, 3].forEach(n => console.log("ForEach:", n));


// =====================
// 📌 INPUTS (entrada de dados)
// =====================
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite um número:\n', function(numero) {
    numero = Number(numero);

    for (let i = 0; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }

    rl.close();
});


// =====================
// Arrays
// =====================

// Template com array
const minhaMesa = ['Joice', 'Fulano', 'Henry'];

console.log(`Meu nome é ${minhaMesa[0]}, e meus colegas são ${minhaMesa[1]} e ${minhaMesa[2]}.`);
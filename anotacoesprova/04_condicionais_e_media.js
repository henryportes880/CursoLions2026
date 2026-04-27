// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 04 - CONDICIONAIS E MÉDIAS
// ======================================
// Foco: if, else if, else e cálculos matemáticos básicos.

// ------------------------------------------------------------
// 1. CÁLCULO DE MÉDIA SIMPLES (Baseado na aulaCondicionais)
// ------------------------------------------------------------
const n1 = 6;
const n2 = 5;
const n3 = 4;

// Lembre-se de usar parênteses para somar antes de dividir!
const somaNotas = n1 + n2 + n3;
const mediaFinal = somaNotas / 3;

console.log(`A média final é: ${mediaFinal.toFixed(2)}`);

// Verificando a aprovação
if (mediaFinal >= 7) {
    console.log("Situação: Aprovado");
} else if (mediaFinal >= 5) {
    console.log("Situação: Recuperação");
} else {
    console.log("Situação: Reprovado");
}

// ------------------------------------------------------------
// 2. PAR OU ÍMPAR (Usando o Resto da Divisão %)
// ------------------------------------------------------------
const numeroParaTestar = 10;

// Se o resto da divisão por 2 for zero, é par.
if (numeroParaTestar % 2 === 0) {
    console.log(`\nO número ${numeroParaTestar} é PAR`);
} else {
    console.log(`\nO número ${numeroParaTestar} é ÍMPAR`);
}

// ------------------------------------------------------------
// 3. CÁLCULO DE MÉDIA COM ARRAY (Baseado no Exercicio 20)
// ------------------------------------------------------------
// Se a prova pedir para receber várias notas num array e calcular:

let listaDeNotas = [8, 7, 5, 9];
let somaArray = 0;

// Somando todas as notas da lista
listaDeNotas.forEach(nota => {
    somaArray += nota; 
});

// A quantidade de notas é o tamanho da lista (length)
let mediaArray = somaArray / listaDeNotas.length;

console.log(`\nSoma das notas no Array: ${somaArray}`);
console.log(`Média do Array: ${mediaArray.toFixed(2)}`);

if (mediaArray >= 7) {
    console.log("Resultado: Aprovado");
} else if (mediaArray >= 5 && mediaArray < 7) { // Outra forma de garantir o intervalo
    console.log("Resultado: Recuperação");
} else {
    console.log("Resultado: Reprovado");
}
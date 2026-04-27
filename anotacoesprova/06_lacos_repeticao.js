// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 06 - LAÇOS DE REPETIÇÃO
// ======================================
// Foco: while, for e forEach.

// ------------------------------------------------------------
// 1. LAÇO WHILE (Enquanto) - Baseado no Ex 14
// ------------------------------------------------------------
// Repete o código até que a condição seja falsa.
// CUIDADO: Sempre modifique a variável dentro do while para não criar um "loop infinito"!

let temperaturaAgua = 90;

console.log("--- AQUECENDO ÁGUA ---");
while (temperaturaAgua < 100) {
    console.log(`A temperatura está em ${temperaturaAgua} graus. Aquecendo...`);
    temperaturaAgua += 2; // Incremento
}
console.log("A água ferveu!\n");

// ------------------------------------------------------------
// 2. LAÇO FOR (Para) - Baseado no Ex 15
// ------------------------------------------------------------
// Ideal para percorrer arrays quando precisamos do "índice" (posição).

const lotes = [50, 40, 60, 30, 70];
let totalIngressos = 0;

console.log("--- CONTANDO INGRESSOS ---");
// let i = 0 (início) | i < lotes.length (condição) | i++ (aumenta 1)
for (let i = 0; i < lotes.length; i++) {
    totalIngressos += lotes[i];
    console.log(`Lote ${i + 1}: ${lotes[i]} ingressos. Total acumulado: ${totalIngressos}`);
}
console.log(`O total final de ingressos vendidos foi: ${totalIngressos}\n`);

// ------------------------------------------------------------
// 3. MÉTODO forEach (Para Cada) - Muito usado nas aulas!
// ------------------------------------------------------------
// A forma mais moderna para listar arrays. Não precisa controlar índices.

let alunos = ["Henry", "João", "Maria"];

console.log("--- LISTA DE ALUNOS ---");
alunos.forEach(aluno => {
    console.log(`- ${aluno}`);
});

// Outro exemplo: somando com forEach (Baseado no Ex 20)
let notas = [8, 7, 5];
let somaNotas = 0;

notas.forEach(nota => {
    somaNotas += nota;
});
console.log(`A soma das notas é: ${somaNotas}`);
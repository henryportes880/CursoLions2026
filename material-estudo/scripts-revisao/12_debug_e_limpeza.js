// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 12 - DEBUG E LIMPEZA DE DADOS
// ======================================
// Foco: console.table(), toLowerCase() e trim(). Evitar bugs!

// ------------------------------------------------------------
// 1. APRESENTAÇÃO LIMPA COM CONSOLE.TABLE()
// ------------------------------------------------------------
// Muito melhor do que fazer um console.log() normal quando temos Arrays de Objetos!

let alunos = [
    { id: 1, nome: "Henry", curso: "Informática", nota: 9.5 },
    { id: 2, nome: "João", curso: "Informática", nota: 7.0 },
    { id: 3, nome: "Maria", curso: "Redes", nota: 10.0 }
];

console.log("=== EXIBIÇÃO NORMAL (Bagunçada) ===");
console.log(alunos);

console.log("\n=== EXIBIÇÃO COM CONSOLE.TABLE() (Organizada) ===");
console.log("Dica para a prova: Usa isto na função listar() do teu CRUD!");
console.table(alunos);


// ------------------------------------------------------------
// 2. TÉCNICAS DE DEBUG (Encontrar o erro)
// ------------------------------------------------------------
// Se uma conta não estiver a dar o resultado certo, faz um "log" para ver o TIPO da variável.

let valorA = "10"; // Isto é um texto (String)
let valorB = 5;

let somaBugada = valorA + valorB; // Vai dar "105" em vez de 15!

console.log("\n--- DEBUGANDO UM ERRO COMUM ---");
console.log(`[DEBUG] valorA é do tipo: ${typeof valorA}`);
console.log(`Resultado do Bug: ${somaBugada}`);

// Correção:
let somaCorrigida = Number(valorA) + valorB;
console.log(`Resultado Corrigido: ${somaCorrigida}`);


// ------------------------------------------------------------
// 3. LIMPEZA DE ENTRADAS (trim e toLowerCase)
// ------------------------------------------------------------
// Simulação do que o utilizador digitou no Readline
let comandoDigitado = "   DeLeTaR   "; 

// A Limpeza Perfeita:
let comandoLimpo = comandoDigitado.trim().toLowerCase();

console.log("\n--- LIMPANDO ENTRADAS DO UTILIZADOR ---");
console.log(`Original: "${comandoDigitado}"`);
console.log(`Tratado:  "${comandoLimpo}"`);

if (comandoLimpo === "deletar") {
    console.log("[SISTEMA] Comando reconhecido. A abrir o menu de exclusão...");
} else {
    console.log("[ERRO] Comando não reconhecido.");
}
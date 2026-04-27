// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 05 - MATH E VALIDAÇÃO (DEBUG)
// ======================================
// Foco: Operações matemáticas avançadas e como evitar erros de digitação.

// ------------------------------------------------------------
// 1. O OBJETO MATH (Baseado na aulaMath)
// ------------------------------------------------------------

// Math.random() gera um número decimal entre 0 e quase 1.
// Math.floor() arredonda para baixo.
// Exemplo clássico: Gerar um número de 1 a 10
let numeroAleatorio = Math.floor(Math.random() * 10) + 1;
console.log(`O número sorteado foi: ${numeroAleatorio}`);

// ------------------------------------------------------------
// 2. ENCONTRAR O MAIOR E MENOR VALOR NUMA LISTA
// ------------------------------------------------------------
let valores = [15, 8, 42, 4, 23];

// Usamos os três pontos (...) para "espalhar" o array dentro da função
let maiorValor = Math.max(...valores); 
let menorValor = Math.min(...valores);

console.log(`\nNa lista [${valores}], o maior é ${maiorValor} e o menor é ${menorValor}`);

// ------------------------------------------------------------
// 3. VALIDAÇÃO DE DADOS E DEBUG (Baseado no exercicioDebug)
// ------------------------------------------------------------
// O utilizador pode digitar espaços a mais ou letras em vez de números.

let entradaDigitada = "   25  "; // Simulando alguém que digitou espaços sem querer

// trim() limpa os espaços do início e do fim
let entradaLimpa = entradaDigitada.trim(); 

// Convertemos para Número
let idadeConvertida = Number(entradaLimpa);

// isNaN() = "Is Not a Number" (Não é um número?)
// Se for verdade (true), significa que a pessoa digitou texto inválido
if (isNaN(idadeConvertida)) {
    console.log("\n[ERRO] Por favor, digite apenas números válidos.");
} else {
    console.log(`\n[SUCESSO] A idade validada é: ${idadeConvertida}`);
}

// ------------------------------------------------------------
// 4. MÉTODOS DE LIMPEZA DE TEXTO (Para Menus)
// ------------------------------------------------------------
let opcaoMenu = "   SAir  ";

// toLowerCase() converte tudo para minúsculas, facilitando a comparação
let opcaoTratada = opcaoMenu.trim().toLowerCase();

if (opcaoTratada === "sair") {
    console.log("\nA fechar o sistema...");
}
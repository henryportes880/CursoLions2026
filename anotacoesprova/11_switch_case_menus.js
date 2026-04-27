// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 11 - MANIPULAÇÃO DE STRINGS (TEXTOS)
// ======================================
// Foco: toLowerCase, toUpperCase, trim e replace.

// ------------------------------------------------------------
// 1. PADRONIZAÇÃO DE TEXTOS (Muito útil para Menus)
// ------------------------------------------------------------
let entradaUsuario = "   CaDasTrar   "; // Simulação de alguém que digitou muito mal

// Encadeamento de métodos (usar um a seguir ao outro)
// 1º .trim() tira os espaços das pontas
// 2º .toLowerCase() deixa tudo em minúsculas
let entradaLimpa = entradaUsuario.trim().toLowerCase();

console.log("--- TRATAMENTO DE TEXTO ---");
console.log(`Original: "${entradaUsuario}"`);
console.log(`Limpada:  "${entradaLimpa}"`);

if (entradaLimpa === "cadastrar") {
    console.log("\n[SISTEMA] A abrir o ecrã de cadastro...");
}

// ------------------------------------------------------------
// 2. MAIÚSCULAS PARA DESTAQUE
// ------------------------------------------------------------
let aviso = "cuidado: sistema em manutenção";
console.log(`\nAVISO IMPORTANTE: ${aviso.toUpperCase()}`);

// ------------------------------------------------------------
// 3. SUBSTITUIR CARACTERES (.replace)
// ------------------------------------------------------------
// Muito comum quando pedimos valores em dinheiro (ex: 10,50 em vez de 10.50)
let precoDigitado = "15,99";

// Troca a vírgula pelo ponto para o JavaScript conseguir fazer contas matemáticas
let precoCorrigido = precoDigitado.replace(",", ".");
let precoEmNumero = Number(precoCorrigido);

console.log("\n--- CONVERSÃO DE PREÇO ---");
console.log(`Texto digitado: R$ ${precoDigitado}`);
console.log(`Valor para cálculo: ${precoEmNumero} (O JS agora reconhece como número)`);
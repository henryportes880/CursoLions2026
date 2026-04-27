// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 09 - FUNÇÕES E MENUS (SWITCH)
// ======================================
// Foco: Estruturar o código para não ficar uma bagunça e usar o switch para menus.

// ------------------------------------------------------------
// 1. DECLARANDO FUNÇÕES
// ------------------------------------------------------------

// Array global para guardar os dados
let sistema = [];

// Função de Cadastro
function cadastrarItem(nomeItem) {
    sistema.push(nomeItem);
    console.log(`\n[SUCESSO] "${nomeItem}" foi adicionado!`);
}

// Função de Listagem
function listarItens() {
    console.log("\n--- ITENS CADASTRADOS ---");
    if (sistema.length === 0) {
        console.log("A lista está vazia.");
    } else {
        sistema.forEach((item, index) => {
            console.log(`${index + 1} - ${item}`);
        });
    }
}

// ------------------------------------------------------------
// 2. CRIANDO O MENU COM SWITCH / CASE
// ------------------------------------------------------------
// O switch é como um if/else mais organizado para verificar variáveis exatas (1, 2, 3...)

let opcaoEscolhida = "1"; // Simula o que o utilizador digita no terminal

console.log("=== MENU PRINCIPAL ===");
console.log("1 - Cadastrar");
console.log("2 - Listar");
console.log("3 - Sair");

// Avalia a opção escolhida
switch (opcaoEscolhida) {
    case "1":
        // Chama a função de cadastro
        cadastrarItem("Anotações da Prova");
        break; // NUNCA ESQUECER O BREAK! Ele impede que o código continue a descer.
        
    case "2":
        // Chama a função de listar
        listarItens();
        break;
        
    case "3":
        console.log("A sair do sistema. Até logo!");
        break;
        
    default:
        // O default funciona como o 'else', caso o utilizador digite algo como "99"
        console.log("Opção Inválida! Escolhe 1, 2 ou 3.");
        break;
}

// Dica de Ouro para a Prova: Num CRUD completo, este switch geralmente fica dentro 
// de uma função `menu()` que se chama a ela própria repetidamente até o utilizador escolher "Sair" (Recursividade).
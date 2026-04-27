// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 13 - FUNÇÕES ORGANIZADAS (MODULARIZAÇÃO)
// ======================================
// Foco: Separar a lógica em blocos independentes para ter um código limpo.

// ------------------------------------------------------------
// 1. ESCOPO GLOBAL (Muito Importante)
// ------------------------------------------------------------
// O Array precisa ser criado "cá fora" para que todas as funções o possam ver e modificar.
let baseDeDados = [];

// ------------------------------------------------------------
// 2. FUNÇÕES ESPECÍFICAS
// ------------------------------------------------------------

// Função dedicada apenas a ADICIONAR
function adicionarItem(nomeItem, precoItem) {
    let novoObjeto = {
        nome: nomeItem,
        preco: precoItem
    };
    baseDeDados.push(novoObjeto);
    console.log(`\n[SUCESSO] ${nomeItem} foi adicionado à base de dados!`);
}

// Função dedicada apenas a LISTAR
function listarItens() {
    console.log("\n=== CONTEÚDO DA BASE DE DADOS ===");
    if (baseDeDados.length === 0) {
        console.log("A lista encontra-se vazia.");
    } else {
        // Usamos a técnica do ficheiro 12 para mostrar bonito!
        console.table(baseDeDados);
    }
}

// Função dedicada apenas a LIMPAR
function limparBaseDeDados() {
    baseDeDados = []; // Reescrevemos o array para um array vazio
    console.log("\n[ALERTA] A base de dados foi completamente limpa!");
}

// ------------------------------------------------------------
// 3. O SEU USO (Simulando um Menu)
// ------------------------------------------------------------
// Repara como o "corpo" principal do programa fica fácil de ler!

adicionarItem("Teclado Mecânico", 120.50);
adicionarItem("Rato Sem Fios", 45.00);

listarItens();

limparBaseDeDados();

listarItens();
// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 14 - SISTEMA COMPLETO (O "FRANKENSTEIN")
// ======================================
// Foco: Juntar Readline, Arrays, Objetos e Funções (CRUD).

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. O NOSSO BANCO DE DADOS (Array de Objetos)
let listaDeCadastros = [];

// ------------------------------------------------------------
// FUNÇÕES DO SISTEMA
// ------------------------------------------------------------

function listar() {
    console.log("\n=== LISTA DE ITENS ===");
    if (listaDeCadastros.length === 0) {
        console.log("Nada cadastrado ainda.");
    } else {
        // Mostrar o índice facilita na hora de apagar ou atualizar!
        listaDeCadastros.forEach((item, index) => {
            console.log(`[${index}] - Nome: ${item.nome} | ID: ${item.id}`);
        });
    }
}

// ------------------------------------------------------------
// FUNÇÃO PRINCIPAL: MENU RECURSIVO
// ------------------------------------------------------------

function menuPrincipal() {
    console.log("\n=========================");
    console.log("   SISTEMA DE GESTÃO");
    console.log("=========================");
    console.log("1. Cadastrar Novo Item");
    console.log("2. Listar Todos");
    console.log("3. Apagar um Item");
    console.log("4. Sair do Sistema");

    rl.question("\nEscolha uma opção: ", (opcao) => {
        let esc = opcao.trim();

        switch (esc) {
            case "1":
                // 1º Passo do Cadastro: Pedir o dado
                rl.question("\nDigite o nome para cadastrar: ", (nomeDigitado) => {
                    // 2º Passo: Criar o objeto e dar push
                    let novoItem = { 
                        nome: nomeDigitado, 
                        id: Math.floor(Math.random() * 1000) // Gerar um ID aleatório
                    };
                    listaDeCadastros.push(novoItem);
                    console.log(`[SUCESSO] ${nomeDigitado} adicionado!`);
                    
                    // Voltar ao menu
                    menuPrincipal();
                });
                break;

            case "2":
                listar();
                menuPrincipal(); // Voltar ao menu após listar
                break;

            case "3":
                listar();
                if (listaDeCadastros.length > 0) {
                    rl.question("\nDigite o NÚMERO (índice) do item que quer apagar: ", (indiceStr) => {
                        let indice = Number(indiceStr);

                        // Validação básica: se é número e se o índice existe na lista
                        if (!isNaN(indice) && indice >= 0 && indice < listaDeCadastros.length) {
                            // .splice(indice, quantidade_a_apagar)
                            let apagado = listaDeCadastros.splice(indice, 1);
                            console.log(`[SUCESSO] O item "${apagado[0].nome}" foi removido.`);
                        } else {
                            console.log("[ERRO] Índice inválido.");
                        }
                        menuPrincipal();
                    });
                } else {
                    menuPrincipal(); // Se a lista estiver vazia, volta ao menu
                }
                break;

            case "4":
                console.log("\nA encerrar o sistema. Obrigado e Boa Prova!");
                rl.close();
                break;

            default:
                console.log("\n[ERRO] Opção Inválida.");
                menuPrincipal();
                break;
        }
    });
}

// Iniciar o sistema pela primeira vez
menuPrincipal();
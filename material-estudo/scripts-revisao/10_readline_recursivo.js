// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 10 - READLINE E MENUS RECURSIVOS
// ======================================
// Foco: Como ler o teclado e manter o programa a repetir infinitamente até escolhermos "Sair".

// ------------------------------------------------------------
// 1. IMPORTAR E CONFIGURAR O READLINE
// ------------------------------------------------------------
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ------------------------------------------------------------
// 2. FUNÇÃO RECURSIVA DO MENU (O Segredo!)
// ------------------------------------------------------------
// Colocamos as perguntas e o switch dentro de uma função para poder chamá-la de novo no final.

function mostrarMenu() {
    console.log("\n=== MENU INTERATIVO ===");
    console.log("1. Dizer Bom dia");
    console.log("2. Mostrar as horas");
    console.log("3. Sair do sistema");

    rl.question("\nEscolha uma opção (1-3): ", (opcao) => {
        
        // Limpamos a opção para evitar erros de espaços
        let escolhaTratada = opcao.trim();

        switch (escolhaTratada) {
            case "1":
                console.log("\n[MENSAGEM] -> Muito Bom dia para você!");
                
                // IMPORTANTE: Chama a própria função para o menu voltar a aparecer!
                mostrarMenu(); 
                break;
                
            case "2":
                let horaAtual = new Date().toLocaleTimeString();
                console.log(`\n[HORA] -> Agora são ${horaAtual}`);
                
                // IMPORTANTE: Chama a função novamente!
                mostrarMenu();
                break;
                
            case "3":
                console.log("\n[SISTEMA] -> A encerrar o programa. Adeus!");
                
                // AQUI SIM: Usamos o rl.close() para matar o terminal de vez.
                rl.close(); 
                break;
                
            default:
                console.log("\n[ERRO] -> Opção inválida. Tente novamente.");
                
                // Se errar, volta a mostrar o menu!
                mostrarMenu();
                break;
        }
    });
}

// ------------------------------------------------------------
// 3. INICIAR O PROGRAMA
// ------------------------------------------------------------
// Como tudo está dentro de uma função, precisamos de dar o "pontapé de saída".
mostrarMenu();
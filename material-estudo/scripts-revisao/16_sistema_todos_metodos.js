// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================================================
// 📝 16 - SISTEMA INTEGRADO (O "FINAL BOSS")
// ======================================================================
// Foco: Integração de TODOS os métodos aprendidos (05 a 15).

const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. BASE DE DADOS GLOBAL (Array de Objetos)
// Já deixo alguns itens pré-cadastrados para facilitar os testes
let estoque = [
    { id: 101, nome: "Teclado Mecanico", categoria: "Perifericos", preco: 250, qtd: 10 },
    { id: 102, nome: "Monitor 24", categoria: "Monitores", preco: 800, qtd: 5 },
    { id: 103, nome: "Mouse Gamer", categoria: "Perifericos", preco: 150, qtd: 20 }
];

// ======================================================================
// FUNÇÕES MODULARES (Organização - Ficheiro 13)
// ======================================================================

// --- READ (Listar) ---
function listarProdutos() {
    console.log("\n=== ESTOQUE ATUAL ===");
    if (estoque.length === 0) {
        console.log("O estoque está vazio.");
    } else {
        // Uso do console.table para visualização limpa (Ficheiro 12)
        console.table(estoque);
    }
}

// --- CREATE (Adicionar) ---
function adicionarProduto(nome, categoria, precoTexto, qtdTexto) {
    // Validação e Limpeza (Ficheiros 05, 11 e 12)
    let preco = Number(precoTexto.replace(",", ".").trim());
    let qtd = Number(qtdTexto.trim());

    if (isNaN(preco) || isNaN(qtd)) {
        console.log("\n[ERRO] Preço ou Quantidade inválidos! Tente novamente.");
    } else {
        let novoProduto = {
            id: Math.floor(Math.random() * 900) + 100, // ID aleatório entre 100 e 999
            nome: nome.trim(),
            categoria: categoria.trim(),
            preco: preco,
            qtd: qtd
        };
        estoque.push(novoProduto); // Adiciona ao final da lista (Ficheiro 07)
        console.log(`\n[SUCESSO] Produto "${novoProduto.nome}" adicionado!`);
    }
}

// --- DELETE (Remover) ---
function removerProduto(indiceTexto) {
    let indice = Number(indiceTexto.trim());
    
    // Validação de segurança
    if (!isNaN(indice) && indice >= 0 && indice < estoque.length) {
        let removido = estoque.splice(indice, 1); // Remove 1 item naquela posição (Ficheiro 14)
        console.log(`\n[SUCESSO] "${removido[0].nome}" foi removido do estoque.`);
    } else {
        console.log("\n[ERRO] Índice inválido. Verifique a tabela e tente novamente.");
    }
}

// --- VIP: FILTER (Buscar por Categoria) ---
function buscarPorCategoria(categoriaBuscada) {
    // Padroniza a busca (tudo minúsculo, sem espaços)
    let termoLimpo = categoriaBuscada.trim().toLowerCase();
    
    let resultados = estoque.filter(p => p.categoria.toLowerCase() === termoLimpo);

    console.log(`\n=== RESULTADOS PARA: ${termoLimpo.toUpperCase()} ===`);
    if (resultados.length > 0) {
        console.table(resultados);
    } else {
        console.log("Nenhum produto encontrado nesta categoria.");
    }
}

// --- VIP: MAP e REDUCE (Relatório Financeiro) ---
function relatorioFinanceiro() {
    console.log("\n=== RELATÓRIO FINANCEIRO (10% de Desconto para Liquidação) ===");
    
    // MAP: Transforma os dados criando um novo array focado no financeiro
    let projecaoVendas = estoque.map(p => {
        return {
            Produto: p.nome,
            "Preço Original": p.preco.toFixed(2),
            "Com Desconto (10%)": (p.preco * 0.9).toFixed(2),
            "Valor Total no Estoque": (p.preco * p.qtd).toFixed(2)
        };
    });
    
    console.table(projecaoVendas);

    // REDUCE: Calcula o patrimônio total da loja
    let valorPatrimonio = estoque.reduce((acumulador, p) => acumulador + (p.preco * p.qtd), 0);
    console.log(`[$$$] Patrimônio Total (Sem desconto): R$ ${valorPatrimonio.toFixed(2)}`);
}


// ======================================================================
// MENU INTERATIVO RECURSIVO (Ficheiros 09 e 10)
// ======================================================================

function menu() {
    console.log("\n===================================");
    console.log("    SISTEMA DE GESTÃO DA LOJA");
    console.log("===================================");
    console.log("1. Listar Produtos");
    console.log("2. Cadastrar Produto");
    console.log("3. Remover Produto (por Índice)");
    console.log("4. Buscar por Categoria");
    console.log("5. Gerar Relatório Financeiro");
    console.log("0. Sair");
    
    rl.question("\nEscolha uma opção: ", (opcao) => {
        let esc = opcao.trim();

        switch (esc) {
            case "1":
                listarProdutos();
                menu();
                break;

            case "2":
                // Aninhamento de perguntas (Readline callback hell)
                rl.question("Nome do produto: ", (nome) => {
                    rl.question("Categoria: ", (cat) => {
                        rl.question("Preço unitário (ex: 15.50): ", (preco) => {
                            rl.question("Quantidade inicial: ", (qtd) => {
                                adicionarProduto(nome, cat, preco, qtd);
                                menu();
                            });
                        });
                    });
                });
                break;

            case "3":
                listarProdutos();
                rl.question("\nDigite o índice (número à esquerda na tabela) a remover: ", (indice) => {
                    removerProduto(indice);
                    menu();
                });
                break;

            case "4":
                rl.question("Digite a categoria que deseja buscar (ex: Perifericos, Monitores): ", (cat) => {
                    buscarPorCategoria(cat);
                    menu();
                });
                break;

            case "5":
                relatorioFinanceiro();
                menu();
                break;

            case "0":
                console.log("\n[SISTEMA] Encerrando. Bom trabalho e boa prova!");
                rl.close();
                break;

            default:
                console.log("\n[ERRO] Opção inválida. Digite um número de 0 a 5.");
                menu();
                break;
        }
    });
}

// Inicia o programa
menu();
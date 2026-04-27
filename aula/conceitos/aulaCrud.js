const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let funcionarios = [];

function exibirMenu() {
    console.log(`
    --- Menu ---
    1. Cadastrar funcionário
    2. Listar todos os funcionários
    3. Exibir funcionário com maior salário
    4. Sair
    `);

    rl.question('Escolha uma opção: ', (opcao) => {
        switch (opcao) {
            case '1':
                cadastrarFuncionario();
                break;
            case '2':
                listarFuncionarios();
                break;
            case '3':
                exibirMaiorSalario();
                break;
            case '4':
                console.log('Saindo...');
                rl.close();
                break;
            default:
                console.log('Opção inválida, tente novamente.');
                exibirMenu();
                break;
        }
    });
}

function cadastrarFuncionario() {
    rl.question('Digite o nome do funcionário: ', (nome) => {
        rl.question('Digite o cargo do funcionário: ', (cargo) => {
            rl.question('Digite o salário do funcionário: ', (salario) => {
                // Usamos parseFloat para garantir que o salário seja um número
                funcionarios.push({ 
                    nome: nome, 
                    cargo: cargo, 
                    salario: parseFloat(salario) 
                });
                console.log('\n✔ Funcionário cadastrado com sucesso!');
                exibirMenu();
            });
        });
    });
}

function listarFuncionarios() {
    console.log('\n--- Lista de Funcionários ---');
    if (funcionarios.length === 0) {
        console.log('Nenhum funcionário cadastrado.');
    } else {
        funcionarios.forEach((f, index) => {
            console.log(`${index + 1}. Nome: ${f.nome} | Cargo: ${f.cargo} | Salário: R$ ${f.salario.toFixed(2)}`);
        });
    }
    exibirMenu();
}

function exibirMaiorSalario() {
    if (funcionarios.length === 0) {
        console.log('\nA lista está vazia.');
    } else {
        // O método reduce é ótimo para encontrar o maior valor em um array de objetos
        const rico = funcionarios.reduce((prev, current) => {
            return (prev.salario > current.salario) ? prev : current;
        });

        console.log('\n--- Funcionário com maior salário ---');
        console.log(`Nome: ${rico.nome}`);
        console.log(`Salário: R$ ${rico.salario.toFixed(2)}`);
    }
    exibirMenu();
}

// Inicializa o programa
exibirMenu();
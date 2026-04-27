const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let alunos = [];

// ------------------------ MENU ------------------------
function menu() {
    console.clear();
    console.log("\n===== MENU =====");
    console.log("1 - Cadastrar Aluno");
    console.log("2 - Pesquisar por Nome");
    console.log("3 - Listar Todos");
    console.log("4 - Excluir um Aluno");
    console.log("5 - Maior Nota");
    console.log("6 - Média das Notas");
    console.log("0 - Sair");

    rl.question("Escolha uma opção: ", (opcao) => {
        switch (opcao) {
            case "1":
                cadastraAluno();
                break;
            case "2":
                pesquisarAlunos();
                break;
            case "3":
                listaAlunos();
                break;
            case "4":
                excluirAlunos();
                break;
            case "5":
                maiorNotaAlunos();
                break;
            case "6":
                mediaNotaAlunos();
                break;
            case "0":
                console.log("Fechando programa...");
                rl.close();
                break;
            default:
                console.log("Opção inválida!");
                setTimeout(menu, 1000); // Pequena pausa antes de mostrar o menu novamente
        }
    });
}

// ------------------------ CADASTRAR ALUNO ------------------------
function cadastraAluno() {
    console.log("\n=== Cadastro de Aluno ===");
    rl.question("Nome: ", (nome) => {
        rl.question("Idade: ", (idade) => {
            rl.question("Curso: ", (curso) => {
                rl.question("Nota: ", (nota) => {
                    if (isNaN(idade) || isNaN(nota)) {
                        console.log("Idade e nota devem ser números!");
                        return setTimeout(cadastraAluno, 1000);
                    }

                    let aluno = {
                        nome: nome.trim(),
                        idade: Number(idade),
                        curso: curso.trim(),
                        nota: Number(nota)
                    };

                    alunos.push(aluno);
                    console.log("Aluno cadastrado com sucesso!");
                    setTimeout(menu, 1000);
                });
            });
        });
    });
}

// ------------------------ PESQUISAR ALUNO ------------------------
function pesquisarAlunos() {
    rl.question("Digite o nome do aluno para pesquisa: ", (nomePesquisa) => {
        let resultados = alunos.filter(aluno =>
            aluno.nome.toLowerCase().includes(nomePesquisa.toLowerCase())
        );

        if (resultados.length === 0) {
            console.log("Nenhum aluno encontrado com esse nome.");
        } else {
            console.table(resultados);
        }

        setTimeout(menu, 1000);
    });
}

// ------------------------ LISTAR ALUNOS ------------------------
function listaAlunos() {
    console.log("\n=== Lista de Alunos ===");
    if (alunos.length === 0) {
        console.log("Nenhum aluno cadastrado.");
    } else {
        console.table(alunos);
    }
    setTimeout(menu, 1000);
}

// ------------------------ EXCLUIR ALUNO ------------------------
function excluirAlunos() {
    rl.question("Digite o nome do aluno para excluir: ", (nomeExcluir) => {
        const totalAntes = alunos.length;
        alunos = alunos.filter(aluno => aluno.nome.toLowerCase() !== nomeExcluir.toLowerCase());

        if (alunos.length < totalAntes) {
            console.log("Aluno excluído com sucesso!");
        } else {
            console.log("Aluno não encontrado.");
        }

        setTimeout(menu, 1000);
    });
}

// ------------------------ MAIOR NOTA ------------------------
function maiorNotaAlunos() {
    if (alunos.length === 0) {
        console.log("Nenhum aluno cadastrado.");
    } else {
        let maiorNota = Math.max(...alunos.map(aluno => aluno.nota));
        let melhores = alunos.filter(aluno => aluno.nota === maiorNota);
        console.log(`Maior nota: ${maiorNota}`);
        console.table(melhores);
    }

    setTimeout(menu, 1000);
}

// ------------------------ MÉDIA DAS NOTAS ------------------------
function mediaNotaAlunos() {
    if (alunos.length === 0) {
        console.log("Nenhum aluno cadastrado.");
    } else {
        let soma = alunos.reduce((total, aluno) => total + aluno.nota, 0);
        let media = soma / alunos.length;
        console.log(`Média das notas: ${media.toFixed(2)}`);
    }

    setTimeout(menu, 1000);
}

// ------------------------ INÍCIO DO PROGRAMA ------------------------
menu();
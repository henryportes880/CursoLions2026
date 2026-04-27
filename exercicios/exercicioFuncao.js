const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let alunos = [];

// FUNÇÃO DO MENU
function menu() {
    console.log("\n menu ");
    console.log("1 - cadastra aluno");
    console.log("2 - lista aluno");
    console.log("3 - encerrar");

    rl.question("O que voce deseja fazer? : ", (opcao) => {
        switch (opcao) {
            case "1":
                cadastraAluno();
                break;
            case "2":
                listaAlunos();
                break;
            case "3":
                console.log("fechando programa");
                rl.close();
                break;
            default:
                console.log("opcao invalida!");
                menu();
        }
    });
}

// FUNÇÃO DO CADASTRAR
function cadastraAluno() {
    console.log("\n Cadastro de Aluno ");

    rl.question("Nome: ", (nome) => {
        rl.question("Idade: ", (idade) => {
            rl.question("Curso: ", (curso) => {

                let aluno = {
                    nome: nome,
                    idade: Number(idade),
                    curso: curso
                };

                alunos.push(aluno);

                console.log("Seu aluno foi cadastrado!");
                menu();
            });
        });
    });
}

// FUNÇÃO DO LISTAR
function listaAlunos() {
    console.log("\n Lista de Alunos ");

    if (alunos.length === 0) {
        console.log("Aluno nao encontrado");
    } else {
        console.table(alunos);
    }

    menu();
}

// INICIA O PROGRAMA
menu();

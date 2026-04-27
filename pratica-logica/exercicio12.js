//ATIVIDADE 12 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let alunos = []
rl.question("Nome do aluno:\n", (nome) => {
    rl.question("Idade do aluno:\n", (idade) => {
        rl.question("Curso do aluno:\n", (curso) => {
            let aluno = {
                nome: nome,
                idade: idade,
                curso: curso
            }
            alunos.push(aluno)
            console.log("Lista de alunos:")
            alunos.forEach(a => console.log(a))
            rl.close()
        })
    })
})

//=====================================================================================================


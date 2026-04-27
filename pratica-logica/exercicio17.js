//ATIVIDADE 17

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
const usuarioCorreto = "ps"
const senhaCorreta = "lions"

rl.question("Digite o usuario:\n", (usuario) => {
    rl.question("Digite a senha:\n", (senha) => {
        if(usuario == usuarioCorreto && senha == senhaCorreta){
            console.log("Login realizado com sucesso")
        } else{
            console.log("Usuario ou senha incorretos")
        }
        rl.close()
    })
})

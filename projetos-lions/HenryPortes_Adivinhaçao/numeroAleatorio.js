//ATIVIDADE - JOGO DE ADIVINHAÇÃO UTILIZANDO Math.floor e Math.random
//HENRY PORTES

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// gera um numero aleatorio de 1 a 10 e guarda no "numeroSecreto"
let numeroSecreto = Math.floor(Math.random() * 10) + 1;

function jogar() {
    // pergunta ao usuario e armazena em "n"
    rl.question("Numero: ", (n) => {
        
        // verifica se o numero digitado é igual ao secreto
        if ((n) == numeroSecreto) {
            // se o usuario acerta o numero aparece a mensagem "acertou"
            console.log("Acertou");
            
            // fecha o programa após o usuario acertar o numero secreto
            rl.close();

            //se o usuario errar
        } else {
            // se o usuario erra aparece a mensagem "errou"
            console.log("Errou");
            
            // isso faz o programa repetir a pergunta até que o usuario acerte o numero
            jogar();
        }
    });
}

// chama a funcao "jogar" pro codigo rodar
jogar();
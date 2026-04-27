// ATIVIDADE 1 - SIMULADOR DE DADO
// HENRY PORTES

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function lancarDado() {
    // pergunta pro usuario qnts lado o dado tem
    rl.question("qual o numero de lados do dado? ", (lados) => {
        
        // converte a resposta para numero para poder fazer o calculo
        let max = parseInt(lados);

        // gera um numero aleatorio entre 1 e o numero de lados escolhido
        let resultado = Math.floor(Math.random() * max) + 1;

        // exibe o resultado do lancamento no terminal
        console.log("o resultado do lancamento foi: " + resultado);

        // termina o programa
        rl.close();
    });
}

// chama a funcao "lancarDado" pro programa rodar
lancarDado();
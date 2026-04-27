// ATIVIDADE 4 - JOGO DE ADIVINHACAO COM DICAS E TENTATIVAS
// HENRY PORTES

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// sorteaia o numero entre 1 e 100
function sortearNumero() {
    return Math.floor(Math.random() * 100) + 1;
}

const numeroSorteado = sortearNumero();
let tentativas = 0;
const limiteTentativas = 10;

// mensagem de boas vindas do jogo
console.log("\n\n\n\n\nBEM-VINDO AO DESAFIO DE ADIVINHACAO");
console.log("tenta acerta o numero de 1 a 100, voce tem " + limiteTentativas + " tentativas!\n");

// 3. Funcao para solicitar o palpite (recursiva como voce gosta)
function solicitarPalpite() {
    rl.question("qual seu chute? ", (entrada) => {
        let palpite = parseInt(entrada);
        tentativas++; // aumenta o contador a cada tentativa

        // 4. Desafio: Avisar se o numero for invalido
        if (isNaN(palpite) || palpite < 1 || palpite > 100) {
            console.log("\nnumero invalido, digite um numero de 0 a 100.\n");
            solicitarPalpite();
            return;
        }

        switch (true) {
            case (palpite == numeroSorteado):
                console.log("parabens voce acertou");
                console.log("numero de tentativas: " + tentativas); 
                rl.close();
                break;

            case (palpite < numeroSorteado):
                console.log("mais alto");
                verificarFimDeJogo();
                break;

            case (palpite > numeroSorteado):
                console.log("mais baixo");
                verificarFimDeJogo();
                break;
        }
    });
}

// Funcao auxiliar para checar se as chances acabaram
function verificarFimDeJogo() {
    if (tentativas >= limiteTentativas) {
        console.log("acabou suas tentativas\n" + "\no numero era: " + numeroSorteado);
        rl.close();
    } else {
        console.log("tentativas restantes: " + (limiteTentativas - tentativas) + "\n");
        solicitarPalpite();
    }
}

// inicia o jogo
solicitarPalpite();
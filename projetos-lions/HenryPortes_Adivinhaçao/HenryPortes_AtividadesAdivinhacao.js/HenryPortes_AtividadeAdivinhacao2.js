// ATIVIDADE 2 - PEDRA, PAPEL, TESOURA, LAGARTO E SPOCK
// HENRY PORTES

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// define o array com as opcoes do usuario
let opcoes = ["pedra", "papel", "tesoura", "lagarto", "spock"];

function jogar() {
    // pega a escolha do usuario
    rl.question("escolha (pedra, papel, tesoura, lagarto ou spock): ", (escolhaUsuario) => {
        
        // sorteia a escolha do computador 
        let indice = Math.floor(Math.random() * 5);
        let escolhaComputador = opcoes[indice];

        let resultado = "";

        // logica de vitoria e derrota 
        
        // se for igual
        if (escolhaUsuario == escolhaComputador) {
            resultado = "Empate";
        } 
        
        // todas as jogadas que o usuario jogar e o computador tambem for isso ele ganha
        else if (
            (escolhaUsuario == "tesoura" && escolhaComputador == "papel") ||
            (escolhaUsuario == "papel" && escolhaComputador == "pedra") ||
            (escolhaUsuario == "pedra" && escolhaComputador == "lagarto") ||
            (escolhaUsuario == "lagarto" && escolhaComputador == "spock") ||
            (escolhaUsuario == "spock" && escolhaComputador == "tesoura") ||
            (escolhaUsuario == "tesoura" && escolhaComputador == "lagarto") ||
            (escolhaUsuario == "lagarto" && escolhaComputador == "papel") ||
            (escolhaUsuario == "papel" && escolhaComputador == "spock") ||
            (escolhaUsuario == "spock" && escolhaComputador == "pedra") ||
            (escolhaUsuario == "pedra" && escolhaComputador == "tesoura")
        ) {
            resultado = "Voce venceu!";
        } 
        
        // se nao empata e nem ganha ele perde
        else {
            resultado = "Voce perdeu!";
        }

        // mostra os resultados
        console.log("Computador escolheu: " + escolhaComputador);
        console.log("Voce escolheu: " + escolhaUsuario);
        console.log("Resultado: " + resultado);

        // finaliza o programa
        rl.close();
    });
}
// inicia o jogo
jogar();
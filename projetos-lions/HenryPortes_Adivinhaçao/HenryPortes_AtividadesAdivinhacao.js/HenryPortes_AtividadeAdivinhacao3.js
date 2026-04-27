// ATIVIDADE 3 - GERADOR DE SENHA ALEATORIA
// HENRY PORTES

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// todos os caracteres possiveis para a senha
const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function geradorDeSenha() {
    // pergunta ao usuario o tamanho da senha
    rl.question("qual o tamanho da senha desejada? ", (resposta) => {
        
        // converte a resposta para um numero inteiro
        let comprimentoSenha = parseInt(resposta);
        
        // inicia a variavel senha como uma string vazia
        let senha = "";

        // laco de repeticao para gerar cada caractere da senha
        for (let i = 0; i < comprimentoSenha; i++) {
            
            // gera um indice aleatorio baseado no tamanho da string "caracteres"
            let indiceAleatorio = Math.floor(Math.random() * caracteres.length);
            
            // pega o caractere naquela posicao e soma na variavel "senha"
            senha = senha + caracteres.charAt(indiceAleatorio);
        }

        // a senha final no terminal
        console.log("sua senha gerada foi: " + senha);

        // encerra o programa
        rl.close();
    });
}

// inicia o programa
geradorDeSenha();
// ======================================
// 📥 READLINE (ENTRADA CONTÍNUA DE DADOS)
// ======================================

// 🧠 RESUMO RÁPIDO
// readline permite ler dados do terminal.
// 'line' captura entrada contínua do usuário.

// ======================================
// 📌 PRINCIPAIS PONTOS (CAI EM PROVA)
// ======================================
// - require('readline')
// - createInterface()
// - rl.setPrompt()
// - rl.prompt()
// - rl.on('line')
// - input = valor digitado
// - rl.close() para encerrar

// ======================================
// 💻 SINTAXE ESSENCIAL
// ======================================

const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// Define mensagem do prompt
rl.setPrompt('Digite algo: ')
rl.prompt()

// Captura entrada
rl.on('line', (input) => {
    console.log("Você digitou:", input)
    rl.prompt() // continua pedindo entrada
})

// ======================================
// 🚀 EXEMPLO PRÁTICO
// ======================================

const rl2 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl2.setPrompt('Seu nome:\n')
rl2.prompt()

rl2.on('line', (input) => {
    console.log("Seu nome é:", input)
})

/*
Explicação:
- setPrompt → define mensagem
- prompt() → mostra mensagem
- 'line' → executa quando usuário pressiona ENTER
- input → valor digitado
*/

// ======================================
// 📝 EXERCÍCIO
// ======================================

/*
Crie um programa que:
1. Peça o nome do usuário
2. Continue pedindo até digitar "sair"
3. Mostre:
   "Olá, NOME"
*/

// ======================================
// ✅ RESOLUÇÃO
// ======================================

const rl3 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl3.setPrompt('Digite seu nome (ou "sair"): ')
rl3.prompt()

rl3.on('line', (input) => {

    if (input.toLowerCase() === "sair") {
        console.log("Encerrando...")
        rl3.close()
        return
    }

    console.log(`Olá, ${input}`)

    rl3.prompt()
})

/*
Explicação:
- toLowerCase() evita erro com maiúsculas
- if verifica condição de saída
- prompt() mantém o loop ativo
*/
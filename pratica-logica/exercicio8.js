//ATIVIDADE 08 =========================================================================================

const readline = require('readline')
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let hobbies = []

rl.question("Digite um hobby:\n", (h1) => {
    hobbies.push(h1)

    rl.question("Digite outro hobby:\n", (h2) => {
        hobbies.push(h2)

        rl.question("Digite mais um hobby:\n", (h3) => {
            hobbies.push(h3)

            console.log("Seus hobbies são:")

            hobbies.forEach(hobby => console.log(hobby))

            rl.close()
        })
    })
})

//=====================================================================================================

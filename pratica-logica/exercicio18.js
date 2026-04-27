const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const tarefas = [];
let contador = 0;
const totalTarefas = 5;

console.log(`Vamos cadastrar ${totalTarefas} tarefas do dia.`);

function pedirTarefa() {
  rl.question(`Digite a tarefa ${contador + 1}: `, (tarefa) => {
    tarefas.push(tarefa);
    contador++;

    if (contador < totalTarefas) {
      pedirTarefa();
    } else {
      console.log('\nLista de Tarefas:');
      for (let i = 0; i < tarefas.length; i++) {
        console.log(`${i + 1}. ${tarefas[i]}`);
      }
      rl.close();
    }
  });
}

pedirTarefa();
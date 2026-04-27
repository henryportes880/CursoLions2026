// [LEMBRETE]: gerar repositorio local commitar tudo e subir pro github apenas na segunda feira

// ======================================
// 📝 07 - ARRAYS E SEUS MÉTODOS
// ======================================
// Foco: push(), length, includes() e forEach().

// ------------------------------------------------------------
// 1. ADICIONANDO ITENS (.push)
// ------------------------------------------------------------
let listaDeTarefas = [];

// .push() insere os elementos sempre no final do Array
listaDeTarefas.push("Estudar para a prova");
listaDeTarefas.push("Fazer os commits no Github");
listaDeTarefas.push("Beber água");

console.log("--- MINHAS TAREFAS ---");
console.log(listaDeTarefas);

// ------------------------------------------------------------
// 2. TAMANHO DA LISTA (.length)
// ------------------------------------------------------------
// Muito útil para calcular médias (ex: dividir a soma de notas pela quantidade de notas)
let quantidadeDeTarefas = listaDeTarefas.length;
console.log(`\nVocê tem um total de ${quantidadeDeTarefas} tarefas pendentes.`);

// ------------------------------------------------------------
// 3. VERIFICANDO SE EXISTE UM ITEM (.includes) - (Baseado no Ex 10)
// ------------------------------------------------------------
let numerosSorteados = [10, 20, 30, 40, 50];
let meuNumero = 30;

// .includes() devolve true se achar o item, e false se não achar
if (numerosSorteados.includes(meuNumero)) {
    console.log(`\nO número ${meuNumero} ESTÁ na lista de sorteados!`);
} else {
    console.log(`\nO número ${meuNumero} NÃO ESTÁ na lista.`);
}

// ------------------------------------------------------------
// 4. PERCORRENDO E SOMANDO TUDO (.forEach) - (Baseado no Ex 11 e 20)
// ------------------------------------------------------------
let notasProva = [8.5, 7.0, 9.5];
let somaDasNotas = 0;

console.log("\n--- CALCULANDO NOTAS ---");
notasProva.forEach(nota => {
    somaDasNotas += nota; // Acumula o valor de cada nota na variável "soma"
});

let mediaFinal = somaDasNotas / notasProva.length;
console.log(`A soma é: ${somaDasNotas}`);
console.log(`A média final é: ${mediaFinal.toFixed(2)}`);
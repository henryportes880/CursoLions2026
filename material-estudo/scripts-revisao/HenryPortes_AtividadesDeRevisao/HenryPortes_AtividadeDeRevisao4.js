// ATT 4

// notas dos 10 alunos ja definidas
let notas = [7, 8, 9, 10, 6, 5, 8, 9, 7, 10]

// calcular a media
let soma = 0

for(let i = 0; i < notas.length; i++){
    soma += notas[i]
}
let media = soma / notas.length

console.log("media: " + media)


// maior nota e menor nota
let maior = notas[0]
let menor = notas[0]

for(let i = 0; i < notas.length; i++){
    if(notas[i] > maior){
        maior = notas[i]
    }if(notas[i] < menor){
        menor = notas[i]
    }
}

console.log("maior nota: " + maior + "\nmenor nota: " + menor)


// nota acima da media
let acimaMedia = 0

for(let i = 0; i < notas.length; i++){
    if(notas[i] > media){
        acimaMedia++
    }
}

console.log("notas acima da media: " + acimaMedia)


// reprovrados (nota abaixo da media)
let reprovados = 0

for(let i = 0; i < notas.length; i++){
    if(notas[i] < 8){
        reprovados++
    }
}

console.log("qntd de reprovados: " + reprovados)






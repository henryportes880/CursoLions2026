// ATT 3

let numeros = [27,10,3,0,20,5,6,3]

let pares = []
let impares = []

for(let i = 0; i < numeros.length; i++){
    if(numeros[i] % 2 == 0){
        pares.push(numeros[i])
    } else{
        impares.push(numeros[i])
    }
}

console.log("numeros pares: " + pares + "\nnumeros impares: " +  impares)
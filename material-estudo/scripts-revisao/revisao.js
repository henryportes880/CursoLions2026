// questao 1 - segundo maior numero (sem usar sort)
function segundoMaior(arr){
    let maior = -Infinity;
    let segundo = -Infinity;
    
    for (let num of arr) {
        if (num > maior) {
            segundo = maior;
            maior = num;
        } else if (num > segundo && num < maior) {
            segundo = num;
        }
    }
    return segundo;
}
console.log("segundo maior: ", segundoMaior([16, 5, 20, 8])); //10

// questao 2 - intersecao de arrays
//retorna apenas o que existe em ambos os arrays
const listaA = [1, 2, 3, 4];
const listaB = [3, 4, 5, 6];

const intersecao = listaA.filter(item => listaB.includes(item));
console.log("intersecao: ", intersecao); // [3, 4]

// questao 3 - remover caracteres duplicados
function removerDuplicados(str) {
    return [...new Set(str)].join('');
}
console.log("sem repeticoes: ", removerDuplicados("banana")); // "ban"

//questao 4 -
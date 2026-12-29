// JavaScript source code

const numeros = [5, 8, 15, 4, 25, 62, 18, 34, 87, 34, 21];

function maiorNumero(numeros) {
    let maiorNum = numeros[0];

    for (let i = 1; i < numeros.length; i++) {

        if (numeros[i] > maiorNum) {
            maiorNum = numeros[i];
        }
    }
    return maiorNum;
}
const resultado = maiorNumero(numeros);
console.log(`O maior número é ${resultado}`);

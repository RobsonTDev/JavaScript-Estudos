// JavaScript source code

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
function filtrarPares(numeros) {
    let numerosPares = [];

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            numerosPares.push(numeros[i]);
        }
    }
    return numerosPares;
}

function filtrarImpares(numeros) {
    let numerosImpares = [];

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 !== 0) {
            numerosImpares.push(numeros[i]);
        }
    }
    return numerosImpares;
}
const resultadoPares = filtrarPares(numeros);
const resultadoImpares = filtrarImpares(numeros);
console.log(`Os números pares encontrados dentro do array foram: ${resultadoPares}\nE os números ímpares são ${resultadoImpares}`);







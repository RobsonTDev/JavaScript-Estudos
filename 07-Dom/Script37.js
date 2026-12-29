// JavaScript source code

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
function filtrarNumeros(numeros) {
    let numerosPares = [];
    let numerosImpares = [];

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            numerosPares.push(numeros[i]);
        } else {
            numerosImpares.push(numeros[i]);
        }
    }
    return {
        pares: numerosPares,
        impares: numerosImpares
    };
}
const resultado = filtrarNumeros(numeros);
const resultadoPares = resultado.pares;
const resultadoImpares = resultado.impares;
console.log(`Os números pares encontrados dentro do array foram: ${resultadoPares}\nE os números ímpares são ${resultadoImpares}`);









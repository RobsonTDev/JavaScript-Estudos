const numeros = [7, 9, 18, 50, 71, 4, 15];

function somarArray(lista) {
    let total = 0;

    for (let i = 0; i < lista.length; i++) {
        total += lista[i];
    }
    return total;
}

const resultado = somarArray(numeros);
console.log(`A soma de todos os números é ${resultado}`);
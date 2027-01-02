// JavaScript source code

function ehPalindromoLoop(palavra) {
    const limpa = palavra.toLowerCase().replace(/[^a-z0-9]/g, "");
    const metade = Math.floor(limpa.length / 2);

    for (let i = 0; i < metade; i++) {
        if (limpa[i] !== limpa[limpa.length - 1 - i]) {
            return false;
        }
    }
    return true;
}
const resultado = ehPalindromoLoop("Paralelepipedo");
console.log(resultado);
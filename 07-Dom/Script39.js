// JavaScript source code
function contarVogais(texto) {
    texto = texto.toLowerCase();
    let quantVogais = 0;
    const vogais = "aeiouáéíóúâêîôûãõàèìòù"

    for (let i = 0; i < texto.length; i++) {
        if (vogais.includes(texto[i])) {
            quantVogais++;
        }
    }
    return quantVogais;
}
const totalVogais = contarVogais("Dízimo, espátula, canção");
console.log(`A quantidade de vogais é: ${totalVogais}`);
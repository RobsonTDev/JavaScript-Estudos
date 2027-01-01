// JavaScript source code


function contarVogais(texto) {
    texto = texto.toLowerCase();
    let quantVogais = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "a" ||
            texto[i] === "e" ||
            texto[i] === "i" ||
            texto[i] === "o" ||
            texto[i] === "u"
        ) {
            quantVogais++;
        }
    }
    return quantVogais;

}

const totalVogais = contarVogais("Paralelepipedo");
console.log(`A quantidade de vogais é: ${totalVogais}`);

// JavaScript source code

let idades = [12, 25, 17, 32, 15, 40, 21];

let maioresDeIdade = [];

for (let i = 0; i < idades.length; i++) {

    if (idades[i] >= 18) {
        maioresDeIdade.push(idades[i]);
    }
}
console.log("A lista de maiores de idade é: " + maioresDeIdade);

let precos = [15, 45, 120, 8, 75, 200, 30];

let precosAltos = [];

for (let i = 0; i < precos.length; i++) {

    if (precos[i] > 50) {
        precosAltos.push(precos[i]);
    }
}
console.log("A lista de preços acima de 50 reais é: " + precosAltos);

let numeros = [4, 15, 8, 23, 10, 31, 6, 42];

let numerosPares = [];

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] % 2 === 0) {
        numerosPares.push(numeros[i]);
    }
}
console.log("Os números pares encontrados são: " + numerosPares);

let numeros = [5, 12, 18, 23, 30, 7, 42, 15, 50];

let numerosSelecionados = [];

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] > 10 && numeros[i] < 40) {
        numerosSelecionados.push(numeros[i]);
    }
}
console.log("Os números maiores que 10 e menores que 40 são: " + numerosSelecionados);

let produtos = ["Arroz", "Feijão", "Macarrão", "Óleo", "Açúcar"];

let precos = [25, 8, 12, 9, 5];

let produtosBaratos = [];

for (let i = 0; i < produtos.length; i++) {

    if (precos[i] < 10) {
        produtosBaratos.push(produtos[i]);
    }
}
console.log("Os produtos mais baratos são: " + produtosBaratos);
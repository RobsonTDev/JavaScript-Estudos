// JavaScript source code
let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar"];

let estoque = [20, 15, 0, 8, 12];

let produtosEsgotados = [];
let estoqueBaixo = [];
let estoqueNormal = [];

for (let i = 0; i < estoque.length; i++) {

    if (estoque[i] === 0) {
        produtosEsgotados.push(produtos[i]);
    }
    else if (estoque[i] >= 1 && estoque[i] <= 9) {
        estoqueBaixo.push(produtos[i]);
    } else {
        estoqueNormal.push(produtos[i]);
    }
}
console.log("Os produtos sem estoque são: " + produtosEsgotados);
console.log("Os produtos com estoque baixo são: " + estoqueBaixo);
console.log("Os produtos com estoque normal são: " + estoqueNormal);





let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar"];

let estoque = [20, 15, 0, 8, 12];

let quantEsgotados = 0;

let quantEstoqueBaixo = 0;

let quantEstoqueNormal = 0;

let somaTotal = 0;

for (let i = 0; i < estoque.length; i++) {

    somaTotal += estoque[i];

    if (estoque[i] === 0) {
        quantEsgotados++;
    } else if (estoque[i] >= 1 && estoque[i] <= 9) {
        quantEstoqueBaixo++;
    } else {
        quantEstoqueNormal++;
    }
}
console.log(" A quantidade de produtos esgotados é: " + quantEsgotados);
console.log(" A quantidade de produtos com estoque baixo é: " + quantEstoqueBaixo);
console.log(" A quantidade de produtos com estoque normal é: " + quantEstoqueNormal);
console.log(" A soma total de todos os produtos é: " + somaTotal);
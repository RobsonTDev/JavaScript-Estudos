// JavaScript source code

let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar"];

let estoque = [20, 15, 0, 8, 12];

let macarraoLista = produtos.indexOf("Macarrão");

if (macarraoLista !== -1) {
    console.log("Macarrão está na lista!");
    console.log("Sua posição é: " + macarraoLista);
    produtos.splice(macarraoLista, 1);
    estoque.splice(macarraoLista, 1);
}
console.log(produtos);
console.log(estoque);

let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar"];

let estoque = [20, 15, 0, 8, 12];

let cafeLista = produtos.indexOf("Café");

if (cafeLista !== -1) {
    console.log("Café está cadastrado!");
    estoque.splice(cafeLista, 1, estoque[cafeLista] + 10);
} else {
    console.log("Esse produto não está cadastrado.");
}
console.log(produtos);
console.log(estoque);





let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar"];

let estoque = [20, 15, 0, 8, 12];

let cafeLista = produtos.indexOf("Café");

if (cafeLista !== -1) {
    console.log("Café está cadastrado!");
    estoque[cafeLista] += 10;
} else {
    console.log("Esse produto não está cadastrado.");
}
console.log(produtos);
console.log(estoque);


let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar"];

let estoque = [20, 15, 0, 8, 12];

let produtosEsgotados = []; 

for (let i = 0; i < produtos.length; i++) {

    if (estoque[i] === 0) {
        produtosEsgotados.push(produtos[i]);
    }
}
console.log("Os produtos esgotados são: " + produtosEsgotados);
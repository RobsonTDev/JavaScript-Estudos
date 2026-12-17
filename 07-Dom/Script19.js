// JavaScript source code
let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar", "Leite"];
let estoque = [20, 0, 5, 12, 0, 7];

let maiorValor = estoque[0];
let menorValor = estoque[0];

for (let i = 1; i < estoque.length; i++) {
    if (estoque[i] > maiorValor) {
        maiorValor = estoque[i];
    }
    if (estoque[i] < menorValor) {
        menorValor = estoque[i];
    }
}

let maioresProdutos = [];
let menoresProdutos = [];

for (let i = 0; i < produtos.length; i++) {
    if (estoque[i] === maiorValor) {
        maioresProdutos.push(produtos[i]);
    }
    if (estoque[i] === menorValor) {
        menoresProdutos.push(produtos[i]);
    }
}

console.log("Os produtos mais caros são: " + maioresProdutos + " custando: " + maiorValor + "  reais");
console.log("Os produtos mais baratos são: " + menoresProdutos + " custando: " + menorValor + " reais");
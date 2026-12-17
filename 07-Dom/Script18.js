// JavaScript source code
let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar", "Leite"];
let estoque = [20, 0, 5, 12, 0, 7];

let produtoMaiorEstoque = produtos[0];
let maiorNumero = estoque[0];

let produtoMenorEstoque = produtos[0];
let menorNumero = estoque[0];

let produtosIguais = [];
let maior = produtosIguais[0];
let menor = produtosIguais[0];
let unidadesIguaisM = 0;
let unidadesIguaism = 0;

for (let i = 0; i < estoque.length; i++) {

    if (estoque[i] > maiorNumero) {
        maiorNumero = estoque[i];
        produtoMaiorEstoque = produtos[i];
    }
    if (estoque[i] < menorNumero) {
        menorNumero = estoque[i];
        produtoMenorEstoque = produtos[i];
    }
    for (let j = i + 1; j < estoque.length; j++) {

        if (estoque[i] === estoque[j]) {
            produtosIguais.push(produtos[i], produtos[j]);
            unidadesIguais = estoque[i];
        }
    }
}
for (let i = 0; i < produtosIguais.length; i++) {

    if (produtosIguais[i] > maior) {
        maior = produtosIguais[i];
    }

}



console.log("O produto com a maior quantidade em estoque é: " + produtoMaiorEstoque +
    " com " + maiorNumero + " unidades!");
console.log("O produto com a menor quantidade em estoque é: " + produtoMenorEstoque +
    " com " + menorNumero + " unidades!");
console.log("Os produtos com a mesma quantidade em estoque são: " + produtosIguais.join(", ") + " com " + unidadesIguais + " unidades");

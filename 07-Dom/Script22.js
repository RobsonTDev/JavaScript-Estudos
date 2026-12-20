// JavaScript source code

let valorProduto = Number(prompt("Digite o valor do produto!"));

let percentual = Number(prompt("Digite o percentual de desconto!"));

function desconto(valorProduto, percentual) {

    return (valorProduto - valorProduto * (percentual / 100));
}

function valorFinal(desconto) {

    return (desconto * 1.1);
}

let valorFinal2 = valorFinal(desconto(valorProduto, percentual));

if (valorFinal2 >= 100) {
    console.log("O produto custa mais que 100 reais.");
} else {
    console.log("O produto custa menos que 100 reais.");
}
console.log(valorFinal2);

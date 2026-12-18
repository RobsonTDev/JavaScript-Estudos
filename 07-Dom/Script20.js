// JavaScript source code

let valorProduto = Number(prompt("Digite o valor do produto."));

let percentual = Number(prompt("Digite o percentual de desconto."));
function calcularDesconto(valorProduto, percentual) {

    return (valorProduto * (percentual / 100));
}

let resultado = calcularDesconto(valorProduto, percentual);

let valorFinal = valorProduto - resultado;

console.log("O valor final do produto com desconto é: " + valorFinal + " reais.");
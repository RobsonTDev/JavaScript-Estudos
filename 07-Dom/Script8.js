// JavaScript source code
let produtos = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Óleo",
    "Açúcar",
    "Café",
    "Farinha",
    "Leite",
    "Biscoito",
    "Sal"
];

let estoques = [25, 8, 0, 15, 32, 5, 18, 0, 42, 3];

let semEstoque = 0;

let menorEstoque = estoques[0];

let produtoMenorEstoque;

let maiorEstoque = estoques[0];

let produtoMaiorEstoque;

let estoqueIgualOuMaiorQue10 = 0;

let estoqueAbaixoDe10 = 0;

let somaTotal = 0;

let nomeProdutosMenorQue10 = [];

for (let i = 0; i < estoques.length; i++) {

    somaTotal += estoques[i];

    if (estoques[i] === 0) {
        semEstoque++;
    }
    if (estoques[i] < 10) {
        estoqueAbaixoDe10++;
        nomeProdutosMenorQue10.push(produtos[i]);
    } else {
        estoqueIgualOuMaiorQue10++;
    }
    if (estoques[i] > maiorEstoque) {
        maiorEstoque = estoques[i];
        produtoMaiorEstoque = produtos[i];
    }
    if (estoques[i] < menorEstoque) {
        menorEstoque = estoques[i];
        produtoMenorEstoque = produtos[i];
    }
}
console.log("A quantidade de produtos cadastrados são: " + estoques.length);
console.log("A soma total de todos os produtos cadastrados é: " + somaTotal);
console.log(semEstoque + " Produtos estão sem estoque.");
console.log(estoqueAbaixoDe10 + " Produtos estão com estoque Abaixo de 10 unidades.");
console.log(estoqueIgualOuMaiorQue10 + " Produtos estão com estoque igual ou acima de 10 unidades.");
console.log("O produto com Maior Quantidade em estoque é: " + produtoMaiorEstoque + " e sua quantidade é: " + maiorEstoque);
console.log("O produto com Menor Quantidade em estoque é: " + produtoMenorEstoque + " e sua quantidade é: " + menorEstoque);
console.log("Os produtos com estoque abaixo de 10 unidades são: " + nomeProdutosMenorQue10.join(", "));

// JavaScript source code
let estoque = [5, 18, 0, 32, 8, 25, 3, 40, 12, 0, 15];

let estoque0 = 0;

let estoqueMenos10 = 0;

let estoque10ouMais = 0;

let maiorEstoque = estoque[0];

let menorEstoque = estoque[0];

let somaEstoque = 0;

for (let i = 0; i < estoque.length; i++) {

    somaEstoque += estoque[i];

    if (estoque[i] === 0) {
        estoque0++;
    }
    if (estoque[i] < 10) {
        estoqueMenos10++;
    } else {
        estoque10ouMais++;
    }
    if (estoque[i] > maiorEstoque) {
        maiorEstoque = estoque[i];
    }
    if (estoque[i] < menorEstoque) {
        menorEstoque = estoque[i];
    }
}

console.log("A quantidade de produtos cadastrados é: " + estoque.length);
console.log("A quantidade de produtos que estão com estoque zerado é: " + estoque0);
console.log(estoqueMenos10 + "Produtos estão com estoque abaixo de 10 unidades.");
console.log(estoque10ouMais + "Produtos estão com estoque igual ou maior que 10 unidades.");
console.log("O maior estoque é: " + maiorEstoque);
console.log("O menor estoque é: " + menorEstoque);
console.log("A soma de todos os estoques é: " + somaEstoque);


// JavaScript source code

let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar", "Leite"];

let estoque = [20, 0, 5, 12, 0, 7];

let esgotados = 0;

let estoquePositivo = 0;

let total = 0;

for (let i = 0; i < estoque.length; i++) {

    total += estoque[i];

    if (estoque[i] === 0) {
        esgotados++;
    } else {
        estoquePositivo++;
    }
}
console.log("Relatório de cadastramento:\nA quantidade de produtos cadastrados é: " + estoque.length +
    "\nA quantidade de produtos esgotados é: " + esgotados + "\nA quantidade de produtos com estoque positivo é: "
    + estoquePositivo + "\nA quantidade total de produtos disponíveis é: " + total);
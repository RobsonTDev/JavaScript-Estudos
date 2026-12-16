// JavaScript source code

let produtos = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar", "Leite"];

let estoque = [20, 0, 5, 12, 0, 7];

let zero = 0;

let entre1E10 = 0;

let acimaDe10 = 0;

let maiorNumero = estoque[0];

let menorNumero = estoque[0];

let soma = 0;

for (let i = 0; i < estoque.length; i++) {

    soma += estoque[i];

    if (estoque[i] === 0) {
        zero++;
    } else if (estoque[i] >= 1 && estoque[i] <= 10) {
        entre1E10++;
    } else {
        acimaDe10++;
    }
    if (estoque[i] > maiorNumero) {
        maiorNumero = estoque[i];
    }
    if (estoque[i] < menorNumero) {
        menorNumero = estoque[i];
    }
}
console.log("Relatótio de produtos:\nA quantidade de produtos com estoque zero é: " +
    zero + "\nA quantidade de produtos com estoque entre 1 e 10 é: " + entre1E10 +
    "\nA quantidade de produtos com estoque acima de 10 é: " + acimaDe10 +
    "\nO produto com a maior quantidade em estoque é: " + maiorNumero +
    "\nO produto com a menor quantidade em estoque é: " + menorNumero +
    "\nE a soma total das unidades é: " + soma);
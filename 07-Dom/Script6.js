// JavaScript source code
let vendasFuncionarios = [12, 25, 8, 40, 15, 32, 5, 28, 18, 45, 10, 36];

let totaldeFuncionarios20Mais = 0;

let totalFuncionarios20Menos = 0;

let maiorVenda = vendasFuncionarios[0];

let menorVenda = vendasFuncionarios[0];

let somaTotalVendas = 0;

for (let i = 0; i < vendasFuncionarios.length; i++) {

    somaTotalVendas += vendasFuncionarios[i];

    if (vendasFuncionarios[i] >= 20) {
        totaldeFuncionarios20Mais++;
    } else {
        totalFuncionarios20Menos++;
    }
    if (vendasFuncionarios[i] > maiorVenda) {
        maiorVenda = vendasFuncionarios[i];
    }
    if (vendasFuncionarios[i] < menorVenda) {
        menorVenda = vendasFuncionarios[i];
    }
}
let media = somaTotalVendas / vendasFuncionarios.length;

console.log("A quantidade de funcionários analisados foi: " + vendasFuncionarios.length);
console.log(totaldeFuncionarios20Mais + " Funcionários realizaram 20 vendas ou mais.");
console.log(totalFuncionarios20Menos + " Funcionários realizaram menos de 20 vendas.");
console.log("A maior quantidade de vendas foi: " + maiorVenda);
console.log("A menor quantidade de vendas foi: " + menorVenda);
console.log("A média de vandas foi: " + media.toFixed(2));
console.log("A quantidade total de vendas foi: " + somaTotalVendas);



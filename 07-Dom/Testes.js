// JavaScript source code

let vendas = [120, 250, 180, 300, 150, 400, 200];

let totalVendas = 0;

for (let i = 0; i < vendas.length; i++) {

    totalVendas += vendas[i];
}

let media = totalVendas / vendas.length;

console.log("O total vendido foi: " + totalVendas);
console.log("E a média dos valores é: " + media);

let notas = [4, 8, 6, 9, 10, 5, 7, 3, 8, 6];

let somaNotas = 0;

let quantidadeAlunosMaior = 0;

let quantidadeAlunosMenor = 0;

for (let i = 0; i < notas.length; i++) {

    somaNotas += notas[i];

    if (notas[i] >= 7) {
        quantidadeAlunosMaior++;
    } else {
        quantidadeAlunosMenor++;
    }
}
let media = somaNotas / notas.length;

console.log("A média geral da turma é: " + media);
console.log("A quantidade de alunos que tiveram nota maior que 7 foi: " + quantidadeAlunosMaior);
console.log("A quantidade de alunos que tiveram nota menor que 7 foi: " + quantidadeAlunosMenor);

let temperaturas = [22, 28, 19, 31, 25, 17, 30, 24];

let somaTemperatura = 0;

let maiorTemperatura = temperaturas[0];

let menorTemperatura = temperaturas[0];

for (let i = 0; i < temperaturas.length; i++) {

    somaTemperatura += temperaturas[i];

    if (temperaturas[i] > maiorTemperatura) {
        maiorTemperatura = temperaturas[i];
    }
    else if (temperaturas[i] < menorTemperatura) {
        menorTemperatura = temperaturas[i];
    }
}
let media = somaTemperatura / temperaturas.length;

console.log("A média das temperaturas é: " + media);
console.log("A maior temperatura é: " + maiorTemperatura);
console.log("A menor temperatura é: " + menorTemperatura);

let vendas = [45, 120, 80, 250, 35, 180, 300, 60, 150, 90];

let totalVendas = 0;

let maiorVenda = vendas[0];

let menorVenda = vendas[0];

let quantidadeVendas100Mais = 0;

let somaVendas100Mais = 0;

for (let i = 0; i < vendas.length; i++) {

    totalVendas += vendas[i];

    if (vendas[i] > maiorVenda) {
        maiorVenda = vendas[i];
    }
    if (vendas[i] < menorVenda) {
        menorVenda = vendas[i];
    }
    if (vendas[i] > 100) {
        quantidadeVendas100Mais++;
        somaVendas100Mais += vendas[i];
    }
}
let media = totalVendas / vendas.length;

console.log("O total das vendas é: " + totalVendas + " E a média das vendas é: " + media);
console.log("A maior venda é: " + maiorVenda);
console.log("A menor venda é: " + menorVenda);
console.log("A quantidade de vendas acima de 100 reais é: " + quantidadeVendas100Mais);
console.log("E a soma das vendas acima de 100 reais é: " + somaVendas100Mais);





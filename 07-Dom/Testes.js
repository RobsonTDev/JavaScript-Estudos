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





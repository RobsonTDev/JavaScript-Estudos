// JavaScript source code

let notas = [8, 5, 9, 6, 10, 4, 7, 3, 9, 6, 8, 5];

let totalAlunos = 0;

let somaNotas = 0;

let maiorNota = notas[0];

let menorNota = notas[0];

let quantidadeAprovados = 0;

let somaAprovados = 0;

let quantidadeReprovados = 0;

for (let i = 0; i < notas.length; i++) {

    somaNotas += notas[i];
    totalAlunos++;

    if (notas[i] > maiorNota) {
        maiorNota = notas[i];
    }
    if (notas[i] < menorNota) {
        menorNota = notas[i];
    }
    if (notas[i] >= 7) {
        quantidadeAprovados++;
        somaAprovados += notas[i];
    } else {
        quantidadeReprovados++;
    }
}
let mediaGeral = somaNotas / notas.length;

console.log("A quantidade total de alunos é: " + totalAlunos);
console.log("A média geral da turma é: " + mediaGeral);
console.log("A maior nota da turma foi: " + maiorNota);
console.log("A menor nota da turma foi: " + menorNota);
console.log("A quantidade de alunos aprovados é: " + quantidadeAprovados);
console.log("A quantidade de alunos reprovados é: " + quantidadeReprovados);
console.log("A soma das notas dos alunos aprovados é: " + somaAprovados);
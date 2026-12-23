// JavaScript source code


let nota1 = Number(prompt("Digite a primeira nota."));

let nota2 = Number(prompt("Digite a segunda nota."));

const media = function (a, b) {
    return ((a + b) / 2);
}

let resultado = media(nota1, nota2);

console.log("A média do aluno é: " + resultado.toFixed(2));

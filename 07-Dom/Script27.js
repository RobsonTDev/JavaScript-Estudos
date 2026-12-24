// JavaScript source code

function nomeAluno(nome) {
    return ("Seja bem-vindo " + nome);
}

const media = (a, b) => (a + b) / 2;

let notas = media(8, 6);

const aprovadoOuNao = function(notas) {
    if (notas >= 7) {
        return "Você está aprovado!";
    } else {
        return "Você está reprovado!";
    }

}

let resultadoFinal = aprovadoOuNao(notas);

let boasVindas = nomeAluno("Carlos");

console.log(boasVindas);

console.log("Sua média do ano foi: " + notas);

console.log(resultadoFinal);

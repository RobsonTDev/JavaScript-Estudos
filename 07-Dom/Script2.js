let linguagens = ["JavaScript", "Python", "Java", "C#"];

for (let i = 0; i < linguagens.length; i++) {

    let linguagem = linguagens[i];
    
    console.log(linguagem);
}

let numeros = [10, 20, 30, 40, 50];

let soma = 0;

for (let i = 0; i < numeros.length; i++) {

    soma += numeros[i];
}
console.log("A soma dos números é: " + soma);




let valores = [5, 12, 8, 21, 4, 15, 30];

let quantidadeNumeros = 0;

let soma = 0;

for (let i = 0; i < valores.length; i++) {

    if (valores[i] > 10) {

        quantidadeNumeros++;
        soma += valores[i];
    }
}
console.log("Quantidade de números maiores que 10: " + quantidadeNumeros + " E a soma deles é: " + soma);


let numeros = [18, 7, 35, 12, 42, 9, 26];

let maiorNumero;

for (let i = 0; i < numeros.length; i++) {

    if (maiorNumero === undefined || numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    }
}
console.log("O maior número é: " + maiorNumero); 


let numeros = [-15, -8, -32, -4, -21];

let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {

    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    }

}
console.log("O maior número é: " + maiorNumero);


let numeros = [-15, -8, -32, -4, -21];

let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {

    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    }

}
console.log("O maior número é: " + maiorNumero);



let numeros = [-15, -8, -32, -4, -21];

let menorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {

    if (numeros[i] < menorNumero) {
        menorNumero = numeros[i];
    }

}
console.log("O menor número é: " + menorNumero);

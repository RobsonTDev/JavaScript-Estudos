// JavaScript source code

let idades = [12, 25, 17, 32, 15, 40, 21];

let maioresDeIdade = [];

for (let i = 0; i < idades.length; i++) {

    if (idades[i] >= 18) {
        maioresDeIdade.push(idades[i]);
    }
}
console.log("A lista de maiores de idade é: " + maioresDeIdade);

let precos = [15, 45, 120, 8, 75, 200, 30];

let precosAltos = [];

for (let i = 0; i < precos.length; i++) {

    if (precos[i] > 50) {
        precosAltos.push(precos[i]);
    }
}
console.log("A lista de preços acima de 50 reais é: " + precosAltos);

let numeros = [4, 15, 8, 23, 10, 31, 6, 42];

let numerosPares = [];

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] % 2 === 0) {
        numerosPares.push(numeros[i]);
    }
}
console.log("Os números pares encontrados são: " + numerosPares);

let numeros = [5, 12, 18, 23, 30, 7, 42, 15, 50];

let numerosSelecionados = [];

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] > 10 && numeros[i] < 40) {
        numerosSelecionados.push(numeros[i]);
    }
}
console.log("Os números maiores que 10 e menores que 40 são: " + numerosSelecionados);

let produtos = ["Arroz", "Feijão", "Macarrão", "Óleo", "Açúcar"];

let precos = [25, 8, 12, 9, 5];

let produtosBaratos = [];

for (let i = 0; i < produtos.length; i++) {

    if (precos[i] < 10) {
        produtosBaratos.push(produtos[i]);
    }
}
console.log("Os produtos mais baratos são: " + produtosBaratos);

let notas = [5, 8, 6, 9, 4, 10, 7, 3];

let quantidadeAprovados = 0;
let somaNotas = 0;

for (let i = 0; i < notas.length; i++) {

    if (notas[i] >= 7) {
        quantidadeAprovados++;

        somaNotas += notas[i];
    }
}
console.log("A quantidade de alunos aprovados é: " + quantidadeAprovados);
console.log("A soma das notas dos alunos aprovados é: " + somaNotas); 


let vendas = [150, 80, 250, 40, 300, 120, 60, 500];

let quantidadeVendas = 0;

let totalVendas = 0;

for (let i = 0; i < vendas.length; i++) {

    if (vendas[i] > 100) {
        quantidadeVendas++;
        totalVendas += vendas[i];
    }
}

console.log("A quantidade de vendas acima de 100 reais é: " + quantidadeVendas);
console.log("O total das vendas acima de 100 reais é: " + totalVendas);


let numeros = [5, 12, 18, 7, 25, 30, 9, 40, 15, 22];

let quantidadePares = 0;

let somaPares = 0;

let quantidadeImpares = 0;

let somaImpares = 0;

for (let i = 0; i < numeros.length; i++) {

    //É par.
    if (numeros[i] % 2 === 0) {
        quantidadePares++;
        somaPares += numeros[i];
    } else { //É ímpar.
        quantidadeImpares++;
        somaImpares += numeros[i];
    }

}
console.log("A quantidade de números pares é: " + quantidadePares + " E a soma dos números pares é: " + somaPares);
console.log("A quantidade de números ímpares é: " + quantidadeImpares + " E a soma dos números ímpares é: " + somaImpares);


let precos = [15, 80, 120, 35, 200, 45, 300, 10, 90];

let produtosMenorPreco = 0;

let somaProdutosMenor = 0;

let produtosMaiorPreco = 0;

let somaProdutosMaior = 0;

for (let i = 0; i < precos.length; i++) {

    if (precos[i] < 50) {
        produtosMenorPreco++;
        somaProdutosMenor += precos[i];

    } else if (precos[i] >= 50) {
        produtosMaiorPreco++;
        somaProdutosMaior += precos[i];
    }
}
console.log("A quantidade de produtos que custam menos que 50 reais é: " + produtosMenorPreco + " E a soma dos valores desses produtos é: " +
    somaProdutosMenor);

console.log("A quantidade de produtos que custam 50 reais ou mais é " + produtosMaiorPreco + " E a soma dos valores desses produtos é: " +
    somaProdutosMaior);

